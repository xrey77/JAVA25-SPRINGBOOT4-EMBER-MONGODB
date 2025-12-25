import Model, { attr } from '@ember-data/model';

export default class LoginModel extends Model {
    @attr username: any;
    @attr password: any;
}
