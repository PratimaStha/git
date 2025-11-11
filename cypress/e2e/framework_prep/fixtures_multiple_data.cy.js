describe("fixtures", () => {
    let globalvariable

    before("using fixtures for login", () => {
        cy.fixture("search_course").then((data) => {
            globalvariable = data
        })
    })
    it.skip("should understand various options", () => {
        cy.visit("https://www.letskodeit.com/courses")
        cy.get('input[placeholder="Search Course"]').type(globalvariable.test1.search);
        cy.get("button[type='submit']").click()
        cy.xpath("//h4[normalize-space()='{course_name}']".replace('{course_name}', globalvariable.test1.course)).click();


    })
    //for run same code for multiple times
    it("multiple data", () => {
        cy.visit("https://www.letskodeit.com/courses")

        globalvariable.test1.forEach(testData => {
             cy.visit("https://www.letskodeit.com/courses")
            cy.get('input[placeholder="Search Course"]',  { timeout: 10000 }).type(testData.search);
            cy.get("button[type='submit']").click()
            cy.xpath("//h4[normalize-space()='{course_name}']".replace('{course_name}', testData.course)).click();
        })


    })
})