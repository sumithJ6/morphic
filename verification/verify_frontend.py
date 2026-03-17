from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()

        print("Navigating to Landing Page...")
        try:
            page.goto("http://localhost:3001", timeout=60000)
        except Exception as e:
            print(f"Failed to load page: {e}")
            return

        time.sleep(5)
        page.screenshot(path="verification/landing_page.png", full_page=True)
        print("Landing page screenshot taken.")

        # Navigate to US Deep Dive
        print("Navigating to US Market Deep Dive...")
        page.goto("http://localhost:3001/us")
        time.sleep(5)
        page.screenshot(path="verification/us_market_empty.png")

        # Add Record
        print("Adding US market record...")
        try:
            page.get_by_role("button", name="Add Record").click()
            time.sleep(1)

            # Use placeholders and input types for more robust targeting since labels might not be linked properly
            page.get_by_placeholder("e.g., Lisinopril").fill("Lisinopril")
            page.get_by_placeholder("e.g., 10mg").fill("10mg")

            # Fill date inputs
            date_inputs = page.locator("input[type='date']")
            date_inputs.nth(0).fill("2020-05-10")
            date_inputs.nth(1).fill("2024-01-15")

            # Fill number inputs
            number_inputs = page.locator("input[type='number']")
            number_inputs.nth(0).fill("500000") # Qty Produced
            number_inputs.nth(1).fill("10") # No. of Batches
            number_inputs.nth(2).fill("50000") # Batch Size Value

            # Find the submit button inside the dialog
            page.locator("div[role='dialog'] button[type='submit']").click()
            time.sleep(2)
        except Exception as e:
             print(f"Error adding record: {e}")

        page.screenshot(path="verification/us_market_added.png", full_page=True)
        print("US Market added screenshot taken.")

        browser.close()

if __name__ == "__main__":
    run()
