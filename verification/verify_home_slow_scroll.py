from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 720})

        # Navigate to the local server
        page.goto("http://localhost:5173")
        time.sleep(2)  # Wait for initial load

        # Get the total height of the page
        total_height = page.evaluate("document.body.scrollHeight")
        viewport_height = page.viewport_size["height"]

        print(f"Total height: {total_height}, Viewport height: {viewport_height}")

        # Scroll down incrementally
        current_scroll = 0
        while current_scroll < total_height:
            current_scroll += viewport_height
            page.evaluate(f"window.scrollTo(0, {current_scroll})")
            time.sleep(1)  # Wait for animations to trigger

        # Wait a bit more at the bottom
        time.sleep(2)

        # Scroll back to top to ensure we capture everything in the final state (optional, but good if we want to see top animations again or just settle)
        # Actually, for full_page screenshot, the current scroll position doesn't matter as much for capturing,
        # but the state of the DOM elements (opacity 1) matters.
        # Since we triggered them with `once: true`, they should stay visible.

        # Take a screenshot
        page.screenshot(path="verification/home_page_slow_scroll.png", full_page=True)
        print("Screenshot saved to verification/home_page_slow_scroll.png")

        browser.close()

if __name__ == "__main__":
    run()
