import { test } from '@fixturesetup';

const InvalidCredentialsData: { username: string; password: string }[] = [
  {
    username: 'abc',
    password: 'abc',
  },
  {
    username: '1234',
    password: '1234',
  },
];

test.describe.configure({ mode: 'parallel' });

test.describe('Parameterising tests', () => {
  InvalidCredentialsData.forEach(data => {
    test(`Invalid Login - Running same test with different invalid data ${data.username}`, async ({
      loginPage,
      step,
    }) => {
      await step('Navigate to inventory page (expect login page)', async () => {
        await loginPage.navigateToSauceDemoInventoryPage();
      });
      await step(`Login with invalid credentials: ${data.username}`, async () => {
        await loginPage.loginWithInvalidCredentials(data);
      });
    });
  });
});
