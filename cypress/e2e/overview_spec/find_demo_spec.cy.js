describe("chain command", ()=>{
    it("within command ", ()=>{


        cy.visit("https://www.letskodeit.com/practice");
        cy.get('#open-window-example-div').find('button').click()
                cy.get('#open-window-example-div').find('button', {log: false}).click()


        // cy.get('#open-window-example-div').within(()=>{
        //     cy.get('button').click()
        // })
      
    })
})