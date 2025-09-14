import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterCurrency'
})
export class FilterCurrencyPipe implements PipeTransform {

  transform(items: any[], searchText: string): any[] {
    if (!items) return [];
    if (!searchText) return items;

    searchText = searchText.toLowerCase();

    return items.filter(c =>
      (c.name && c.name.toLowerCase().includes(searchText)) ||
      (c.full_name && c.full_name.toLowerCase().includes(searchText))
    );
  }
}
