import { Component, inject, input } from '@angular/core';

import { PrimeIcons } from 'primeng/api';

import { type RuleIssue, type ValidationResult } from '../../validator.model';
import { ValidatorService } from '../../validator.service';

@Component({
  selector: 'app-rule-issue',
  standalone: true,
  imports: [],
  templateUrl: './rule-issue.component.html',
  styleUrls: ['./rule-issue.component.scss', '../alert.scss'],
})
export class RuleIssueComponent {
  rule = input.required<RuleIssue>();
  severity = input<'error' | 'warning' | 'notice' | 'info' | 'debug'>('error');
  readonly validationResult = input.required<ValidationResult>();
  validatorService = inject(ValidatorService);

  get icon(): string {
    switch (this.severity()) {
      case 'error':
      case 'warning':
        return PrimeIcons.EXCLAMATION_TRIANGLE;
      case 'notice':
      case 'info':
      case 'debug':
        return PrimeIcons.INFO_CIRCLE;
      default:
        return PrimeIcons.EXCLAMATION_TRIANGLE;
    }
  }
}
