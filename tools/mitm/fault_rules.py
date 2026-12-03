"""mitmproxy addon for tools/net-fault.sh: make chosen API calls fail or slow down, for the
"API error / slow / timeout" cases on the iOS Simulator (and any client that uses the Mac's proxy).

Rules live in a JSON file (NET_FAULT_RULES) and are read again when the file changes, so
`./tools/net-fault.sh rule …` switches the fault without restarting the proxy. Each hit is written to
NET_FAULT_LOG (method, path, action; no headers, no body, so no token is ever logged).
"""
import asyncio
import json
import os
import re
import time

from mitmproxy import ctx, http

RULES = os.environ.get("NET_FAULT_RULES", "")
LOG = os.environ.get("NET_FAULT_LOG", "")


class FaultRules:
    def __init__(self):
        self.mtime = None
        self.rules = []

    def _load(self):
        try:
            m = os.path.getmtime(RULES)
        except OSError:
            self.rules = []
            return
        if m != self.mtime:
            self.mtime = m
            with open(RULES, encoding="utf-8") as f:
                self.rules = json.load(f)
            ctx.log.info(f"net-fault: {len(self.rules)} rule(s) loaded")

    def _hit(self, flow, action):
        if LOG:
            with open(LOG, "a", encoding="utf-8") as f:
                f.write(json.dumps({"time": time.strftime("%Y-%m-%dT%H:%M:%S"), "method": flow.request.method,
                                    "host": flow.request.pretty_host, "path": flow.request.path.split("?")[0],
                                    "action": action}) + "\n")

    async def request(self, flow: http.HTTPFlow):
        self._load()
        for r in self.rules:
            if r.get("method", "*") not in ("*", flow.request.method):
                continue
            if not re.search(r["path"], flow.request.path):
                continue
            action = str(r["action"])
            self._hit(flow, action)
            if action.isdigit():
                body = json.dumps({"statusCode": int(action), "message": "Injected by net-fault (QA test)"})
                flow.response = http.Response.make(int(action), body, {"Content-Type": "application/json"})
            elif action.startswith("delay:"):
                await asyncio.sleep(float(action.split(":", 1)[1]))  # then the real call goes through
            elif action.startswith("timeout"):
                await asyncio.sleep(float(action.split(":", 1)[1]) if ":" in action else 60)
                flow.kill()
            elif action == "drop":
                flow.kill()
            return


addons = [FaultRules()]
