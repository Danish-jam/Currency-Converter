import {
  AfterViewInit,
  Component,

  OnInit,
  ViewChild,
} from '@angular/core';
import { CurrencyService } from './Services/currency.service';
import { window } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'changecurrency';
  currency_from: any;
  currency_to: any;
  public amount_value: any;
  currencies: any
  amount: any = "1.00";
  isFromOpen_Form = false;
  isFromOpen_To = false;
  fromDropdownOpen = false;
  currencySearch = '';
  loading: boolean = true
  convertAmount: any
  firstAmontRate: any
  converterAmontRate: any
  convertedCurrencyDetails: boolean = false
  currentDateTime: string = '';
  constructor(private service: CurrencyService) { }


  ngOnInit(): void {
    this.service.getCurrenciesPromise().then((data) => {
      setTimeout(() => {
        this.currency_from = data[0];
        this.currency_to = data[4];
        this.currencies = data
        console.log(data);
        this.loading = false
      }, 3000);
    }
    );
  }

  swapCurrencies() {
    const currency_First = this.currency_from;
    this.currency_from = this.currency_to;
    this.currency_to = currency_First;
  }


  toggleFromDropdown() {
    this.isFromOpen_Form = !this.isFromOpen_Form
    this.isFromOpen_To = false
    this.convertedCurrencyDetails = false
  }
  toggleToDropdown() {
    this.isFromOpen_To = !this.isFromOpen_To
    this.isFromOpen_Form = false
    this.convertedCurrencyDetails = false
  }

  setFromCurrency(c: any) {
    this.currency_from = c;
    this.fromDropdownOpen = false;
    this.currencySearch = ''
    this.isFromOpen_Form = false
  }

  setToCurrency(c: any) {
    this.currency_to = c;
    this.fromDropdownOpen = false;
    this.currencySearch = ''
    this.isFromOpen_To = false
  }

  ConvertedDetails() {
    this.convertAmount = Number(this.amount) * (this.currency_to.rate / this.currency_from.rate);
    this.firstAmontRate = this.currency_from.rate / this.currency_to.rate
    this.converterAmontRate = this.currency_to.rate / this.currency_from.rate
    const now = new Date();
    this.currentDateTime = now.toLocaleString(); 
    this.convertedCurrencyDetails = true
  }

  
}
