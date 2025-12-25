import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import axios from 'axios';

const api = axios.create({
    baseURL: "http://localhost:9090",
    headers: {'Accept': 'application/json',
            'Content-Type': 'application/json'}
})

interface Products {
  id: number,
  category: string,
  descriptions: string,
  costprice: number,
  sellprice: number,
  qty: number,
  unit: string
}

interface Productdata {
  page: number,
  totpage: number,
  products: Products
}

export default class List extends Component<Products> {
    
    @tracked page = 1;
    @tracked totpage = 0;    
    @tracked listMsg = '';
    @tracked prods: Products;
    // @tracked prods: Product[] = [];

    @action
    formatNumberWithCommaDecimal(xval: any): any {
      const formatter = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      return formatter.format(xval);
    };
  
    @action
    fetchProducts(pg: any) {
      api.get<Productdata>(`/take/products/list/${pg}`)
        .then((res: any) => {        
            const data: Productdata = res.data;
            console.log(data);
            this.prods = data.products;
            this.totpage = data.totpage;
            this.page = data.page;
        }, (error: any) => {
            this.listMsg = error.response.data.message;
        });
        window.setTimeout(() => {
          this.listMsg = '';
      }, 3000);              

    }

    @action
    firstPage(event: any) {
      event.preventDefault();
      this.page = 1;
      this.fetchProducts(this.page);
      return;
    }

    @action
    nextPage(event: any) {        
      event.preventDefault();
      if (this.page === this.totpage) {
          return;
      } 
      this.page += 1;
      this.fetchProducts(this.page);
   }

   @action
   prevPage(event: any) {
      event.preventDefault();
      this.page -= 1;
      this.fetchProducts(this.page);
      return;
  }

  @action
  lastPage(event: any) {
      event.preventDefault();
      this.page = this.totpage;
      this.fetchProducts(this.page);
      return;
  }
}
