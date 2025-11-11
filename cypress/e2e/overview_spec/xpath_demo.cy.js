describe("xpath selectors", () => {

    it(" xpath capability", () => {
        cy.visit("https://www.letskodeit.com");
        cy.get('[data-id="41189"] > .dynamic-link').click();
        cy.get("//input[@id='search']").type('pratima');
    })

})