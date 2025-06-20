import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import DOMPurify from 'dompurify';
import { marked } from 'marked';

/**
 * Use this directive to parse markdown and set as innerHtml
 *
 * example:
 * <div [markdown]="'# header'">
 */
@Directive({
  selector: '[appMarkdown]',
  standalone: true,
})
export class MarkdownDirective implements OnChanges {
  @Input() appMarkdown: string;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnChanges(_changes: SimpleChanges): void {
    this.el.nativeElement.innerHTML = this.appMarkdown
      ? DOMPurify.sanitize(marked.parse(this.appMarkdown))
      : '';
  }
}
