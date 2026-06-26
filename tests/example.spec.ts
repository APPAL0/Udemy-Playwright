import { test,expect } from "@playwright/test";
test('simple basic test',async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
   await page.waitForLoadState('load');
   // const element=await page.locator('h5')
   // await expect(element).toBeVisible
   await page.waitForTimeout(5000)

    //const pageTitle= await page.locator('title')
    await expect(page).toHaveTitle('OrangeHRM')

   await page.locator('input[name="username"]').fill('Admin')
   await page.locator('input[name="password"]').fill('admin123')
   await page.click('.orangehrm-login-button')
   await page.waitForTimeout(7000)

})

test('pop up test' , async ({page})=>{
    await page.goto("https://www.dummysoftware.com/popupdummy_testpage.html")
    await page.waitForLoadState('load')

    
})


