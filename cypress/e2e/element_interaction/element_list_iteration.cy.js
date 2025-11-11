describe("check and uncheck demo", () => {
    it("should understand various options", () => {
        cy.visit("https://www.letskodeit.com/practice")
        // cy.get(".btn-style.class1").each((el, index, $list)=>{
        //     const itemText = el.text().trim()
        //     cy.wrap(el).should('contain', itemText)
        // })
        cy.get('#autosuggest').then(autoListInput => {
            cy.wrap(autoListInput).type('automation')
            cy.get('[class="ui-corner-all"]').each((el, index, $list) => {
                const itemText1 = el.text().trim()
               /// cy.wrap(el).should('contain', itemText1)

                if (itemText1 ="Cypress Automation"){
                    cy.wrap(el).clcik()
                }
               // console.log(itemText1);
            })
        })
            // .then(($list) => {
            //     expect($list).to.have.length(8)
            // })

    })
})