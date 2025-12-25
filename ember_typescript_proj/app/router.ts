    // app/router.js
    import EmberRouter from '@ember/routing/router';
    import config from './config/environment';

    export default class Router extends EmberRouter {
      location = config.locationType;
      rootURL = config.rootURL;
    }

    Router.map(function () {
      this.route('index',{path: '/'});
      this.route('aboutus');
      this.route('contactus');
      this.route('list');
      this.route('catalogs');
      this.route('search');
      this.route('profile');
    });