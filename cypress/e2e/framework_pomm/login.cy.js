//import { beforeEach } from 'mocha';
import {login } from '../../support/pages/login_page'

describe("logn",()=>{
     let gd
    beforeEach("login url", ()=>{
    login.loginurl();
     cy.fixture("example").then((data)=>{
        gd = data;
        
     })

    })
    it("Login with valid credentials", ()=>{
       
        login.enterEmail(gd.test1.username)
        login.enterpassword(gd.test1.password)
        login.submitLogin();
        cy.get("//div[@data-component='button']//div[@class='dropdown']").toBeVisible();
    })
   
})