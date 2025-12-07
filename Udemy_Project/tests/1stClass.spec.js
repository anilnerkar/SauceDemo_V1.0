import { test, expect } from '@playwright/test';
test.describe.configure({ mode: 'parallel' });

test('Browser Context Playwright test', async ({ browser }) => {

  //chrome= plugin/Cookies
  const context = await browser.newContext();
  const page = await context.newPage();
  const Username = page.locator('#username');
  const SignInButton = page.locator('#signInBtn');
  const CardTitles = page.locator('.card-body a');
const documentLink = page.locator('[ href*="https://rahulshettyacademy.com/documents-request"]');
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  console.log(await page.title());
  await expect(page).toHaveTitle(/LoginPage Practise | Rahul Shetty Academy/);

  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#signInBtn').click();
  await Username.fill('rahulshettyacademy');
  await page.locator('input#password').fill('learning');
 await SignInButton.click();
  await page.locator('xpath=//a[normalize-space()="Category 1"]').click();

 // to clear the username field
   await Username.fill("");
   await Username.fill("anilnerkar");
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   await page.locator('input#password').fill('learning');
  await SignInButton.click();


  console.log (await page.locator(".card-body a").textContent())  //found 4 matching elements

  console.log(await page.locator(".card-body a").nth(0).textContent())
  //  console.log (await page.locator(".card-body a").first().textContent())
  //   console.log (await page.locator(".card-body a").last().textContent())

  console.log(await CardTitles.nth(1).textContent())
  console.log(await CardTitles.nth(2).textContent())
  console.log(await CardTitles.nth(3).click())
 await page.waitForLoadState('networkidle'); // wait to load all api calls  
  OR
  await page.waitForTimeout(2000); // wait for 2 seconds
  const allTitles = (await CardTitles.allTextContents()) //to get all titles
  console.log(allTitles);
 


});

// test('Page Playwright test', async ({ page }) => {
//   await page.goto('https://google.com');



test('UI Controls', async ({ browser }) => {

  //chrome= plugin/Cookies
  const context = await browser.newContext();
  const page = await context.newPage();
  const Username = page.locator('#username');
  const SignInButton = page.locator('#signInBtn');
  const CardTitles = page.locator('.card-body a');

  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

 // //dropdown with single option
  // const dropdown = page.locator('select.form-control');
  // //dropdown.selectOption('teach');
  // await dropdown.waitFor({ state: 'visible' });
  // dropdown.selectOption('consult'); //value

 page.waitForSelector('select.form-control');
await page.selectOption('select.form-control', 'consult');
//await page.pause();

//Radio button
await page.locator('span.radiotextsty').nth(1).click();
//await expect(page.locator('span.radiotextsty').last()).click();  
await page.locator('#okayBtn').click()
//Assertion for radio button
await expect(page.locator('span.radiotextsty').last()).toBeChecked();
await page.pause();
 
//Checkboxes
await page.locator('#terms').click();
await expect(page.locator('#terms')).toBeChecked(); 
//for blinking text 
await expect(documentLink).toHaveAttribute("class","blinkingText");

});


//Child Windows Handles

  test('Child Windows Handles', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  const documentLink = page.locator('[href*="documents-request"]');

  // ✅ Correctly wait for both: page event + click
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    documentLink.click()
  ]);

  // ✅ Get text from the new page
  const text = await newPage.locator('.red').textContent();
  console.log(text);

  // ✅ Assert text for better test stability
  await expect(newPage.locator('.red')).toHaveText(/.*@rahulshettyacademy\.com.*/);
  const arrayText = text.split('@');
  const domain = arrayText[1].trim().split(' ')[0];
  console.log(domain);
  await page.locator('#username').fill(domain);
  
  console.log(await page.locator('#username').textContent());
});


