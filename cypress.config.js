const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  // retries: {
  //   runMode: 2,
  //   openMode: 1,
  // },
  reporterOptions: {
   reporterOptions:{
    reportFilename: "[status]_[datetime]-report",
    timestamp:"longDate",
    charts:true,
    reportPageTitle:'Cypress Test ',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    // ignoreVideos : true,
    // videoOnFailOnly: false
    env:{
      username:'test@email.com',
      password:'abcabc'

    },

   }
  },
  e2e: {
    baseUrl :"https://www.letskodeit.com",
     env:{
      username:'test@email.com',
      password:'abcabc'

    },
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);      // implement node event listeners here
    },
  },
});
