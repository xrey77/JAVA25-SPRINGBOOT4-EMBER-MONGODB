import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
// import { helper } from '@ember/component/helper';
import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:9090",
  headers: {'Accept': 'application/json',
          'Content-Type': 'application/json'}
})

export interface Products {
  id: number,
  category: string,
  descriptions: string,
  costprice: number,
  sellprice: number,
  qty: number,
  unit: string
}
  
export default class Search extends Component<{ Args: {} }> { 
// export default class Search extends Component<Products> {
  @tracked page = 1;
  @tracked totpage = 0;    
  @tracked totalrecords = 0;
  @tracked listMsg = '';
  @tracked isShow = false;
  // @tracked prods: Products | null = null;
  @tracked search = '';
  @tracked isFound: boolean = false;
  @tracked prods: Products[] = [];


  @action
  formatNumberWithCommaDecimal(xval: any): any {
    const formatter = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return formatter.format(xval);
  };

  @action
  searchProducts(pg: any, key: any) {
      api.get<{ products: Products[] }>(`/take/products/search/${pg}/${key}`)
        .then((res: any) => {
            this.prods = res.data.products;
            this.totpage = res.data.totpage;
            this.totalrecords = res.data.totalrecords;
            if (this.totpage > 1) {
              this.isShow = true;
            }
            this.page = res.data.page;
            this.isFound = true;
        }, (error: any) => {
            if (error.response) {
              this.listMsg = error.response.data.message;

            } else {
              this.listMsg = error.message;
            }
            this.isFound = false;
            this.totpage = 0;
            window.setTimeout(() => {
              this.listMsg = '';
              this.prods = [];
              this.totalrecords = 0;
              this.isShow = false;
            }, 3000);
    
        });    
  }

  
  @action
  submitSearchForm(event: any) {
    event.preventDefault();
    this.searchProducts(this.page, this.search);
  }

  @action
  nextPage(event: any) {
      event.preventDefault();    
      if (this.page === this.totpage) {
          return;
      }
      this.page = this.page + 1;
      this.searchProducts(this.page, this.search);
      return;
  }

  @action
  prevPage(event: any) {
      event.preventDefault();    
      if (this.page === 1) {
        return;
      }
      this.page = this.page - 1;
      this.searchProducts(this.page, this.search);
      return;    
  }

  @action
  firstPage(event: any) {
      event.preventDefault();    
      this.page = 1;
      this.searchProducts(this.page, this.search);
      return;    
  }

  @action
  lastPage(event: any){
      event.preventDefault();    
      this.page = this.totpage;
      this.searchProducts(this.page, this.search);
      return;    
  }         

}
