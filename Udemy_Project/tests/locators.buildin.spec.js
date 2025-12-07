

const {test, expect } = require ('@playwright/test');
const { waitForDebugger } = require('inspector');

test('Builds-inLocators', async ({page})=>{


await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

// getByText used to locate an elements usaully images, logos, 

const logo = await page.getByAltText('company-branding')

await expect(logo).toBeVisible();

//getByPlaceholder to used= input by placeholder

await page.getByPlaceholder('Username').fill('Admin')
await page.getByPlaceholder('Password').fill('admin123')

//getByRole -used to locate Buttons, links

await page.getByRole('button', {type: 'submit'}).click();

//getByText 

//const name = await page.getByText('Eman Mostafa')

const name = await page.locator('p.oxd-userdropdown-name').textContent()
await expect (await page.getByText(name)).toBeVisible();



})

