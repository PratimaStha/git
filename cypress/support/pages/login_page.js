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

    submitLogin() {
        cy.get('#login').click();
    }
}
export const login = new LoginPage()