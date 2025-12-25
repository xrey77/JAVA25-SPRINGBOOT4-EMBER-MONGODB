import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { service } from '@ember/service';
import CookiesService from 'ember-cookies/services/cookies';
import jQuery from 'jquery';
import axios from 'axios';

const api = axios.create({
baseURL: "http://localhost:9090",
headers: {'Accept': 'application/json',
            'Content-Type': 'application/json'}
})

export interface ProfileSignature {
  firstname: string;
  lastname: string;
  email: string;
  mobile: string;
  profilepic: any;
  newpassword: string;
  confnewpassword: string;
  qrcodeurl: string;
}

export default class Profile extends Component<ProfileSignature> {

 @service cookies: CookiesService;

 @tracked profileMsg = "";
 @tracked firstname = '';
 @tracked lastname = '';
 @tracked email = '';
 @tracked mobile = '';
 @tracked profilepic: any;
 @tracked newpassword = '';
 @tracked confnewpassword = '';
 @tracked qrcodeurl = '';

  @tracked id = "";
  @tracked token = "";
  @tracked showSave: boolean = false;
  @tracked cbChangePwd: boolean = false;
  @tracked cbMfa: boolean = false;


  get useridCookieValue(): string | undefined {
    return this.cookies.read('USERID');
  }

  get usertokenCookieValue(): string | undefined {
    return this.cookies.read('TOKEN');
  }

  get loadUserData(): string {
    this.profileMsg = "wait..retrieving user details.";
    const newId: any = this.useridCookieValue;
    const newToken: any = this.usertokenCookieValue;
    api.get(`/api/getuserid/${newId}`, { headers: {
        Authorization: `Bearer ${newToken}`
    }} )
        .then((res: any) => {
            this.firstname = res.data.firstname;
            this.lastname = res.data.lastname;
            this.email = res.data.email;
            this.mobile = res.data.mobile;
            const userpic: string = `http://localhost:9090/users/${res.data.userpic}`;
            jQuery("#userpic").attr('src',userpic);
            window.setTimeout(() => {
              this.profileMsg = "";
          },1000);

            this.qrcodeurl = res.data.qrcodeurl;
          }, (error: any) => {
                if (error.response) {
                  this.profileMsg = error.response.data.message;

                } else {
                  this.profileMsg = error.message;
                }        
                window.setTimeout(() => {
                    this.profileMsg = "";
                },3000);
        });
        return "";
  }

  @action
  submitProfileForm(e: any) {
    e.preventDefault();
    this.profileMsg = 'please wait...';
    const newId: any = this.useridCookieValue;
    const newToken: any = this.usertokenCookieValue;

    const data =JSON.stringify({ lastname: this.lastname, 
            firstname: this.firstname, mobile: this.mobile });

        api.patch(`/api/updateprofile/${newId}`, data, { headers: {
        Authorization: `Bearer ${newToken}`
        }} )
        .then((res: any) => {
                this.profileMsg = res.data.message;
                window.setTimeout(() => {
                    this.profileMsg = '';
                }, 3000);
          }, (error: any) => {
                if (error.response) {
                  this.profileMsg = error.response.data.message;

                } else {
                  this.profileMsg = error.message;
                }
                window.setTimeout(() => {
                    this.profileMsg = '';
                }, 3000);
        }); 
  }

  @action
  disableMFA(e: any) {
    e.preventDefault();
    const newId: any = this.useridCookieValue;
    const newToken: any = this.usertokenCookieValue;

    const data = JSON.stringify({ TwoFactorEnabled: false });
      api.patch(`/api/mfa/activate/${newId}`, data, { headers: {
            Authorization: `Bearer ${newToken}`
        }} )
        .then((res: any) => {
            this.profileMsg = res.data.message;
                window.setTimeout(() => {
                    this.profileMsg = '';
                    this.qrcodeurl = '';
                }, 3000);
          }, (error: any) => {
                if (error.response) {
                  this.profileMsg = error.response.data.message;

                } else {
                  this.profileMsg = error.message;
                }    
                window.setTimeout(() => {
                    this.profileMsg = '';
                }, 3000);
        });      
  }

  @action
  enableMFA(e: any) {
    e.preventDefault();
    const newId: any = this.useridCookieValue;
    const newToken: any = this.usertokenCookieValue;

    const data =JSON.stringify({ TwoFactorEnabled: true });
        api.patch(`/api/mfa/activate/${newId}`, data, { headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${newToken}`
        }} )
        .then((res: any) => {
            this.profileMsg = res.data.message;
                window.setTimeout(() => {
                    this.profileMsg = '';
                    this.qrcodeurl = res.data.qrcodeurl;
                }, 3000);
          }, (error: any) => {
                if (error.response) {
                  this.profileMsg = error.response.data.message;

                } else {
                  this.profileMsg = error.message;
                }    
                window.setTimeout(() => {
                    this.profileMsg = '';
                }, 3000);
        });        
  }



  @action
  changePwd(e: any) {
    e.preventDefault();
    if (this.newpassword === '') {
      this.profileMsg = 'please enter new password';
      window.setTimeout(() => {
          this.profileMsg = "";
      },3000);
      return;
    }
    if (this.confnewpassword === '') {
      this.profileMsg = 'please enter new password confirmation';
      window.setTimeout(() => {
          this.profileMsg = "";
      },3000);
      return;
    }

    if (this.newpassword !== this.confnewpassword) {
      this.profileMsg = 'please enter new password does not matched!';
      window.setTimeout(() => {
          this.profileMsg = "";
      },3000);
      return;      
    }

    const newId: any = this.useridCookieValue;
    const newToken: any = this.usertokenCookieValue;
    const data =JSON.stringify({ password: this.newpassword });
      api.patch(`/api/changepassword/${newId}`, data, { headers: {
      Authorization: `Bearer ${newToken}`
      }} )
      .then((res) => {
          if (res.data.statuscode == 200) {
              this.profileMsg = res.data.message;
              window.setTimeout(() => {
                  this.profileMsg = '';
              }, 3000);
              return;
          } else {
              this.profileMsg = res.data.message;
            window.setTimeout(() => {
              this.profileMsg = '';
              }, 3000);
              return;
          }
        }, (error: any) => {
              if (error.response) {
                this.profileMsg = error.response.data.message;

              } else {
                this.profileMsg = error.message;
              }
              window.setTimeout(() => {
                  this.profileMsg = '';
              }, 3000);
      });
  }

  @action
  changeProfilepic(event: any) {
    jQuery("#userpic").attr('src',URL.createObjectURL(event.target.files[0]));
    const file = event.target.files[0];
    const formdata = new FormData();
    formdata.append('myImage', file);
    const target = event.target as HTMLInputElement;
        if (target.files && target.files.length > 0) {
            this.profilepic = target.files[0];
            jQuery("#userpic").attr('src',URL.createObjectURL(this.profilepic));
        }

        if (this.profilepic) {
            const newId: any = this.useridCookieValue;
            const newToken: any = this.usertokenCookieValue;
      
            const formdata = new FormData();
            formdata.append('userpic', this.profilepic);

            api.patch(`/api/uploadpicture/${newId}`, formdata, { headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${newToken}`
            }} )
            .then((res: any) => {
                    this.profileMsg = res.data.message;
                    window.setTimeout(() => {
                        const userpic: string = `http://localhost:9090/users/${res.data.userpic}`;
                        jQuery("#userpic").attr('src',userpic);
                        this.cookies.write('USERPIC', userpic, { expires: new Date(Date.now() + 43000000) }); // Expires in 12 hours
                        this.profileMsg = '';
                        window.location.reload();
                    }, 3000);
            }, (error: any) => {
                    if (error.response) {
                      this.profileMsg = error.response.data.message;

                    } else {
                      this.profileMsg = error.message;
                    }
                    window.setTimeout(() => {
                        this.profileMsg = '';
                    }, 3000);
            });
        }
  }

  @action
  onetimePassword() {
    if (jQuery('#twofactor').is(":checked")) {
      jQuery("#cpwd").hide();
      jQuery("#mfa1").show();
      jQuery("#mfa2").show();
      jQuery('#changepwd').prop('checked', false);
      this.showSave = true;
    } else {
      jQuery("#mfa1").hide();
      jQuery("#mfa2").hide();
        this.showSave = false;
    }
  }

  @action
  changePassword() {
    if (jQuery('#changepwd').is(":checked")) {
      jQuery("#cpwd").show();
      jQuery("#mfa1").hide();
      jQuery("#mfa2").hide();
      jQuery('#twofactor').prop('checked', false);

       this.showSave = true;
    } else {
      jQuery("#cpwd").hide();
       this.newpassword = '';
       this.confnewpassword = '';
       this.showSave = false;
    }
   }

}
