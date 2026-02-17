import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCredit]'
})
export class CreditDirective {

  constructor(private _ele: ElementRef,
    private _renderer: Renderer2
  ) { }

  @HostListener('keyup', ['$event'])
  onShow(event: Event) {
    let val = event.target as HTMLInputElement
    let result = val.value.replace(/\D+/g, '');
    if (result.length > 16) {
      result = result.substring(0, 16)
    }
    let getVal = result.replace(/(\d{4})(?=\d)/g, '$1 ');
    this._renderer.setProperty(val, 'value', getVal)
  }

}
