
import Base from "../Base/Base.js";
import { By, until } from "selenium-webdriver";

class DynamicControls extends Base {

    async openWebsite() {
        await this.openUrl(
            "https://the-internet.herokuapp.com/dynamic_controls"
        );
    }

    
    async removeCheckbox() {

        const checkbox = await this.waitForElement(
            By.id("checkbox")
        );

        const removeButton = await this.waitForElement(
            By.xpath("//button[normalize-space()='Remove']")
        );

        await removeButton.click();

      
        const message = await this.waitForElement(
            By.id("message")
        );

        await this.driver.wait(
            until.elementTextIs(message, "It's gone!"),
            10000
        );

        
        await this.driver.wait(
            until.stalenessOf(checkbox),
            10000
        );

        const remainingCheckbox = await this.driver.findElements(
            By.id("checkbox")
        );

        if (remainingCheckbox.length === 0) {
            console.log("Test 1 Passed: Checkbox removed successfully");
        }
    }


   
    async enableTextField() {

        const inputField = await this.waitForElement(
            By.css("#input-example input")
        );

        
        const initialStatus = await inputField.isEnabled();

        if (initialStatus === false) {
            console.log("Text field is initially disabled");
        }

        
        const enableButton = await this.waitForElement(
            By.xpath("//button[normalize-space()='Enable']")
        );

        await enableButton.click();

       
        await this.driver.wait(
            until.elementIsEnabled(inputField),
            10000
        );

        
        await inputField.sendKeys("Asif");

       
        const enteredName = await inputField.getAttribute("value");

        if (enteredName === "Asif") {
            console.log("Name entered successfully");
        }

      
        const message = await this.waitForElement(
            By.id("message")
        );

        await this.driver.wait(
            until.elementTextIs(message, "It's enabled!"),
            10000
        );

        console.log("Test 2 Passed: Text field enabled successfully");
    }
}

export default DynamicControls;
