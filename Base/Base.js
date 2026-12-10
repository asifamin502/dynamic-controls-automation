
import { Builder, Browser, By, until } from "selenium-webdriver";

class Base {

    constructor() {
        this.driver = new Builder()
            .forBrowser(Browser.CHROME)
            .build();
    }

    async openUrl(url) {
        await this.driver.get(url);
    }

    async waitForElement(locator) {
        await this.driver.wait(
            until.elementLocated(locator),
            10000
        );

        return await this.driver.findElement(locator);
    }

    async closeBrowser() {
        await this.driver.quit();
    }
}

export default Base;
