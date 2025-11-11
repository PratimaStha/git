
describe("hooks", () => {

    // before hooks() 
    // //it runs before starting the execution of the first test,  it runs only once before any of the test starts
    before(" before ALL", () => {
        cy.log("BEFORE ALL")

    })

    // after hooks() 
    // it runs after starting the execution of the first test,  it runs only once after any of the test starts
    after("after", () => {
        cy.log("after all test cases")

    })

    //Beforeeaxh
    //it run before every test case
    beforeEach("before eachhh", () => {
        cy.log("before eachhhh")

    })

    //Aftereach
    // it runs after every test cases
    afterEach("after eachhhh", () => {
        cy.log("after each")

    })



    it("test 1", () => {
        cy.log("Hello World")

    })
    it("test 2", () => {
        cy.log("Hello World 2")


    })
})