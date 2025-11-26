import { LowerCasePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
import { it } from 'node:test';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

 transform(item:any[] ,search :string , key : string) : any[] {
  if(!item || ! search) return item;

  search = search.toLowerCase();
 return item.filter(i => i[key]?.toLowerCase().inculde(search))
 }

}
