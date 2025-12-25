import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import CookiesService from 'ember-cookies/services/cookies';
import jQuery from 'jquery';
import axios from 'axios';
import { service } from '@ember/service';

const api = axios.create({
    baseURL: "http://localhost:9090",
    headers: {'Accept': 'application/json',
              'Content-Type': 'application/json'}
})

export interface LoginSignature {
  username: string;
  password: string;
}

export default class Login extends Component<LoginSignature> {
  @service cookies: CookiesService;
  @service router: any;
  @tracked user: LoginSignature = {
    username: '',
    password: ''
  }

  @tracked message: string = '';
  @tracked isDisabled: boolean = false;

  @action
  submitData(event: Event) {
    event.preventDefault();    
    this.message = 'Please wait...';
    this.isDisabled = true;
    const data = JSON.stringify({ username: this.user.username, password: this.user.password });
    api.post("auth/signin", data)
    .then((res) => {
            this.message = res.data.message;
            if (res.data.qrcodeurl !== null) {
                this.cookies.write('USERID', res.data.id, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                this.cookies.write('TOKEN', res.data.token, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                this.cookies.write('ROLE', res.data.roles, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                const userpic: string = `http://localhost:9090/users/${res.data.userpic}`;
                this.cookies.write('USERPIC', userpic, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                this.user.username = '';
                this.user.password = '';
                this.message = '';
                jQuery("#reset").trigger('click');
                jQuery("#mfa").trigger('click');
            } else {
                this.cookies.write('USERID', res.data.id, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                this.cookies.write('USERNAME', res.data.username, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                this.cookies.write('TOKEN', res.data.token, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                this.cookies.write('ROLE', res.data.roles, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                const userpic: string = `http://localhost:9090/users/${res.data.userpic}`;
                this.cookies.write('USERPIC', userpic , { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours

                setTimeout(function() {                                  
                  jQuery("#reset").trigger('click');
                  jQuery("#closeLogin").trigger('click');
                }, 3000);
                this.router.replaceWith('index');
                window.location.reload();
            }
        }, (error: any) => {
            if (error.response) {
              this.message = error.response.data.message;
            } else {
              this.message = error.message;
            }
            window.setTimeout(() => {
                this.message = '';
                this.isDisabled=false;
            }, 3000);
    });
  }
  
  @action
  closeLogin(event: Event) {
    jQuery("#reset").trigger('click');
      this.message = '';
  }

}
