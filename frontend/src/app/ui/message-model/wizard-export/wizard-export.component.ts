import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpBackendErrorResponseText } from 'src/app/shared/interfacing/backend-error';
import { CodeExampleComponent } from '../../general/code-example/code-example.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { WizardBarComponent } from '../wizard-bar/wizard-bar.component';

/**
 * Step 3 in the message model wizard, export message model in various formats.
 */
@Component({
  selector: 'app-wizard-export',
  templateUrl: './wizard-export.component.html',
  styleUrls: ['./wizard-export.component.scss'],
  standalone: true,
  imports: [
    WizardBarComponent,
    ReactiveFormsModule,
    FormsModule,
    CodeExampleComponent,
  ],
})
export class WizardExportComponent implements OnInit {
  messageId?: string;

  syntaxes = syntaxes;
  syntax: Syntax = syntaxes[0];

  choice?: Choice;
  rmlStyle?: 'rml' | 'yarrrml' = 'rml';

  codes: (string | undefined)[] = [];
  yarrrml?: string;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    /* Subscribe to changes in route (url) */

    this.route.params.subscribe((params) => {
      this.messageId = params['messageId'];
      this.onSelectSyntax();
    });
  }

  onSelectSyntax() {
    this.choice = this.syntax.option?.choices[0];

    this.codes = [];
    this.loadCodes();
  }

  onSelectChoice() {
    this.loadCodes({ onlyWithChoice: true });
  }

  loadCodes(opts?: { onlyWithChoice: boolean }) {
    this.syntax.codes?.forEach((code, i) => {
      if (!this.messageId) return;

      if (opts?.onlyWithChoice && !code.includeChoice) return;

      this.codes[i] = undefined;
      if (code.isRml) this.yarrrml = undefined;

      this.http
        .get(code.url.replace('{messageId}', this.messageId), {
          params:
            code.includeChoice && this.choice
              ? { [this.choice.parameter]: this.choice.value }
              : {},
          responseType: 'text',
        })
        .subscribe({
          next: async (c) => {
            this.codes[i] = c;
            if (code.isRml) {
              // Use dynamic import() to reduce main bundle size
              import('./yarrrmlConvert').then(async ({ rmlToYarrrml }) => {
                try {
                  this.yarrrml = await rmlToYarrrml(c);
                } catch (e) {
                  this.yarrrml = '' + e;
                }
              });
            }
          },
          error: (err: HttpBackendErrorResponseText) => {
            this.codes[i] = `${JSON.parse(err.error).msg}`;
          },
        });
    });
  }
}

const syntaxes: Syntax[] = [
  // XML
  {
    label: 'XML',
    option: {
      label: 'XSD style',
      choices: [
        { parameter: 'style', value: 'doll', label: 'Russian doll' },
        { parameter: 'style', value: 'blind', label: 'Venetian blind' },
      ],
    },
    codes: [
      {
        label: 'XML Schema (XSD)',
        url: 'fit/message/{messageId}/xml/schema',
        includeChoice: true,
      },
      {
        label: 'Example',
        url: 'fit/message/{messageId}/xml/example',
      },
      {
        isRml: true,
        label: 'RML',
        url: 'fit/message/{messageId}/rml?format=ttl&queryLanguage=xml',
      },
    ],
  },
  // JSON
  {
    label: 'JSON',
    option: {
      label: 'Schema format',
      choices: [
        { parameter: 'format', value: 'json', label: 'JSON' },
        { parameter: 'format', value: 'yaml', label: 'YAML' },
      ],
    },
    codes: [
      {
        label: 'JSON Schema',
        url: 'fit/message/{messageId}/json/schema',
        includeChoice: true,
      },
      {
        label: 'Example',
        url: 'fit/message/{messageId}/json/example',
      },
      {
        isRml: true,
        label: 'RML',
        url: 'fit/message/{messageId}/rml?format=ttl&queryLanguage=json',
      },
    ],
  },
  // RDF
  {
    label: 'RDF',
    codes: [
      {
        label: 'SHACL specification',
        url: 'fit/message/{messageId}/rdf/shacl?format=ttl',
      },
      {
        label: 'Example',
        url: 'fit/message/{messageId}/rdf/example?format=ttl',
      },
    ],
  },
  // OpenApi
  {
    label: 'OAS',
    option: {
      label: 'Format',
      choices: [
        { parameter: 'format', value: 'yaml', label: 'YAML' },
        { parameter: 'format', value: 'json', label: 'JSON' },
      ],
    },
    codes: [
      {
        label: 'OpenAPI Specification (OAS)',
        url: 'fit/message/{messageId}/openapi',
        includeChoice: true,
      },
      {
        label: 'Example',
        url: 'fit/message/{messageId}/json/example',
      },
    ],
  },
  // Graph pattern
  {
    label: 'Graph pattern',
    codes: [
      {
        label: 'Graph Pattern (SPARQL) (experimental)',
        url: 'fit/message/{messageId}/graph-pattern',
      },
    ],
  },
];

interface Syntax {
  label: string;
  option?: Option;
  codes: Code[];
}
interface Option {
  label: string;
  choices: Choice[];
}
interface Choice {
  parameter: string;
  value: string;
  label: string;
}
interface Code {
  label: string;
  url: string;
  includeChoice?: true;
  isRml?: true;
}
