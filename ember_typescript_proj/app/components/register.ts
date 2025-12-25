import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import axios from 'axios';
import jQuery from 'jquery';

const api = axios.create({
    baseURL: "http://localhost:9090",
    headers: {'Accept': 'application/json',
              'Content-Type': 'application/json'}
})

export interface RegisterSignature {
  firstname: any;
  lastname: any;
  email: any;
  mobile: any;
  username: any;
  password: any;
}

export default class Register extends Component<RegisterSignature> {

   @tracked userReg: RegisterSignature = {
     firstname: null,
     lastname: null,
     email: null,
     mobile: null,
     username: null,
     password: null
   }

  @tracked message = '';

  @action
  submitRegistration(event: Event) {
    event.preventDefault();
    this.message = "Please wait...";
    const data = JSON.stringify({ 
      firstname: this.userReg.firstname,
      lastname: this.userReg.lastname,
      email: this.userReg.email,
      mobile: this.userReg.mobile,
      username: this.userReg.username, 
      password: this.userReg.password });
    api.post("auth/signup", data)
    .then((res) => {
            this.message = res.data.message;                
        }, (error: any) => {
            if (error.response) {
              this.message = error.response.data.message;
            } else {
              this.message = error.message;
            }
            window.setTimeout(() => {
                this.message = '';
            }, 3000);
    });
  }

  @action
  closeReg() {
    jQuery("#reset").trigger('click');
  }

}
