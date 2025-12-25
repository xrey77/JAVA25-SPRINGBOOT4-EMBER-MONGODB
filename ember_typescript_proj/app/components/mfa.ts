import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { service } from '@ember/service';
import CookiesService from 'ember-cookies/services/cookies';
import jQuery from 'jquery'
import axios from 'axios';
import { action } from '@ember/object';

const api = axios.create({
    baseURL: "http://localhost:9090",
    headers: {'Accept': 'application/json',
              'Content-Type': 'application/json'}
})

export interface MfaSignature {
  otp: string;
}

export default class Mfa extends Component<MfaSignature> {
  @service cookies: CookiesService;
  @tracked otp: string = "";
  @tracked message = "";
  @tracked isDisabled: boolean = false;

  get userIDCookieValue(): string | undefined {
    return this.cookies.read('USERID');
  }

  get usertokenCookieValue(): string | undefined {
    return this.cookies.read('TOKEN');
  }

  @action
  submitToken(event: Event) {
        event.preventDefault();
        const newId: any = this.userIDCookieValue;
        const newToken:any = this.usertokenCookieValue;
        this.isDisabled=true;
        this.message = 'please wait..';
        const jsonData =JSON.stringify({otp: this.otp});
        api.patch(`api/mfa/verifytotp/${newId}`,jsonData, { headers: {
          Authorization: `Bearer ${newToken}`
        }})
        .then((res: any) => {
            this.message = res.data.message;
              window.setTimeout(() => {
                this.message = '';
                this.cookies.write('USERNAME', res.data.username, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                window.location.reload();
              }, 3000);
        }, (error: any) => {
                if (error.response) {
                  this.message = error.response.data.message;
                } else {
                  this.message = error.message;
                }
                window.setTimeout(() => {
                    this.isDisabled=false;
                    this.message = '';
                    this.otp = '';
              }, 3000);
        });            
  }

  @action
  closeMfa() {
    jQuery("#reset").trigger('click');
    this.otp = '';
    this.message = '';
    this.cookies.clear('USERID');
    this.cookies.clear('USERNAME');
    this.cookies.clear('TOKEN');
    this.cookies.clear('ROLE');
    this.cookies.clear('USERPIC');
    window.location.reload();
  }
}
