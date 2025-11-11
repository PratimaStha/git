describe("logn",()=>{
     let gd
    beforeEach("login url", ()=>{
    login.loginurl();
     cy.fixture("example").then((data)=>{
        gd = data;
        
     })

    })
    
})