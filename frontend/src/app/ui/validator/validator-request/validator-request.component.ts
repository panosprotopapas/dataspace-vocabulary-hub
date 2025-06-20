import { Component, inject, input, output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  FileSelectEvent,
  FileUpload,
  FileUploadModule,
} from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';

import {
  type SyntaxBinding,
  type Example,
  ValidationResult,
} from '../validator.model';
import { ValidatorService } from '../validator.service';
import { AceEditorComponent } from '../../general/ace-editor/ace-editor.component';

@Component({
  selector: 'app-validator-request',
  standalone: true,
  templateUrl: './validator-request.component.html',
  styleUrl: './validator-request.component.scss',
  imports: [FormsModule, ButtonModule, FileUploadModule, AceEditorComponent],
})
export class ValidatorRequestComponent {
  selectedSyntax = input<SyntaxBinding | undefined>();
  validationResult = output<ValidationResult>();

  @ViewChild('myFileUpload') fileUpload: FileUpload;

  selectedExample?: Example = undefined;
  showEditor = true;
  nrOfLines = 0;
  messageToValidate = '';
  isValidating = false;

  validatorService = inject(ValidatorService);

  validate() {
    this.isValidating = true;
    const validationRequest = {
      syntax: this.selectedSyntax()!,
      messageTovalidate: this.messageToValidate,
    };

    this.validatorService.validate(validationRequest).subscribe({
      next: (data) => {
        this.validationResult.emit({
          ...data,
          validationRequest: validationRequest,
        });
        this.isValidating = false;
      },
      error: () => {
        this.isValidating = false;
      },
    });
  }

  isEmptyRequest() {
    return this.messageToValidate.trim() === '';
  }

  loadExample(exampleObject?: Example) {
    const selectedSyntax = this.selectedSyntax();

    if (!exampleObject || !selectedSyntax) {
      this.messageToValidate = '';
      return;
    }

    this.validatorService
      .getExampleData(selectedSyntax, exampleObject)
      .subscribe((exampleMessage) => {
        this.messageToValidate = exampleMessage;
      });
  }

  async onSelectFile(event: FileSelectEvent) {
    const file = event.currentFiles[0];
    if (!file) return;

    this.messageToValidate = await file.text();

    this.fileUpload.clear();
    this.selectedExample = undefined;
  }
}
