#!/usr/bin/env python3
"""Set SBIS_* in /home/evobox/.env.production from env vars passed by CI."""
from pathlib import Path
import os

ENV = Path("/home/evobox/.env.production")

def upsert(text: str, key: str, value: str) -> str:
    lines = text.splitlines()
    out = []
    found = False
    for ln in lines:
        if ln.startswith(f"{key}="):
            out.append(f"{key}={value}")
            found = True
        else:
            out.append(ln)
    if not found:
        if out and out[-1].strip():
            out.append("")
        out.append(f"{key}={value}")
    return "\n".join(out) + "\n"

text = ENV.read_text(encoding="utf-8") if ENV.exists() else ""
pairs = {
    "SBIS_ENABLED": os.environ.get("SBIS_ENABLED", "true"),
    "SBIS_JSONRPC": os.environ.get("SBIS_JSONRPC", "true"),
    "SBIS_SERVICE_URL": os.environ.get("SBIS_SERVICE_URL", "https://online.sbis.ru/service/"),
    "SBIS_AUTH_URL": os.environ.get("SBIS_AUTH_URL", "https://online.sbis.ru/auth/service/"),
    "SBIS_LOGIN": os.environ["SBIS_LOGIN"],
    "SBIS_PASSWORD": os.environ["SBIS_PASSWORD"],
    "SBIS_CRM_REGLEMENT_ID": os.environ.get("SBIS_CRM_REGLEMENT_ID", "24517567"),
}
for k, v in pairs.items():
    if not v:
        raise SystemExit(f"missing {k}")
    text = upsert(text, k, v)

ENV.write_text(text, encoding="utf-8")
print("SBIS env upserted into .env.production")
print("SBIS_ENABLED=", pairs["SBIS_ENABLED"])
print("SBIS_JSONRPC=", pairs["SBIS_JSONRPC"])
print("SBIS_CRM_REGLEMENT_ID=", pairs["SBIS_CRM_REGLEMENT_ID"])
print("SBIS_LOGIN len=", len(pairs["SBIS_LOGIN"]))
