import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlightComplete]',
  standalone: true
})
export class HighlightCompleteDirective implements OnInit {
  @Input() appHighlightComplete = false;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    if (this.appHighlightComplete) {
      this.el.nativeElement.style.border = '2px solid green';
      this.el.nativeElement.style.backgroundColor = '#e8f5e9';
    } else {
      this.el.nativeElement.style.border = '2px solid orange';
      this.el.nativeElement.style.backgroundColor = '#fff8e1';
    }
  }
}