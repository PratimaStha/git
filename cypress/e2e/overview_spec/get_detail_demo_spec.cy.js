describe("log", ()=>{
    it("logs ", ()=>{
        cy.visit("https://www.letskodeit.com/practice")
        cy.get('input', {log: true})
        cy.get('input', {timeout:7000})
    })
})