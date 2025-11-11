// describe("fixtures", function(){

//     before("using fixtures for login",function()  {
//         cy.fixture("example").then((data) => {
//             this.data = data
//         })
//     })
//     it("should understand various options", function() {
//         cy.visit("https://www.letskodeit.com/login")
//         cy.get('#email').type(this.data.username)
//         cy.get('#login-password').type(this.data.password)
//         cy.get('#login').click();


//     })
// })

//instead of function use can make variable 
describe("fixtures", ()=>{
    let globalvariable

    before("using fixtures for login",()=>  {
        cy.fixture("example").then((data) => {
            globalvariable = data
        })
    })
    it("should understand various options", ()=> {
        cy.visit("https://www.letskodeit.com/login")
        cy.get('#email').type(globalvariable.test1.username)
        cy.get('#login-password').type(globalvariable.test2.courses)
        cy.get('#login').click();


    })
})