import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import CookiesService from 'ember-cookies/services/cookies';

export default class ApplicationController extends Controller {
    @service cookies: CookiesService;
    @service router: any;
    
    get usernameCookieValue(): string | undefined {
        return this.cookies.read('USERNAME');
    }

    get userpicCookieValue(): string | undefined {
        return this.cookies.read('USERPIC');
    }

    @tracked userName: any = "";
    @tracked userPic: any = "";

    @action
    upateUserName() {
        const newUsername: any = this.usernameCookieValue;
        return this.userName = newUsername;
    }

    @action
    updateUserPic() {
        const newUserpic: any = this.userpicCookieValue;
        console.log(newUserpic);
        return this.userPic = newUserpic;
    }

    @action
    userLogout() {
        this.cookies.clear('USERID');
        this.cookies.clear('USERNAME');
        this.cookies.clear('TOKEN');
        this.cookies.clear('ROLE');
        this.cookies.clear('USERPIC');
        this.userName = "";
        this.userPic = "";
    }

  }
