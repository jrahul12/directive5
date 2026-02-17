import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appCss]'
})
export class CssDirective implements OnInit{

  constructor(private _ele: ElementRef) { }

  ngOnInit(): void {
    this._ele.nativeElement.classList.add('alert')
    this._ele.nativeElement.classList.add('alert-info')
  }

}
