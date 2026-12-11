'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');

module.exports = function (defaults) {
  const app = new EmberApp(defaults, {
    '@appuniversum/ember-appuniversum': {
      dutchDatePickerLocalization: true,
      disableWormholeElement: true,
    },
    'ember-simple-auth': {
      useSessionSetupMethod: true,
    },
    autoImport: {
      webpack: {
        resolve: {
          fallback: {
            // @frogcat/ttl2jsonld (via rdflib) only requires 'url' outside the browser
            url: false,
          },
        },
      },
    },
  });

  return app.toTree();
};
