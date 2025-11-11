describe("fixtures", ()=>{

    it.skip("login",()=>
          {
       cy.visit('https://www.letskodeit.com/login')
       cy.login('test@email.com', 'abcabc')
      
       })
         it("courses",()=>
          {
       cy.visit('https://www.letskodeit.com/courses')
       cy.search_course('JavaScript', 'playwright')
      
       })

    })