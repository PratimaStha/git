describe("mouseover-invoke command and uncheck demo", () => {
    it("new window", () => {
        cy.visit("https://www.letskodeit.com/practice")
        cy.get('#courses-iframe').then(($frame) => {
            const search = $frame.contents().find('input[id="search"]')
            cy.wrap(search).type('selenium')
         const link = $frame.contents().find('a[href="/courses"]')
         cy.wrap(link.first()).click();






        })
    })
})