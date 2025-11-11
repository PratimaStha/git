describe("explict assertion", ()=>{
    it("should use explict assertion", ()=>{
        cy.visit("https://www.letskodeit.com/practice");
        let firstText
        let secondText

        cy.get("#product")
        .find('tbody tr:nth-child(2)')
        .find('td').first().then(($first)=> {
            firstText =$first.text()
        })
        cy.get("#product")
        .find('tbody tr:nth-child(3)')
        .find('td').first().then(($third)=>{
            secondText =$third.text()
            expect(secondText).to.equal(firstText)
        })
        
    })
})