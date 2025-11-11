describe("check and uncheck demo", () => {
    it("should understand various options", () => {
        cy.visit("https://www.letskodeit.com/login")
        cy.get('#email').type("{backspace}")
        cy.get('#login-password').type("{backspace}")
        cy.get('#login').click();
      

    })
})