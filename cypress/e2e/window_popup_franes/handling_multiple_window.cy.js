describe("mouseover-invoke command and uncheck demo", () => {
    it("new window", () => {
        cy.visit("https://www.letskodeit.com/practice")
        cy.window().then((win) => {
            cy.stub(win, 'open').callsFake(() => {
                win.location.href = 'https://www.letskodeit.com/courses'
            }).as('windowOpen')
        })
        cy.get('#openwindow').click();
        cy.get('@windowOpen')
        //.should('be.calledWith', 'https://www.letskodeit.com/courses')
        cy.get('div>input[id="search"]').type('selenium');

        cy.get("button[type='submit']").click();


    })
})