from playwright.sync_api import sync_playwright
import time
import os

def verify_page(page, path, name):
    print(f"Verifying {path}...")
    try:
        page.goto(f"http://localhost:5173{path}")
        page.wait_for_load_state("networkidle")

        # Set a large viewport height to capture content, but we will scroll anyway
        page.set_viewport_size({"width": 1280, "height": 800})

        # Scroll down slowly to trigger animations
        total_height = page.evaluate("document.body.scrollHeight")
        viewport_height = page.viewport_size["height"]

        current_scroll = 0
        while current_scroll < total_height:
            page.mouse.wheel(0, 500)
            current_scroll += 500
            time.sleep(0.5) # Wait for animations

        # Scroll back up to top (optional, but good for full page screenshot if we want to capture from top)
        # Actually, if we want a full page screenshot, we should just take it now.
        # But if animations triggered and stayed, we are good.
        # However, some animations might be "whileInView" and stay.

        # Let's take a full page screenshot
        page.screenshot(path=f"verification/{name}.png", full_page=True)
        print(f"Screenshot saved to verification/{name}.png")

    except Exception as e:
        print(f"Error verifying {path}: {e}")

def run():
    if not os.path.exists("verification"):
        os.makedirs("verification")

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        pages = [
            ("/health", "health_page"),
            ("/term", "term_page"),
            ("/car", "car_page"),
            ("/contact", "contact_page")
        ]

        for path, name in pages:
            verify_page(page, path, name)

        browser.close()

if __name__ == "__main__":
    run()
