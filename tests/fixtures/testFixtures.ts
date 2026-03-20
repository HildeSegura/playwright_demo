import { test as baseTest } from '@pagesetup';
import { LoginPage } from '@pages/login-page-class';
import { ProductsPage } from '@pages/products-page-class';
import { MiniCart } from '@pages/mini-cart-class';
import { allure } from 'allure-playwright';

// StepFunction wraps each test action in a named Playwright step and captures
// a full-page screenshot attached to the Allure report after the action completes.
type StepFunction = (name: string, action: () => Promise<void>) => Promise<void>;

// Extend the built-in test fixtures with your custom fixtures
export const test = baseTest.extend<{
  loginPage: LoginPage;
  productsPage: ProductsPage;
  miniCartPage: MiniCart;
  step: StepFunction;
}>({
  // Initialize your page objects here
  loginPage: async ({ page: _page }, use) => {
    await use(new LoginPage());
  },
  productsPage: async ({ page: _page }, use) => {
    await use(new ProductsPage());
  },
  miniCartPage: async ({ page: _page }, use) => {
    await use(new MiniCart());
  },
  // step fixture: wraps an action inside a named test.step and attaches a screenshot
  // to the Allure report after the action. Use it in specs instead of raw page object calls
  // to get step-level traceability with visual evidence in the report.
  step: async ({ page }, use) => {
    const stepFn: StepFunction = async (name: string, action: () => Promise<void>) => {
      await baseTest.step(name, async () => {
        await action();
        // Capture full-page screenshot and attach it to the current Allure step.
        // Note: allure-playwright v2 + allure-commandline v2.32 required for correct attachment rendering.
        const screenshot = await page.screenshot({ fullPage: true });
        await allure.attachment(`Screenshot - ${name}`, screenshot, 'image/png');
      });
    };
    await use(stepFn);
  },
});

export const expect = test.expect;
