import { test } from '@fixturesetup';
import { standardUserCredentials, visualTestUserCredentials } from '@testdata/sauce-demo-test-data';
import { getUserAuthPath } from 'tests/storage-setup/cookie-utils';

test.describe.configure({ mode: 'parallel' });

test.describe('Saucedemo tests for successful, unsuccessful logins and add products to cart @smoke', () => {
  test.use({ storageState: getUserAuthPath(standardUserCredentials) });
  test('Saucedemo tests - Successful login will display Products Page', async ({ loginPage, productsPage, step }) => {
    await step('Navigate to inventory page', async () => {
      await loginPage.navigateToSauceDemoInventoryPage();
    });
    await step('Verify products page is displayed', async () => {
      await productsPage.verifyProductsPageIsDisplayed();
    });
  });

  test.describe(() => {
    test.use({ storageState: getUserAuthPath(visualTestUserCredentials) });
    test('Saucedemo test - Add product to cart', async ({ loginPage, productsPage, miniCartPage, step }) => {
      await step('Navigate to inventory page', async () => {
        await loginPage.navigateToSauceDemoInventoryPage();
      });
      await step('Verify products page is displayed', async () => {
        await productsPage.verifyProductsPageIsDisplayed();
      });
      await step('Add first product to cart', async () => {
        await productsPage.addToCartByProductNumber(1);
      });
      await step('Verify mini cart count is 1', async () => {
        await miniCartPage.verifyMiniCartCount('1');
      });
    });
  });

  test.describe(() => {
    test.use({ storageState: { cookies: [], origins: [] } });
    test('Saucedemo test - Products page is not displayed on failed login', async ({
      loginPage,
      productsPage,
      step,
    }) => {
      await step('Navigate to inventory page (expect login page)', async () => {
        await loginPage.navigateToSauceDemoInventoryPage();
      });
      await step('Login with invalid credentials', async () => {
        await loginPage.loginWithInvalidCredentials();
      });
      await step('Verify login page is still displayed', async () => {
        await loginPage.verifyLoginPageIsDisplayed();
      });
      await step('Verify products page is not displayed', async () => {
        await productsPage.verifyProductsPageIsNotDisplayed();
      });
    });
  });
});
