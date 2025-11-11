describe("click demo", () => {
    it("should use click demo", () => {
        cy.visit("https://www.letskodeit.com/practice")
        //default click on center
             cy.get('#opentab').dblclick()
        // cy.get('#opentab').click('top')
        // cy.get('#opentab').click('topLeft')   
        //   cy.get('#opentab').click('topRight')   
        //     cy.get('#opentab').click('buttom')



        // click accepts x and y coordinate
        //  cy.get('#opentab').click(20,10)


        // Ignore Error Checking
        // cy.get("#hide-textbox").click()
        // cy.get("#displayed-text").click({ force: true })




        //click Multiple Element
        //  cy.get("input[name='cars']").click({ multiple: true })




        //scroll behavior
        cy.get('#mousehover').click({ scrollBehavior: 'top' })



    })
})