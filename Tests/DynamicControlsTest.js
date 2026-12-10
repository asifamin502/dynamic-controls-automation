
import DynamicControls from "../Pages/DynamicControls.js";

// Test 1: Remove Checkbox
const test1 = new DynamicControls();

await test1.openWebsite();

await test1.removeCheckbox();
await test1.closeBrowser();



// Test 2: Enable Text Field
const test2 = new DynamicControls();

await test2.openWebsite();

await test2.enableTextField();

await test2.closeBrowser();


