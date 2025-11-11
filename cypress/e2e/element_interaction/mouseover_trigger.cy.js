describe("mouseover and uncheck demo", () => {
    it("should understand various options", () => {
        cy.visit("https://www.letskodeit.com/practice")

       //trigger focus and click
       cy.get("#hide-textbox").trigger('focus',20, 40, {force:true} )

       cy.get("#hide-textbox").trigger('click',20, 40, {force:true} )
       
       //mouseover the css
       cy.get("#mousehover").trigger("mouseover")


    })
})