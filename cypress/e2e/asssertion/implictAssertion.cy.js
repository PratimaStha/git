describe("implict assertion", ()=>{
    it("should use implict assertion", ()=>{
        cy.visit("https://www.letskodeit.com/practice");
        cy.get("#product")
        .should("have.class","table-display")
        .and("be.visible")
        .find('tbody>tr:nth-child(2)')
        .find('td')
        .last()
        .should('contain','35')
        .and('have.class','price')
    })
})