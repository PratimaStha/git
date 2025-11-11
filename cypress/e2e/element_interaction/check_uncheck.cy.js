describe("check and uncheck demo", () => {
    it("should understand various options", () => {
        cy.visit("https://www.letskodeit.com/practice")
        //all checkboxes
        cy.get("#checkbox-example-div input[type='checkbox']")
            .check();
        // alluncheck
        cy.get("#checkbox-example-div input[type='checkbox']")
            .uncheck();

        //Checkboxe one
        cy.get("#checkbox-example-div input[type='checkbox']")
            .uncheck('benz');

        //check multiple 
        cy.get("#checkbox-example-div input[type='checkbox']")
            .check(['benz', 'bmw']);



        //radiobutton all
        cy.get("fieldset>label>input[type='radio']").check();
        //    cy.get("#bmwradio").check();
        cy.get("fieldset>label>input[type='radio']").check('bmw');



    })
})