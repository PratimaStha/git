describe("mouseover and uncheck demo", () => {

    it.skip("should understand how to handle alert popup", () => {
        cy.visit("https://www.letskodeit.com/practice")
        cy.get("#alertbtn").click();
        cy.on("window:alert", (alertText)=>{
            expect(alertText).to.equal('Hello , share this practice page and share your knowledge')
        })

       //trigger focus and click
     

    })
     it.skip("should understand how to handle confirm alert popup", () => {
        cy.visit("https://www.letskodeit.com/practice")
        cy.get("#confirmbtn").click();
          cy.on("window:confirm", (confirmText)=>{
            expect(confirmText).to.equal('Hello , Are you sure you want to confirm?')
            return true
        })
    })

  
       it("should understand how to handle cancel alert popup", () => {
        cy.visit("https://www.letskodeit.com/practice")
        cy.get("#confirmbtn").click();
          cy.on("window:confirm", (cancelText)=>{
            expect(cancelText).to.equal('Hello , Are you sure you want to confirm?')
            return false
               })

   

  
     

     })
});