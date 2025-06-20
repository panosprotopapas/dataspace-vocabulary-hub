import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FileSelectEvent,
  FileUpload,
  FileUploadModule,
} from 'primeng/fileupload';
import { firstValueFrom } from 'rxjs';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { BackendService } from 'src/app/generated/backend.service';
import { ObjectBase } from 'src/app/shared/objectBase.interface';
import { toPascalCase } from 'src/app/util/string';
import { v4 as uuidv4 } from 'uuid';
import { ButtonModule } from 'primeng/button';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { MultiSelectModule } from 'primeng/multiselect';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { WizardBarComponent } from '../wizard-bar/wizard-bar.component';
import {
  AutoCompleteCompleteEvent,
  AutoCompleteModule,
} from 'primeng/autocomplete';
import { SpecversiondefaultView } from 'src/app/generated/project.views';
import {
  Element as GuessedElement,
  guessJsonStructure,
} from './guess-json-structure';
import { UpperCasePipe } from '@angular/common';
import Papa from 'papaparse';
import { xmlStringToJson } from './xml-to-json';

type Option = {
  name: string;
  code: string;
};
type MessageBasis = 'ontology' | 'sample' | 'jsonSchema' | null;

/**
 * Step 1 in the message model wizard, select ontologies to use as base for message model
 */
@Component({
  selector: 'app-wizard-create',
  templateUrl: './wizard-create.component.html',
  styleUrls: ['./wizard-create.component.scss'],
  standalone: true,
  imports: [
    WizardBarComponent,
    ReactiveFormsModule,
    InputTextModule,
    DropdownModule,
    RadioButtonModule,
    MultiSelectModule,
    InputTextareaModule,
    FileUploadModule,
    ButtonModule,
    AutoCompleteModule,
    UpperCasePipe,
  ],
})
export class WizardCreateComponent implements OnInit {
  @ViewChild('sampleFileUpload') sampleFileUpload: FileUpload;

  messageId?: string;
  creating = false;
  prevMessageBasis: MessageBasis = null;
  prevselectedOntologies: string[] = [];
  /** Ontology root class suggestions parsed from ontology RDF */
  ontologyClasses: string[] = [];
  ontologyRootSuggestions: string[] | [];
  prevSampleContent = '';
  sampleError = '';
  guessedSampleStructure?: GuessedElement;

  public formGroup: FormGroup = new FormGroup({
    specName: new FormControl<string>('', Validators.required),
    projectId: new FormControl<string>('', Validators.required),
    versionId: new FormControl<string>('0.1', Validators.required),
    status: new FormControl<string>('WIP'),
    messageName: new FormControl<string>('', [
      Validators.required,
      Validators.pattern('[a-zA-Z_]([a-zA-Z0-9_\\-.])*'),
    ]),
    messageBasis: new FormControl<MessageBasis>(null, Validators.required),

    namespaceUri: new FormControl<string>(''), // this one is required, but we have set a default value
  });

  // Ontology-only fields
  public ontologyGroup: FormGroup = new FormGroup({
    rootClass: new FormControl<string>('', Validators.required),
    selectedOntologies: new FormControl<Option[]>([]),
  });

  // JsonSchema-only fields
  public jsonSchemaGroup: FormGroup = new FormGroup({
    selectedJsonSchemas: new FormControl<Option[]>([]),
    jsonPointer: new FormControl<string>('#'),
  });

  // Sample-only fields
  public sampleGroup: FormGroup = new FormGroup({
    sampleType: new FormControl<(typeof this.sampleTypes)[number]>(
      null,
      Validators.required,
    ),
    content: new FormControl<string>('', Validators.required),
  });

  defaultNamespaceUri: string = 'https://example.com#';
  projects: ObjectBase[];
  statusses: { label: string; value: string | null }[] = [
    { label: '', value: null },
    { label: 'WIP', value: 'WIP' },
    { label: 'Draft', value: 'Draft' },
    { label: 'Published', value: 'Published' },
  ];
  sampleTypes = [null, 'csv', 'json', 'xml'];
  ontologies: Option[] = [];
  jsonSchemas: Option[] = [];

  private newMessageModelId = `MessageModel_${uuidv4()}`;
  private newMessageModelVersionId = `MessageModelVersion_${uuidv4()}`;
  private newMessageId = `Message_${uuidv4()}`;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private backend: BackendService,
    private backendExtra: BackendExtraService,
    private http: HttpClient,
  ) {
    this.formGroup.get('specName')?.valueChanges.subscribe((x) => {
      if (this.formGroup.get('messageName')?.pristine) {
        this.formGroup.patchValue({ messageName: toPascalCase(x) });
      }
    });

    this.formGroup.valueChanges.subscribe(async (values) => {
      /* Swap subgroup based on messageBasis */
      if (values.messageBasis != this.prevMessageBasis) {
        this.prevMessageBasis = values.messageBasis;

        this.formGroup.removeControl('sample');
        this.formGroup.removeControl('ontology');
        this.formGroup.removeControl('jsonSchema');

        if (values.messageBasis == 'ontology') {
          this.formGroup.addControl('ontology', this.ontologyGroup);
        } else if (values.messageBasis == 'jsonSchema') {
          this.formGroup.addControl('jsonSchema', this.jsonSchemaGroup);
        } else if (values.messageBasis == 'sample') {
          this.formGroup.addControl('sample', this.sampleGroup);
        }
      }

      /* Ontology: load root class suggestions */
      const newSelectedOntologies: string[] =
        values.ontology?.selectedOntologies.map((o: Option) => o.code) ?? [];
      if (
        JSON.stringify(newSelectedOntologies) !=
        JSON.stringify(this.prevselectedOntologies)
      ) {
        this.prevselectedOntologies = newSelectedOntologies;

        Promise.all(
          newSelectedOntologies.map((ontologyVersionId) => {
            return firstValueFrom(
              this.http.get<{ owlClasses: { uri: string }[] }>(
                `fit/wizard/ontology/${ontologyVersionId}/classes`,
              ),
            );
          }),
        ).then((suggestions) => {
          this.ontologyClasses = suggestions
            .map((s) => s.owlClasses.map((o) => o.uri))
            .flat();
        });
      }

      if (values.sample?.content != this.prevSampleContent) {
        const content = values.sample?.content!;
        this.prevSampleContent = content;

        /* Json sample: check if valid, guess element structure */
        if (values.sample?.sampleType == 'json') {
          try {
            let json = JSON.parse(content);

            this.guessedSampleStructure = guessJsonStructure(json);

            this.sampleError = '';
          } catch (err) {
            if (err instanceof SyntaxError) {
              this.sampleError = `Invalid JSON: ` + err;
            } else {
              this.sampleError = `Could not analyze JSON: ${err}. Try starting from a blank message and entering the structure manually.`;
            }
          }
        }

        /* Csv sample: check if valid, guess element structure */
        if (values.sample?.sampleType == 'csv') {
          try {
            let csv = Papa.parse(content, { header: true });

            this.guessedSampleStructure = guessJsonStructure(csv.data);

            this.sampleError = '';
          } catch (err) {
            if (err instanceof SyntaxError) {
              this.sampleError = `Invalid CSV: ` + err;
            } else {
              this.sampleError = `Could not analyze CSV: ${err}. Try starting from a blank message and entering the structure manually.`;
            }
          }
        }

        /* Xml sample: check if valid, guess element structure */
        if (values.sample?.sampleType == 'xml') {
          try {
            // Convert xml to json-like structure, then use JSON codepath
            let xml = xmlStringToJson(content);

            this.guessedSampleStructure = guessJsonStructure(xml);

            this.sampleError = '';
          } catch (err) {
            if (err instanceof SyntaxError) {
              this.sampleError = `Invalid XML: ` + err;
            } else {
              this.sampleError = `Could not analyze XML: ${err}. Try starting from a blank message and entering the structure manually.`;
            }
          }
        }
      }
    });

    this.formGroup.patchValue({
      projectId: route.snapshot.queryParamMap.get('projectId'),
    });
  }

  async ngOnInit() {
    this.route.params.subscribe((params) => {
      this.messageId = params['messageId'];
    });

    this.ontologies = await firstValueFrom(
      this.backend.getOntologyVersionResources<SpecversiondefaultView>(),
    ).then((versions) =>
      versions.map((v) => ({
        name: v._label_,
        code: v._id_,
      })),
    );

    this.jsonSchemas = await firstValueFrom(
      this.backend.getJsonSchemaSpecVersionResources<SpecversiondefaultView>(),
    ).then((versions) =>
      versions.map((v) => ({
        name: v._label_,
        code: v._id_,
      })),
    );

    this.projects = (await firstValueFrom(this.backend.getProjects()))
      // Workaround for a bug in primeng 16. For some reason it chokes on big
      // objects, leading to blank lines in the dropdown.
      // Maybe this is fixed once we go to primeng 17?
      .map((p) => ({
        _label_: p._label_,
        _id_: p._id_,
        _path_: p._path_,
        _ifcs_: p._ifcs_,
      }))
      .sort((a, b) => a._label_.localeCompare(b._label_));
  }

  async selectSampleFile(event: FileSelectEvent) {
    const file = event.currentFiles[0];
    if (!file) return;

    this.formGroup.patchValue({ sample: { content: await file.text() } });

    this.sampleFileUpload.clear();
  }

  ontologySearchRootClass(event: AutoCompleteCompleteEvent) {
    this.ontologyRootSuggestions = this.ontologyClasses.filter((c) =>
      c.toLowerCase().includes(event.query.toLowerCase()),
    );
  }

  async createSpec() {
    this.creating = true;

    try {
      // Create MessageModel and MessageModelVersion
      await firstValueFrom(
        this.http.patch(
          `resource/MessageModel/${this.newMessageModelId}/Edit_32_message_32_model`,
          [
            {
              op: 'replace',
              path: '/Specification',
              value: this.formGroup.value.specName,
            },
            {
              op: 'replace',
              path: '/Title',
              value: this.formGroup.value.specName,
            },
            {
              op: 'replace',
              path: '/Project',
              value: this.formGroup.value.projectId,
            },
            {
              op: 'create',
              path: '/Versions',
              value: this.newMessageModelVersionId,
            },
          ],
        ),
      );

      // Create message
      await firstValueFrom(
        this.http.patch(
          `resource/MessageModelVersion/${this.newMessageModelVersionId}/Edit_32_message_32_model_32_version`,
          [
            {
              op: 'replace',
              path: '/Version_32_mngt/Version_32_id',
              value: this.formGroup.value.versionId,
            },
            {
              op: 'replace',
              path: '/Version_32_mngt/Status',
              value: this.formGroup.value.status,
            },
            {
              op: 'replace',
              path: '/Version_32_mngt/Published',
              value: true,
            },
            {
              op: 'create',
              path: '/Message_32_model/Message_32_definition',
              value: this.newMessageId,
            },
            {
              op: 'replace',
              path: `/Message_32_model/Message_32_definition/${this.newMessageId}/Message_32_name`,
              value: this.formGroup.value.messageName,
            },
            {
              op: 'replace',
              path: `/Message_32_model/Message_32_definition/${this.newMessageId}/Namespace_32_URI`,
              value:
                this.formGroup.value.namespaceUri ?? this.defaultNamespaceUri,
            },
          ],
        ),
      );

      if (this.formGroup.value.messageBasis == 'ontology') {
        // Add ontologies
        await firstValueFrom(
          this.http.patch(
            `resource/MessageModelVersion/${this.newMessageModelVersionId}/Edit_32_message_32_model_32_version`,
            [
              ...this.formGroup.value.ontology.selectedOntologies.map(
                (ont: Option) => ({
                  op: 'add',
                  path: '/Message_32_model/Import_32_ontologies',
                  value: ont.code,
                }),
              ),
              {
                op: 'replace',
                path: `/Message_32_model/Message_32_definition/${this.newMessageId}/Based_32_on_32_class_32__40_full_32_URI_41_`,
                value: this.formGroup.value.ontology.rootClass,
              },
            ],
          ),
        );
      } else if (this.formGroup.value.messageBasis == 'jsonSchema') {
        await firstValueFrom(
          this.http.patch(
            `resource/MessageModelVersion/${this.newMessageModelVersionId}/Edit_32_message_32_model_32_version`,
            [
              ...this.formGroup.value.jsonSchema.selectedJsonSchemas.map(
                (ont: Option) => ({
                  op: 'add',
                  path: '/Message_32_model/Import_32_Json_32_schemas',
                  value: ont.code,
                }),
              ),
              {
                op: 'replace',
                path: `/Message_32_model/Message_32_definition/${this.newMessageId}/JSON_32_pointer_32_to_32_root_32__40_in_32_case_32_of_32_JSON_32_schema_41_`,
                value: this.formGroup.value.jsonSchema.jsonPointer,
              },
            ],
          ),
        );
      } else if (this.formGroup.value.messageBasis == 'sample') {
        /* Create from sample data */

        // Update some root element values
        await firstValueFrom(
          this.http.patch(
            `resource/Element/${this.newMessageId}/Edit_32_element`,
            [
              {
                op: 'replace',
                path: 'Element/Min_32_multiplicity',
                value: this.guessedSampleStructure?.min,
              },
              {
                op: 'replace',
                path: 'Element/Max_32_multiplicity',
                value: this.guessedSampleStructure?.max,
              },
            ],
          ),
        );

        // Add children
        await firstValueFrom(
          this.http.post(
            `/fit/wizard/element/${this.newMessageId}/subelements/from_sample`,
            {
              content: this.formGroup.value.sample.content,
              structure: this.guessedSampleStructure,
            },
          ),
        );
      }

      // Redirect
      this.router.navigate([
        '/message-model/wizard/step-2/',
        this.newMessageId,
      ]);
    } catch (err: any) {
      if (err?.error?.msg) {
        alert(err.error.msg);
      }
    } finally {
      this.creating = false;
    }
  }
}
