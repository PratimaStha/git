describe("check and uncheck demo", () => {
    // it("should understand various options", () => {
    //     cy.visit("https://www.letskodeit.com/practice")
        
    //     //select
    //     cy.get("#carselect")
    //    .select("benz");
    //    //select multuple values
    //    cy.get("#multiple-select-example").select(["apple","orange"])


    // })
    it("should understand various options", () => {
        cy.visit("https://ingrails.com/school")
        cy.get("input[placeholder='Email/Username']").type('wlink-school')
        cy.get("//input[@id='password']").type("Vedamis2025")
        
        //select
    //     cy.get("#carselect")
    //    .select("benz");
    //    //select multuple values
    //    cy.get("#multiple-select-example").select(["apple","orange"])


    })
})