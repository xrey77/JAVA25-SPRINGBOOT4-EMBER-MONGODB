'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');

module.exports = function (defaults) {
  let app = new EmberApp(defaults, {
    babel: {
      generatorOpts: {
        compact: false
      }      
    },    
    emberData: {
      deprecations: {
        DEPRECATE_STORE_EXTENDS_EMBER_OBJECT: false,
      },
    },
    'ember-bootstrap': {
      bootstrapVersion: 5,
      importBootstrapCSS: true
    },
    'ember-cli-babel': { enableTypeScriptTransform: true },

  });
  app.import('node_modules/bootstrap/dist/js/bootstrap.bundle.min.js');
  return app.toTree();
};
