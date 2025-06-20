import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ExternalSpecificationInterface } from 'src/app/generated/external-specification/external-specification.interface';
import { MessageModelInterface } from 'src/app/generated/message-model/message-model.interface';
import { OntologyModelInterface } from 'src/app/generated/ontology-model/ontology-model.interface';
import { TaxonomyInterface } from 'src/app/generated/taxonomy/taxonomy.interface';
import { TechnicalStandardInterface } from 'src/app/generated/technical-standard/technical-standard.interface';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { DatePipe, formatDate } from '@angular/common';

type Specification =
  | MessageModelInterface
  | ExternalSpecificationInterface
  | OntologyModelInterface
  | TaxonomyInterface
  | TechnicalStandardInterface;

@Component({
  selector: 'app-spec-header',
  templateUrl: './spec-header.component.html',
  styleUrls: ['./spec-header.component.scss'],
  standalone: true,
  imports: [MarkdownDirective, DatePipe],
})
export class SpecHeaderComponent implements OnChanges {
  @Input() specification: Specification;
  @Input() specType: string = 'Specification';

  createdAtLabel = '';

  ngOnChanges(changes: SimpleChanges): void {
    this.createdAtLabel = formatDate(
      this.specification.Artefact.createdAt,
      'y-MM-dd H:mm',
      'en_US',
      undefined,
    );
  }

  hideMissingImage(event: Event) {
    (event.target as HTMLImageElement).style.display = 'none';
  }
}
