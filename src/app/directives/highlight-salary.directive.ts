import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlightSalary]'
})
export class HighlightSalaryDirective implements OnInit {
  @Input() appHighlightSalary: number | undefined;

  constructor(private el: ElementRef) { }

  ngOnInit(): void {
    if (this.appHighlightSalary && this.appHighlightSalary > 100000) {
      this.el.nativeElement.style.backgroundColor = 'yellow';
    }
  }
}