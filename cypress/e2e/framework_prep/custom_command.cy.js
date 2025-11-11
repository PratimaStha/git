 describe("fixtures", ()=>{

    it("normally",()=>
          {
       cy.visit('https://www.letskodeit.com/practice')
       cy.get("#openwindow").then(($element)=>{
        const text = $element.text();
        cy.log(text);
        expect(text).eq('Open Window')
       })


       cy.get('#openwindow').getText().then((elementText)=>{
        expect(elementText).eq('Open Window')
        cy.log(elementText)
       })
        })



    })