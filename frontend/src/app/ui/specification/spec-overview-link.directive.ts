import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  SpecificationlinkView,
  SpecversionlinkView,
} from 'src/app/generated/project.views';

/**
 * Add this directive on an <a> element to make it a link to the overview page
 * for that specific type of spec (message model / ontology etc)
 */
@Directive({
  selector: '[appSpecOverviewLink]',
  standalone: true,
})
export class SpecOverviewLinkDirective implements OnInit, OnChanges {
  @Input() specVersion?: SpecversionlinkView;
  @Input() specification?: SpecificationlinkView;

  constructor(
    private el: ElementRef<HTMLAnchorElement>,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.el.nativeElement.addEventListener('click', (e) => {
      e.preventDefault();
      this.router.navigateByUrl(this.getLink());
    });
  }

  ngOnChanges(_changes: SimpleChanges): void {
    this.el.nativeElement.setAttribute('href', this.getLink());
  }

  getSpecId(): string | undefined {
    return this.specVersion?.specification ?? this.specification?.id;
  }

  getLink(): string {
    const reference = this.specVersion ?? this.specification;

    if (!reference) return '';

    let routerLink = '';
    if (reference.messageModel) {
      routerLink = `/message-model/${this.getSpecId()}`;
    }
    if (reference.ontology) {
      routerLink = `/ontology/${this.getSpecId()}`;
    }
    if (reference.technicalSpec) {
      routerLink = `/technical-standard/${this.getSpecId()}`;
    }
    if (reference.externalSpec) {
      routerLink = `/external-specification/${this.getSpecId()}`;
    }
    if (reference.taxonomySpec) {
      routerLink = `/taxonomy/${this.getSpecId()}`;
    }
    if (reference.jsonSchemaSpec) {
      routerLink = `/json-schema-specification/${this.getSpecId()}`;
    }
    return routerLink;
  }
}
