import {login} from '../../support/pages/login_page'
describe("environment variable",()=>{
    
    it("Login with valid credentials", ()=>{
        cy.visit('/login')
        cy.log(Cypress.env('username'));
        login.Login(Cypress.env('username'),Cypress.env('password') )
      //  login.enterpassword(Cypress.env('password'))
      
    //    cy.get("//div[@data-component='button']//div[@class='dropdown']").toBeVisible();
    })
    
})