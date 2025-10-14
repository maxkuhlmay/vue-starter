import CreatePagePlugin from "@magnolia/cli-create-page-plugin";
import CreateComponentPlugin from "@magnolia/cli-create-component-plugin";
import CreateVirtualUriPlugin from "@magnolia/cli-create-virtual-uri-plugin";
import CreateContentTypePlugin from "@magnolia/cli-create-content-type-plugin";
import CreateAppPlugin from "@magnolia/cli-create-app-plugin";
import CreateLightModulePlugin from "@magnolia/cli-create-light-module-plugin";
import StartPlugin from "@magnolia/cli-start-plugin";
export default {
  analytics: {
    enabled: true,
    // Set to false to turn off analytics
    uuid: "d7a52161-7719-43da-bddc-179b35a85b83"
  },
  // Logger configuration
  // see: https://github.com/winstonjs/winston#logging for logging levels explanation
  logger: {
    filename: './mgnl.error.log',
    fileLevel: 'debug',
    consoleLevel: 'info'
  },
  // Here you can add plugins you want to use with MGNL CLI
  plugins: [new CreatePagePlugin({
      framework: '@magnolia/cli-vue-prototypes',
      prototype: 'starter',
      templateData: {
        port: '8181'
      }
    }), new CreateComponentPlugin({
      framework: '@magnolia/cli-vue-prototypes',
      prototype: 'starter'
    }), new CreateVirtualUriPlugin(),
    new CreateContentTypePlugin(),
    new CreateAppPlugin(),
    new CreateLightModulePlugin(),
    new StartPlugin({
      tomcatPath: './.magnolia/apache-tomcat'
    })
  ],
  type: "vue",
  lightModulesPath: "./light-modules",
  lightModule: "spa-lm",
  componentMappingFilePath: "./spa/src/magnolia.config.js",
  componentsSpaPath: "./spa/src/app/templates/components",
  pagesSpaPath: "./spa/src/app/templates/pages"
};
