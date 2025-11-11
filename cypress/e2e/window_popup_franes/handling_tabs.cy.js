describe("mouseover-invoke command and uncheck demo", () => {
    it.skip("should understand href attribute", () => {
        cy.visit("https://www.letskodeit.com/practice")
        cy.get("#opentab").should('have.attr', 'href')
            .and('include', '/courses')
        // cy.get('div>input[id="search"]').type('selenium');
        // cy.get("button[type='submit']").click();





    })
    it.skip("should visit the new tab, removing target attribute", () => {
        cy.visit("https://www.letskodeit.com/practice")

        //inorder to open the module on same tab 
        cy.get("#opentab").invoke('removeAttr', 'target').click()
        cy.url().should('include', '/courses');
        cy.get('div>input[id="search"]').type('selenium');
        cy.get("button[type='submit']").click();

    })
    it("should visit the new tab,without removing target attribute", () => {
        cy.visit("https://www.letskodeit.com/practice")

        //inorder to open the module on same tab 
        cy.get("#opentab").then(newTab=>{
            const href = newTab.prop('href')
            cy.visit(href);
            cy.url().should('include', '/courses')
       // cy.url().should('include', '/courses');
        cy.get('div>input[id="search"]').type('selenium');
        cy.get("button[type='submit']").click();
        })
        cy.go('back');

    })
})