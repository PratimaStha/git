export class LoginPage {

    loginurl() {
        cy.visit("https://www.letskodeit.com/login")
    }
    enterEmail(email) {
        cy.get('#email').type(email)
    }
    enterpassword(password) {
        cy.get('#login-password').type(password)
    }
    Login(email, password){
         cy.get('#email').type(email)
           cy.get('#login-password').type(password)
            cy.get('#login').click();

    }

    submitLogin() {
        cy.get('#login').click();
    }
}
export const login = new LoginPage()