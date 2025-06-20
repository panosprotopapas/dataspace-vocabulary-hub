import { Component, inject, input } from '@angular/core';

import { PrimeIcons } from 'primeng/api';

import { type SchemaIssue, type ValidationResult } from '../../validator.model';
import { ValidatorService } from '../../validator.service';

@Component({
  selector: 'app-schema-issue',
  standalone: true,
  imports: [],
  templateUrl: './schema-issue.component.html',
  styleUrls: ['./schema-issue.component.scss', '../alert.scss'],
})
export class SchemaIssueComponent {
  issue = input.required<SchemaIssue>();
  severity = input<'error' | 'warning'>('error');
  readonly validationResult = input.required<ValidationResult>();
  validatorService = inject(ValidatorService);

  get icon(): string {
    switch (this.severity()) {
      case 'error':
      case 'warning':
      default:
        return PrimeIcons.EXCLAMATION_TRIANGLE;
    }
  }
}
