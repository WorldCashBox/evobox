const assert = require("node:assert/strict");
const ts = require("typescript");
function load(path, mocks) {
  const code = ts.transpileModule(require("node:fs").readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const exports = {};
  new Function("exports", "require", code)(exports, name => mocks[name] || require(name));
  return exports;
}
let cookie;
const sites = load("src/lib/sites.ts", {"next/headers": {cookies: () => ({
  get: () => ({value: cookie}), set: (_, value) => {cookie = value}
})}});
let email = true, crm = true;
const {submitLead} = load("src/lib/lead/submitLead.ts", {
  "../sites": sites,
  "./validators": {leadApiSchema: {safeParse: data => ({success:true, data})}},
  "./sendEmailLead": {sendEmailLead: async () => ({ok:email})},
  "./sendSbisLead": {sendSbisLead: async () => ({ok:crm})}
});
(async () => {
  process.env.SITES_API_ORIGIN = "https://example.invalid";
  process.env.EVOBOX_LEADS_TOKEN = "x".repeat(32);
  process.env.SBIS_ENABLED = "true";
  const chat = sites.conversation(true);
  assert.equal(sites.conversation(), chat);
  const calls = [];
  global.fetch = async (_, options) => { calls.push(JSON.parse(options.body)); throw Error("offline"); };
  assert.equal((await submitLead({consent:true})).ok, true);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].external_id, calls[1].external_id);
  assert.equal(calls[0].conversationId, chat);
  assert.ok(!("companyWebsite" in calls[0]));
  email = crm = false;
  assert.equal((await submitLead({consent:true})).ok, false);
  global.fetch = async () => Response.json({created:true});
  assert.equal((await submitLead({consent:true})).ok, true);
  process.env.SBIS_ENABLED = "false";
  assert.equal((await submitLead({consent:true})).ok, true);
  assert.equal((await submitLead({companyWebsite:"spam"})).ok, false);
  console.log("OK");
})();
