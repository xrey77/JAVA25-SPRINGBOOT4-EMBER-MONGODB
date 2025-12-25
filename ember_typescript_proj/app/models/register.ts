import Model, { attr } from '@ember-data/model';

export default class RegisterDataModel extends Model {
    @attr('string') declare firstname: string;
    @attr('string') declare lastname: string;
    @attr('string') declare email: string;
    @attr('string') declare mobile: string;
    @attr('string') declare username: string;
    @attr('string') declare password: string;
}
