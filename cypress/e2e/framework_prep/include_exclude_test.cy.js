
describe("include exclude test cases", () => {

     it("test 1", () => {
        cy.log("Hello World")

    })
    // only means only this test case run other will not run
    it.only("test 2", () => {
        cy.log("Hello World 2")


    })
     it("test 3", () => {
        cy.log("Hello World")

    })
    it("test 4", () => {
        cy.log("Hello World 2")


    })
})
