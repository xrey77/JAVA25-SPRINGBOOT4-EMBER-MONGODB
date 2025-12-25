import Model, { attr } from '@ember-data/model';

export default class ProductsDataModel extends Model {
    @attr('string') declare category: string;
    @attr('string') declare descriptions: string;
    @attr('number') declare qty: number;
    @attr('string') declare unit: string;
    @attr('number') declare costprice: number;
    @attr('number') declare sellprice: number;
    @attr('number') declare saleprice: number;
    @attr('string') declare productpicture: string;
    @attr('number') declare alertstocks: number;
    @attr('number') declare criticalstocks: number;
}
