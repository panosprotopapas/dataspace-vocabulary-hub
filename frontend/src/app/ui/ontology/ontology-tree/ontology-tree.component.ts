import {
  Component,
  effect,
  EventEmitter,
  HostBinding,
  input,
  Output,
  signal,
} from '@angular/core';
import { ClassTreeItemComponent } from '../../ontology/class-tree-item/class-tree-item.component';
import { ElementTreeOptions } from '../../message-model/element-tree/element-tree-options.class';
import { SelectPropertyEvent } from '../../ontology/SelectPropertyEvent.type';
import { HDragBtnComponent } from '../../general/h-drag-btn/h-drag-btn.component';
import { ButtonModule } from 'primeng/button';
import { AsyncPipe } from '@angular/common';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { firstValueFrom } from 'rxjs';
import { DraggablePaneDirective } from '../../canvas/pane-draggable-handle/draggablePane.directive';
import { PaneDraggableHandleComponent } from '../../canvas/pane-draggable-handle/pane-draggable-handle.component';
import { BackendService } from 'src/app/generated/backend.service';
import { OntologyversionInterface } from 'src/app/generated/ontologyversion/ontologyversion.interface';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { HttpClient } from '@angular/common/http';
import { FitWizardElement } from 'src/app/ui/message-model/wizard.model';

/**
 * A canvas pane of a single ontology tree
 */
@Component({
  selector: 'app-ontology-tree',
  standalone: true,
  imports: [
    ClassTreeItemComponent,
    HDragBtnComponent,
    ButtonModule,
    PaneDraggableHandleComponent,
    AsyncPipe,
    AutoCompleteModule,
    FormsModule,
    DropdownModule,
  ],
  templateUrl: './ontology-tree.component.html',
  styleUrl: './ontology-tree.component.scss',
  hostDirectives: [
    {
      directive: DraggablePaneDirective,
      inputs: ['paneIndex'],
      outputs: ['dragPaneOver', 'dropPane', 'dragPaneEnd'],
    },
  ],
})
export class OntologyTreeComponent {
  ontologyVersionId = input.required<string>();

  @Output() closeClicked = new EventEmitter();
  @Output() ontologyLoaded = new EventEmitter<OntologyversionInterface>();

  @HostBinding('style.width.px') width = 300;

  ontologyVersion = signal<OntologyversionInterface | undefined>(undefined);
  owlClasses = signal<{ label: string; value: string }[]>([]);
  startClass = signal<{ label: string; value: string } | undefined>(undefined);
  classDTO = signal<FitWizardElement | undefined>(undefined);
  options = new ElementTreeOptions();

  constructor(
    private backendExtra: BackendExtraService,
    private backend: BackendService,
    private http: HttpClient,
  ) {
    /* Get ontologyVersion json */
    effect(() => {
      backend
        .getOntologyversion(this.ontologyVersionId(), {
          params: { metaData: true },
        })
        .subscribe((ontologyVersion) => {
          this.ontologyVersion.set(ontologyVersion);

          this.ontologyLoaded.emit(ontologyVersion);
        });
    });

    /* Get classes from ontology */
    effect(() => {
      this.backendExtra
        .getClassesFromOntology(this.ontologyVersionId())
        .subscribe(({ owlClasses }) => {
          this.owlClasses.set(
            owlClasses.map((o) => ({ label: o.uri, value: o.uri })),
          );
        });
    });

    /* Get classDTO */
    effect(() => {
      const startClass = this.startClass();
      if (startClass) {
        this.backendExtra
          .getOntologyClassDTO(this.ontologyVersionId(), startClass.value)
          .subscribe((classDTO) => {
            this.classDTO.set(classDTO);
          });
      }
    });
  }

  async selectProperty(e: SelectPropertyEvent) {
    // For potential performance issues, only expand the first item of selected properties
    const first = e[0];

    first.property.loading = true;
    first.property.classDTO = await firstValueFrom(
      this.backendExtra.getOntologyClassDTO(
        this.ontologyVersionId(),
        first.targetUri,
      ),
    );
    first.property.loading = false;
  }

  onDragChange(deltaX: number) {
    this.width += deltaX;
    this.width = Math.max(150, this.width);
  }
}
