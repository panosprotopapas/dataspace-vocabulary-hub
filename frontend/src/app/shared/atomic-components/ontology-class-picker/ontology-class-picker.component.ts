import { Component, OnInit, viewChild } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgTemplateOutlet } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import {
  AutoComplete,
  AutoCompleteCompleteEvent,
  AutoCompleteModule,
} from 'primeng/autocomplete';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';

/**
 * Allow to pick a class from imported ontologies.
 *
 * `resource` must be an object with `uri` and `ontologies` fields.
 */
@Component({
  selector: 'app-ontology-class-picker',
  templateUrl: './ontology-class-picker.component.html',
  styleUrls: ['./ontology-class-picker.component.css'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    ReactiveFormsModule,
    FormsModule,
    AutoCompleteModule,
  ],
})
export class OntologyClassPickerComponent<I extends ObjectBase | ObjectBase[]>
  extends BaseAtomicComponent<string, I>
  implements OnInit
{
  autoComplete = viewChild<AutoComplete>('autoComplete');

  classes: string[] = [];
  suggestions: string[] | [];
  loaded = false;

  constructor(
    private http: HttpClient,
    private backendExtra: BackendExtraService,
  ) {
    super();
  }

  loadClasses() {
    if (this.loaded) return;
    this.loaded = true;

    const ontologyVersionIds: string[] = this.resource.ontologies.map(
      (o: any): string => o._id_,
    );

    Promise.all(
      ontologyVersionIds.map((ontologyVersionId) => {
        return firstValueFrom(
          this.backendExtra.getClassesFromOntology(ontologyVersionId),
        );
      }),
    ).then((suggestions) => {
      this.classes = suggestions
        .map((s) => s.owlClasses.map((o) => o.uri))
        .flat();

      window.requestAnimationFrame(() => {
        this.search({ query: '' });
        this.autoComplete()?.show();
      });
    });
  }

  search(event: { query: string }) {
    if (event.query.length === 0) {
      this.suggestions = this.classes.slice();
      return;
    }

    this.suggestions = this.classes.filter((c) =>
      c.toLowerCase().includes(event.query.toLowerCase()),
    );
  }

  onBlur() {
    // Wait a bit before update, because the user might have selected an item
    // in the dropdown list
    setTimeout(() => {
      this.updateValue();
    }, 100);
  }
}
