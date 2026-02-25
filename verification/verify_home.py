from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            print("Navigating to home page...")
            page.goto("http://localhost:5173", timeout=60000)

            print("Waiting for key elements...")
            # Wait for the hero text
            expect(page.get_by_text("तुमच्या कुटुंबाचे भविष्य")).to_be_visible(timeout=30000)

            # Wait for animations to settle a bit
            page.wait_for_timeout(2000)

            print("Taking screenshot...")
            page.screenshot(path="verification/home_page.png", full_page=True)
            print("Screenshot saved to verification/home_page.png")

        except Exception as e:
            print(f"Error: {e}")
            page.screenshot(path="verification/error.png")
        finally:
            browser.close()

if __name__ == "__main__":
    run()
