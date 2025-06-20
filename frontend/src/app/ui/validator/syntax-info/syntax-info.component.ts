import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SyntaxBinding, Version } from '../validator.model';
import { FileObjectViewComponent } from '../../general/file-object-view/file-object-view.component';
import { serviceOrigin } from 'src/app/shared_sth/globals';

@Component({
  selector: 'app-syntax-info',
  standalone: true,
  imports: [FormsModule, FileObjectViewComponent],
  templateUrl: './syntax-info.component.html',
  styleUrl: './syntax-info.component.scss',
})
export class SyntaxInfoComponent {
  version = input.required<Version>();
  syntax = input.required<SyntaxBinding>();

  getValidationRulesUrl(syntax: SyntaxBinding) {
    return `${serviceOrigin}/api/v1/evalidator/syntax/${syntax._id_}/schematron/rules`;
  }

  getCodelistRulesUrl(syntax: SyntaxBinding) {
    return `${serviceOrigin}/api/v1/evalidator/syntax/${syntax._id_}/schematron/codelists`;
  }
}
