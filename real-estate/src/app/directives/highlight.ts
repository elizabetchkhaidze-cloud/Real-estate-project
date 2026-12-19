import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class Highlight {
  private el = inject(ElementRef);

  @HostListener('focus') onFocus() {
    this.el.nativeElement.style.borderColor = '#703bf7';
    this.el.nativeElement.style.boxShadow = '0 0 0 3px rgba(112, 59, 247, 0.25)';
  }

  @HostListener('blur') onBlur() {
    this.el.nativeElement.style.borderColor = '';
    this.el.nativeElement.style.boxShadow = '';
  }
}