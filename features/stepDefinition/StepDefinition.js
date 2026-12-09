// const { Given, When,Then, setDefaultTimeout } = require('@cucumber/cucumber');
// const { chromium } = require('playwright');
// const { expect } = require('@playwright/test');

import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import { expect } from '@playwright/test';

setDefaultTimeout(60 * 1000);

//Given('step to be performed', async function(){})

Given('User must be on the Login Page', async function() {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    await this.page.goto('https://demowebshop.tricentis.com/login'); 
})

When('User enters valid email and password', async function () {

    const email= this.page.getByLabel('Email:')
    const password=this.page.getByRole('textbox',{name:'Password'})
    
    await email.fill('john.xyz@gmail.com')
    await password.fill('John@123')
    await this.page.waitForTimeout(1000) 
  
});

When('User clicks on the login button', async function () {

    const loginBtn= this.page.getByRole('button', { name: 'Log in' })
    await loginBtn.click()
  
});

Then('User should be redirected to the dashboard page', async function () {

    const accEmail= this.page.getByText('john.xyz@gmail.com')
    await expect(accEmail).toHaveText('john.xyz@gmail.com')
    await this.page.close()
  
});


When('User enters invalid email and password', async function () {

    const email= this.page.getByLabel('Email:')
    const password=this.page.getByRole('textbox',{name:'Password'})
    
    await email.fill('lily.xyz@gmail.com')
    await password.fill('Lily@12345')
    await this.page.waitForTimeout(1000) 

});

Then('User should see an error message', async function () { 

   const errorMsg= this.page.getByText('The credentials provided are incorrect')
   const errorMsgText= await errorMsg.textContent()
   expect(errorMsgText).toBe('The credentials provided are incorrect')
   await this.page.close()
 

});

When('User enters a new email and password', async function () {

    const email= this.page.getByLabel('Email:')
    const password=this.page.getByRole('textbox',{name:'Password'})
    
    await email.fill('aadya.xyz@gmail.com')
    await password.fill('Aadya@123')
    await this.page.waitForTimeout(1000) 

});

Then('User should see an error message about new email', async function () {
 
 //const errorMsg= this.page.getByText('No customer account found')
    const errorMsg= this.page.locator('.validation-summary-errors ul li')
   const errorMsgText= await errorMsg.textContent()
   expect(errorMsgText).toBe('No customer account found')
   await this.page.close()
});