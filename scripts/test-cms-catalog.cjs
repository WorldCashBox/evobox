const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const crypto = require("node:crypto"), assert = require("node:assert/strict"), ts = require("typescript");
function load(file, mocks = {}) {
  const out = {};
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
  }).outputText;
  new Function("exports", "require", code)(out, name => mocks[name] || require(name));
  return out;
}
const cms = load("src/lib/cms-catalog.ts");
const seed = require("../src/data/products.imported.json");
const catalog = load("src/lib/catalog.ts", {"./cms-catalog":cms,"@/data/products.imported.json":seed});
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "evo-catalog-"));
const key = crypto.randomUUID();
Object.assign(process.env, {CMS_CATALOG_STORE:dir, CMS_CATALOG_DELIVERY_SECRET:key});
async function post(raw, secret=key) {
  return cms.receive(new Request("http://localhost", {method:"POST",body:raw, headers:{
    "X-WCB-Release-Signature":"sha256="+crypto.createHmac("sha256",secret).update(raw).digest("hex")
  }}));
}
(async()=>{
  const raw=fs.readFileSync(process.argv[2],"utf8");
  const {data,products}=cms.decode(raw);
  assert.deepEqual(products,seed);
  assert.equal((await post(raw,"invalid")).status,401);
  assert.equal((await post(raw.replace("evobox","other"))).status,422);
  assert.equal((await (await post(raw)).json()).replay,false);
  assert.equal((await (await post(raw)).json()).replay,true);
  assert.equal((await (await cms.deployment()).json()).release_id,data.release_id);
  process.env.CMS_CATALOG_PUBLIC_RENDER_MODE="cms";
  process.env.CMS_CATALOG_PUBLIC_RELEASE_ID=data.release_id;
  assert.deepEqual(await catalog.listProducts(),seed);
  const updated=fs.readFileSync(process.argv[3],"utf8");
  assert.equal((await post(updated)).status,200);
  const autoRows = await catalog.listProducts();
  assert.equal(autoRows.length,1);
  assert.equal(autoRows[0].priceFromRub,12345);
  assert.equal((await post(raw)).status,200);
  assert.equal((await catalog.listProducts()).length,1);
  process.env.CMS_CATALOG_PUBLIC_RELEASE_ID=JSON.parse(updated).release_id;
  const rows=await catalog.listProducts();
  assert.equal(rows.length,1);
  assert.equal(rows[0].priceFromRub,12345);
  const knowledge=load("src/lib/assistant/knowledge.ts",{"@/lib/catalog":catalog,"@/data/site":{siteConfig:{legal:{}}}});
  assert.match((await knowledge.buildKnowledgeBase()).replace(/\s/g,""),/12345/);
  fs.rmSync(path.join(dir,"current.json"));
  process.env.CMS_CATALOG_PUBLIC_RELEASE_ID=crypto.randomUUID();
  assert.equal(await cms.published(),null);
  console.log("24 products, signature, replay, pointer promotion, pin, hidden items, price, assistant and fallback OK");
})().finally(()=>fs.rmSync(dir,{recursive:true,force:true}));
