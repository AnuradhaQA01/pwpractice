class AmazonAccountMenuPage {
  constructor(page) {
    this.page = page;
    this.allMenuButton = page.getByRole("button", {
      name: "Open All Categories Menu",
    });
    this.menuPanel = page
      .locator("#hmenu-container.hmenu-visible")
      .locator("#hmenu-content")
      .last();
    this.yourAccountLink = this.menuPanel.getByRole("link", {
      name: "Your Account",
      exact: true,
    });
  }

  static async create(page) {
    return new AmazonAccountMenuPage(page);
  }

  async open() {
    await this.page.goto("https://www.amazon.in/");
  }

  async openAllMenu() {
    await this.allMenuButton.click();
  }

  async scrollToYourAccountAndClick() {
    await this.yourAccountLink.scrollIntoViewIfNeeded();
    await this.yourAccountLink.click();
  }
}

module.exports = { AmazonAccountMenuPage };
