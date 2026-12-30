const { test, expect } = require("@playwright/test");
const { AmazonSearchPage } = require("../Pages/AmazonSearchPage");

test("searches Amazon India for laptops and verifies the first result price", async ({
  page,
}) => {
  const amazonSearchPage = await AmazonSearchPage.create(page);

  await amazonSearchPage.open();
  await expect(amazonSearchPage.searchBox).toBeVisible();
  await amazonSearchPage.searchFor("laptop");

  await expect(page).toHaveURL(/\/s\?.*k=laptop/i);
  await expect(amazonSearchPage.searchResults.first()).toBeVisible();
  const productPage = await amazonSearchPage.openFirstResult();

  await expect(productPage).toHaveURL(/\/(?:dp|gp\/product)\//i);
  const productPrice = amazonSearchPage.productPriceOn(productPage);
  await expect(productPrice).toBeVisible();
  await expect(productPrice).toContainText(/₹|Rs\.?/i);
});
