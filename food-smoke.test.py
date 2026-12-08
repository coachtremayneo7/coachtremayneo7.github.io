import asyncio, json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append("console:"+m.text) if m.type=="error" else None)
        await pg.goto("file:///home/claude/coachtremayneo7.github.io/food-tracker.html")
        await pg.wait_for_timeout(500)
        await pg.click("text=Egg, large (1)") if False else None
        await pg.locator(".food .fbtn.add").first.click()
        await pg.fill("#cName", "Test bar"); await pg.fill("#cCal", "200"); await pg.fill("#cPro", "20")
        await pg.click("#addCustom")
        n = await pg.locator(".item").count()
        cal = await pg.text_content("#tCal")
        print("items", n, "cal", cal)
        # validation: out-of-range custom entry must be refused
        await pg.fill("#cName", "Bad"); await pg.fill("#cCal", "9000"); await pg.click("#addCustom")
        print("status:", await pg.text_content("#status"), "items now", await pg.locator(".item").count())
        # reload keeps the data (namespace persists)
        await pg.reload(); await pg.wait_for_timeout(300)
        print("after reload items", await pg.locator(".item").count())
        print("errors", errs)
        await b.close()
asyncio.run(main())
