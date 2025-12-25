import Model, { attr } from '@ember-data/model';

export default class UsersModel extends Model {
    @attr('string') declare firstname: string;
    @attr('string') declare lastname: string;
    @attr('string') declare email: string;
    @attr('string') declare mobile: string;
    @attr('string') declare username: string;
    @attr('string') declare secretkey: string;
    @attr('string') declare qrcodeurl: string;
    @attr('string') declare profilepic: string;
    @attr('string') declare roles: string;
    @attr('number') declare mailtoken: number;
    @attr('number') declare isactivated: number;
    @attr('number') declare isblocked: number;
}
