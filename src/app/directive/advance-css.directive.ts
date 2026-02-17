import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAdvanceCss]'
})
export class AdvanceCssDirective {

  constructor(private _ele: ElementRef,
    private _renderer: Renderer2
  ) { }

  @HostListener('mouseover')
  onHover() {
    this._renderer.addClass(this._ele.nativeElement, 'alert')
    this._renderer.addClass(this._ele.nativeElement, 'alert-success')
    this._renderer.setStyle(this._ele.nativeElement, 'color', 'black')
    this._renderer.setStyle(this._ele.nativeElement, 'backgroundColor', 'yellow')

  }

  @HostListener('mouseout')
  onOut() {
    this._renderer.addClass(this._ele.nativeElement, 'white')
    this._renderer.setStyle(this._ele.nativeElement, 'color', 'black')
    this._renderer.setStyle(this._ele.nativeElement, 'backgroundColor', 'white')
  }
}
