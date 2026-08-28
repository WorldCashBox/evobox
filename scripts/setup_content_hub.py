#!/usr/bin/env python3
"""Configure evoboxvl.ru for Content Hub publish API + save local key file."""
from __future__ import annotations

import secrets
import sys
from pathlib import Path

import paramiko

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parents[1]
WCB_ROOT = next(p for p in ROOT.parents if (p / ".worldcash").is_dir())
CREDS = ROOT / ".ssh" / "credentials.local.txt"
APP_DIR = "/home/evobox"
ENV_FILE = f"{APP_DIR}/.env.production"
ARTICLES_DIR = f"{APP_DIR}/data/articles"
KEY_OUT = WCB_ROOT / "internal" / "platform" / "content-hub" / "deploy" / "evobox-content-hub-api-key.local.txt"
HUB_KEY_OUT = ROOT / "deploy" / "content-hub-api-key.local.txt"

HOST = "159.194.200.140"
USER = "root"


def load_password() -> str:
    if not CREDS.exists():
        raise SystemExit(f"Missing {CREDS}")
    for line in CREDS.read_text(encoding="utf-8").splitlines():
        if line.startswith("Password:"):
            return line.split(":", 1)[1].strip()
    raise SystemExit("Password not found in credentials.local.txt")


def run(client: paramiko.SSHClient, cmd: str, timeout: int = 120) -> tuple[int, str]:
    print(f">>> {cmd}", flush=True)
    _, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    code = stdout.channel.recv_exit_status()
    out = stdout.read().decode("utf-8", errors="replace")
    err = stderr.read().decode("utf-8", errors="replace")
    if out:
        print(out, end="", flush=True)
    if err:
        print(err, end="", flush=True)
    return code, out + err


def main() -> int:
    password = load_password()
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(HOST, username=USER, password=password, timeout=25, banner_timeout=25)

    code, out = run(client, f"grep '^CONTENT_HUB_API_KEY=' {ENV_FILE} 2>/dev/null || true")
    api_key = ""
    for line in out.splitlines():
        if line.startswith("CONTENT_HUB_API_KEY="):
            api_key = line.split("=", 1)[1].strip()
            break

    if not api_key:
        api_key = secrets.token_urlsafe(32)
        run(
            client,
            f"touch {ENV_FILE} && "
            f"(grep -q '^CONTENT_HUB_API_KEY=' {ENV_FILE} && "
            f"sed -i 's/^CONTENT_HUB_API_KEY=.*/CONTENT_HUB_API_KEY={api_key}/' {ENV_FILE} || "
            f"echo 'CONTENT_HUB_API_KEY={api_key}' >> {ENV_FILE})",
        )
        print("Generated new CONTENT_HUB_API_KEY on server")
    else:
        print("Using existing CONTENT_HUB_API_KEY from server")

    run(client, f"mkdir -p {ARTICLES_DIR}")
    pm2_cmd = (
        f"export NVM_DIR=/root/.nvm && "
        f"[ -s \"$NVM_DIR/nvm.sh\" ] && . \"$NVM_DIR/nvm.sh\"; "
        f"cd {APP_DIR} && pm2 restart evobox --update-env && pm2 save"
    )
    code, _ = run(client, pm2_cmd)
    if code != 0:
        print("WARN: pm2 restart failed (site may still be running)", file=sys.stderr)

    code, health = run(client, "curl -sf http://127.0.0.1:3000/api/health || curl -sf https://evoboxvl.ru/api/health")
    if code != 0:
        print("WARN: health check failed", file=sys.stderr)
    else:
        print("Health OK")

    KEY_OUT.parent.mkdir(parents=True, exist_ok=True)
    KEY_OUT.write_text(api_key + "\n", encoding="utf-8")
    HUB_KEY_OUT.parent.mkdir(parents=True, exist_ok=True)
    HUB_KEY_OUT.write_text(api_key + "\n", encoding="utf-8")
    print(f"Saved key: {KEY_OUT}")
    print(f"Saved key: {HUB_KEY_OUT}")

    client.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
