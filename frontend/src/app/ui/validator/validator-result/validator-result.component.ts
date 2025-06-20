import { Component, input } from '@angular/core';

import { CodeExampleComponent } from '../../general/code-example/code-example.component';
import { ValidationResult } from '../validator.model';
import { SchemaIssueComponent } from './schema-issue/schema-issue.component';
import { RuleIssueComponent } from './rule-issue/rule-issue.component';

@Component({
  selector: 'app-validator-result',
  standalone: true,
  templateUrl: './validator-result.component.html',
  styleUrls: ['./validator-result.component.scss', './alert.scss'],
  imports: [CodeExampleComponent, SchemaIssueComponent, RuleIssueComponent],
})
export class ValidatorResultComponent {
  validationResult = input.required<ValidationResult>();
}
