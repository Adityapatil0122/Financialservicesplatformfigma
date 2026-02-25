from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Capture console messages
        page.on("console", lambda msg: print(f"Console: {msg.text}"))

        try:
            print("Navigating to home page...")
            page.goto("http://localhost:5173")

            # Wait for initial load
            page.wait_for_timeout(2000)

            # Scroll down to trigger animations
            print("Scrolling down...")
            page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            page.wait_for_timeout(2000)

            print("Scrolling up...")
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(1000)

            # Take screenshot
            print("Taking screenshot...")
            page.screenshot(path="verification/home_page_scroll.png", full_page=True)
            print("Screenshot saved to verification/home_page_scroll.png")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
