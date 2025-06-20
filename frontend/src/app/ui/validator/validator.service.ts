import { Injectable, signal, Signal } from '@angular/core';

import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import {
  type Example,
  type SyntaxBinding,
  type ValidationRequest,
  type ValidatorSelection,
} from './validator.model';
import { type EvalidatormessagesInterface } from 'src/app/generated/evalidatormessages/evalidatormessages.interface';

@Injectable({ providedIn: 'root' })
export class ValidatorService {
  projects = signal<EvalidatormessagesInterface>([]);
  maxUploadSize = signal<string | undefined>(undefined);
  loadError = signal<boolean>(false);

  constructor(private backendExtra: BackendExtraService) {
    this.backendExtra.getEvalidatorInfo().subscribe({
      next: (data) => {
        this.projects.set(data.projects);
        this.maxUploadSize.set(data.maxUploadSize);
      },
      error: (error) => {
        console.error('evalidator info load error', error);
        this.loadError.set(true);
      },
    });
  }

  public findSyntaxWithId(syntaxId: string): ValidatorSelection | null {
    for (const project of this.projects()) {
      for (const spec of project.specifications) {
        for (const version of spec.versions) {
          for (const syntax of version.syntaxBindings) {
            if (syntax._id_ === syntaxId && syntax.enabled === true) {
              return {
                project: project,
                spec: spec,
                version: version,
                syntax: syntax,
              };
            }
          }
        }
      }
    }

    console.warn(
      `Cannot find syntax with id '${syntaxId}' or syntax is not enabled`,
    );
    return null;
  }

  validate(validationRequest: ValidationRequest) {
    return this.backendExtra.postEvalidatorValidate(
      validationRequest.syntax,
      validationRequest.messageTovalidate,
    );
  }

  getExampleData(syntax: SyntaxBinding, exampleObject: Example) {
    return this.backendExtra.getEvalidatorExample(
      syntax._id_,
      exampleObject._id_,
    );
  }

  getXmlLines(
    validationRequest: ValidationRequest,
    lineNumber: number,
    before: number = 3,
    after: number = before,
  ) {
    const i = lineNumber - 1;
    return validationRequest.messageTovalidate
      .split('\n')
      .map((line, i) => ({ number: i + 1, line }))
      .slice(i - before, i + after + 1);
  }
}
