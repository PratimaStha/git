describe("mouseover-invoke command and uncheck demo", () => {
    it("should understand various options", () => {
        cy.visit("https://www.letskodeit.com/practice")
        cy.get("div[class='mouse-hover-content']").invoke('show'); 
                cy.get("[href='#top']").click(); 

       

    })
})