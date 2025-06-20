import { Component, input } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';

import { SkeletonModule } from 'primeng/skeleton';

import { ValidatorService } from './validator.service';
import { ValidatorSelectorComponent } from './validator-selector/validator-selector.component';
import { ValidatorRequestComponent } from './validator-request/validator-request.component';
import { ValidatorResultComponent } from './validator-result/validator-result.component';
import { ValidationResult, type ValidatorSelection } from './validator.model';
import { SyntaxInfoComponent } from './syntax-info/syntax-info.component';

@Component({
  selector: 'app-validator',
  templateUrl: './validator.component.html',
  styleUrls: ['./validator.component.scss'],
  standalone: true,
  imports: [
    ValidatorSelectorComponent,
    ValidatorRequestComponent,
    ValidatorResultComponent,
    SyntaxInfoComponent,
    SkeletonModule,
    JsonPipe,
  ],
})
export class ValidatorComponent {
  syntaxId = input<string>(); // from RouterInput param
  validatorSelection: ValidatorSelection = {};
  lastValidationResult?: ValidationResult;

  constructor(
    private router: Router,
    public validatorService: ValidatorService,
  ) {}

  onSyntaxSelected(validatorSelection: ValidatorSelection) {
    this.validatorSelection = validatorSelection;

    if (!validatorSelection.syntax) {
      this.router.navigate(['/validator'], {
        queryParamsHandling: 'merge',
      });
    } else {
      this.router.navigate(['/validator', validatorSelection.syntax?._id_], {
        queryParamsHandling: 'merge',
      });
    }
  }

  onValidationResult(result: ValidationResult) {
    this.lastValidationResult = result;
  }
}
