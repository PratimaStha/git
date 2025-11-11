describe("Get method and CSS example", () => {
    it("should learn get and css", () => {
        cy.visit("https://www.letskodeit.com/courses")
        //Tag name
        cy.get('button')


        //ID
        cy.get('#name')

        //class name 
        cy.get('.inputs')

        //attribute value
        cy.get('[placeholder="Enter your name"]')

        // class value
        cy.get('[class="inputs displayed-class"]')


        //tag name and attribute value
        cy.get("input[id='name']:visible")

        //Tag name and multiple attribute value
        cy.get("input[id='name][placeholder='Enter Your Name']")


        //should attr/ invoke alternatives




















    })
})