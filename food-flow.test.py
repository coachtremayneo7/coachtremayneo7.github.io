import asyncio, json
from playwright.async_api import async_playwright
API = "https://checkin-api.quantumflexpt.workers.dev"
TOKEN = "tokA1aaaaaaaaaaaaaaaaaaaaaaaaaaaa"
class Server:
    def __init__(self):
        self.storage = False; self.share = False; self.epoch = ""; self.rows = {}; self.sync_calls = []
    def handle(self, method, path, body):
        if path.startswith("/food/consent"):
            if method == "GET":
                return {"ok": True, "storage": self.storage, "sharing": self.share and self.storage, "purge_token": self.epoch}
            if "storage" in body:
                self.storage = body["storage"]
                if not self.storage: self.share = False
            if body.get("sharing") is True and self.storage: self.share = True
            return {"ok": True, "storage": self.storage, "sharing": self.share, "purge_token": self.epoch}
        if path.startswith("/food/sync"):
            self.sync_calls.append(body)
            results = []
            for e in body["entries"]:
                if not self.storage: return (403, {"ok": False, "error": "consent_required"})
                if str(e.get("epoch", "")) != self.epoch:
                    results.append({"id": e["id"], "status": "rejected"}); continue
                self.rows[e["id"]] = e; results.append({"id": e["id"], "status": "applied"})
            return {"ok": True, "results": [r for r in results if r["status"]!="rejected"], "rejected": [{"id": r["id"], "error": "stale_epoch"} for r in results if r["status"]=="rejected"]}
        if path.startswith("/food/entries"):
            ents = [{"id": e["id"], "log_date": e["log_date"], "name": e["name"], "qty": e["qty"], "unit": e["unit"], "calories": e["calories"], "protein_g": e["protein_g"], "source": e["source"], "fdc_id": None, "updated_at": e["updated_at"], "deleted": False} for e in self.rows.values() if not e.get("deleted")]
            return {"ok": True, "entries": ents, "targets": {"calorie_target": 2000, "protein_target": 150}, "purge_token": self.epoch}
        if path.startswith("/food/data") and method == "DELETE":
            self.rows = {}; self.storage = False; self.share = False; self.epoch = "T2"
            return {"ok": True, "deleted_entries": 1, "purge_token": self.epoch}
        return (404, {"ok": False})

async def main():
    srv = Server()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context()
        async def route(r):
            req = r.request
            path = req.url.replace(API, "").split("?")[0] + ("?" + req.url.split("?",1)[1] if "?" in req.url else "")
            body = json.loads(req.post_data) if req.post_data else {}
            res = srv.handle(req.method, path.split("?")[0], body)
            status, payload = (res if isinstance(res, tuple) else (200, res))
            await r.fulfill(status=status, headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"*","Access-Control-Allow-Methods":"GET,POST,DELETE,OPTIONS","content-type":"application/json"}, body=json.dumps(payload))
        await ctx.route(API + "/**", route)
        pg = await ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        # legacy V1 list present on this phone
        await pg.goto(f"http://localhost:8765/food-tracker.html?c={TOKEN}")
        await pg.evaluate("localStorage.setItem('ctmayne_food_log_v1', JSON.stringify([{n:'Old banana',c:105,p:1}]))")
        await pg.reload(); await pg.wait_for_timeout(800)
        print("storage offer shown:", await pg.is_visible("#storageBox"))
        print("import offered:", await pg.is_visible("#importBox"))
        await pg.click("#storageOn"); await pg.wait_for_timeout(600)
        print("storage on, status:", await pg.text_content("#status"))
        # add an entry -> should sync with epoch ""
        await pg.fill("#cName", "Protein bar"); await pg.fill("#cCal", "210"); await pg.fill("#cPro", "20"); await pg.click("#addCustom")
        await pg.wait_for_timeout(1200)
        print("server rows:", len(srv.rows), "epoch sent:", [e.get("epoch") for c in srv.sync_calls for e in c["entries"]][:3])
        # import the legacy item to a chosen day
        await pg.click("#importGo"); await pg.wait_for_timeout(1200)
        print("legacy removed:", await pg.evaluate("localStorage.getItem('ctmayne_food_log_v1')") is None)
        # purge from this device
        await pg.evaluate("window.confirm = () => true")
        await pg.click("#deleteData"); await pg.wait_for_timeout(800)
        print("after purge rows:", len(srv.rows), "epoch:", srv.epoch)
        data = json.loads(await pg.evaluate("localStorage.getItem('ctmayne_food_v2:' + Object.keys(localStorage).find(k=>k.startsWith('ctmayne_food_v2:')).split(':')[1])"))
        print("local epoch after purge:", data["epoch"], "entries:", len(data["entries"]), "outbox:", len(data["outbox"]))
        # a second device still holding old epoch wakes up: it must wipe
        pg2 = await ctx.new_page(); pg2.on("pageerror", lambda e: errs.append(str(e)))
        await pg2.goto(f"http://localhost:8765/food-tracker.html?c={TOKEN}")
        await pg2.evaluate("localStorage.setItem('ctmayne_food_v2:' + Object.keys(localStorage).find(k=>k.startsWith('ctmayne_food_v2:')).split(':')[1], JSON.stringify({epoch:'', entries:[{id:'stale-entry-0001',log_date:'2026-12-07',name:'Old',qty:1,unit:'serving',calories:50,protein_g:1,source:'custom',updated_at:'2026-12-07T10:00:00Z',epoch:''}], outbox:[]}))")
        await pg2.reload(); await pg2.wait_for_timeout(800)
        print("device B items after purge elsewhere:", await pg2.locator(".item").count())
        print("page errors:", errs)
        await b.close()
asyncio.run(main())
