const { test, expect } = require("@playwright/test");
const { AmazonAccountMenuPage } = require("../Pages/AmazonAccountMenuPage");

test("opens Your Account from Amazon's All menu", async ({ page }) => {
  const accountMenuPage = await AmazonAccountMenuPage.create(page);

  await accountMenuPage.open();
  await expect(accountMenuPage.allMenuButton).toBeVisible();
  await accountMenuPage.openAllMenu();
  await expect(accountMenuPage.menuPanel).toBeVisible({ timeout: 15_000 });
  await accountMenuPage.scrollToYourAccountAndClick();

  await expect(page).toHaveURL(/\/gp\/css\/homepage\.html/);
  await expect(
    page.getByRole("heading", { name: "Your Account", exact: true }),
  ).toBeVisible();
});
