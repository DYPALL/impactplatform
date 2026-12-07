"""Run against the dev server: python3 tests/scroll-navigation.py."""
import asyncio
from playwright.async_api import async_playwright

async def assert_top(page):
    await page.wait_for_timeout(300)
    assert await page.evaluate('window.scrollY') == 0

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        await page.goto('http://localhost:8080/questionnaire/representativeness', wait_until='networkidle')
        for radio in await page.get_by_role('radio').all():
            if (await radio.get_attribute('aria-label') or '').endswith(' — Yes'):
                await radio.click()
        await page.evaluate('window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})')
        assert await page.evaluate('window.scrollY') > 0
        await page.get_by_role('button', name='Next', exact=True).click()
        await assert_top(page)
        await page.evaluate('window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})')
        await page.get_by_role('button', name='Previous', exact=True).click()
        await assert_top(page)
        await page.goto('http://localhost:8080/auth?mode=signup', wait_until='networkidle')
        await page.evaluate('window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"})')
        assert await page.evaluate('window.scrollY') > 0
        await page.get_by_role('button', name='Log-in', exact=True).first.evaluate('(el)=>el.click()')
        await assert_top(page)
        await page.goto('http://localhost:8080/', wait_until='networkidle')
        await page.evaluate('window.scrollTo({top:700,behavior:"instant"})')
        await page.wait_for_timeout(300)
        await page.locator('a[href="/resource-hub"]').first.evaluate('(el)=>el.click()')
        await page.wait_for_url('**/resource-hub')
        await assert_top(page)
        await page.go_back()
        await page.wait_for_timeout(500)
        assert await page.evaluate('window.scrollY') == 700
        await page.screenshot(path='/tmp/browser/scroll-audit/mobile-back.png')
        await browser.close()
        print('PASS: question Next/Previous, signup to login, page navigation, browser Back')

asyncio.run(main())
