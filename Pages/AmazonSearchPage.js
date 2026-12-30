const PRODUCT_PRICE_SELECTOR = [
  "#corePriceDisplay_desktop_feature_div .a-price.priceToPay",
  "#apex_desktop .a-price.priceToPay",
  "#priceblock_ourprice",
  "#price_inside_buybox",
].join(", ");

class AmazonSearchPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator("#twotabsearchtextbox");
    this.searchResults = page.locator(
      'div[data-component-type="s-search-result"]',);

    this.firstResultImage = this.searchResults.first().locator("img.s-image");
  }

  static async create(page) {
    return new AmazonSearchPage(page);
  }

  async open() {
    await this.page.goto("https://www.amazon.in/");
  }

  async searchFor(product) {
    await this.searchBox.fill(product);
    await this.searchBox.press("Enter");
  }

  async openFirstResult() {
    const productPagePromise = this.page.context().waitForEvent("page");
    await this.firstResultImage.click();
    const productPage = await productPagePromise;
    await productPage.waitForLoadState("domcontentloaded");
    return productPage;
  }

  productPriceOn(page) {
    return page.locator(PRODUCT_PRICE_SELECTOR).first();
  }
}

module.exports = { AmazonSearchPage };
