import {
  Component,
  computed,
  EventEmitter,
  HostBinding,
  input,
  Output,
} from '@angular/core';
import { ClassTreeItemComponent } from '../../ontology/class-tree-item/class-tree-item.component';
import { ElementTreeOptions } from '../../message-model/element-tree/element-tree-options.class';
import { SelectPropertyEvent } from '../../ontology/SelectPropertyEvent.type';
import { HDragBtnComponent } from '../../general/h-drag-btn/h-drag-btn.component';
import { ButtonModule } from 'primeng/button';
import { Element } from 'src/app/ui/message-model/element.class';
import { AsyncPipe } from '@angular/common';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { firstValueFrom } from 'rxjs';
import { deepCopy } from 'src/app/util/deep-copy';
import { DraggablePaneDirective } from '../../canvas/pane-draggable-handle/draggablePane.directive';
import { PaneDraggableHandleComponent } from '../../canvas/pane-draggable-handle/pane-draggable-handle.component';
import { removeNullish } from 'src/app/util/array';

/**
 * A treeview of all ontologies imported in a message model.
 */
@Component({
  selector: 'app-imported-ontologies-tree',
  standalone: true,
  imports: [
    ClassTreeItemComponent,
    HDragBtnComponent,
    ButtonModule,
    PaneDraggableHandleComponent,
    AsyncPipe,
  ],
  templateUrl: './imported-ontologies-tree.component.html',
  styleUrl: './imported-ontologies-tree.component.scss',
  hostDirectives: [
    {
      directive: DraggablePaneDirective,
      inputs: ['paneIndex'],
      outputs: ['dragPaneOver', 'dropPane', 'dragPaneEnd'],
    },
  ],
})
export class ImportedOntologiesTreeComponent {
  selectedElements = input<Element[]>([]);
  @Output() closeClicked = new EventEmitter();
  @HostBinding('style.width.px') width = 300;
  options = new ElementTreeOptions();

  classDTOs = computed(() => {
    // we do a deep copy to prevent classDTO in message tree also expending upon property select
    return this.selectedElements()
      .map((element) => element.getClassDto())
      .filter(removeNullish)
      .map(deepCopy);
  });

  constructor(private backendExtra: BackendExtraService) {}

  async selectProperty(e: SelectPropertyEvent) {
    if (this.selectedElements().length === 0) {
      return; // we don't have info about the primary tree to call the API with required element id
    }

    // For potential performance issues, only expand the first item of selected properties
    const first = e[0];

    first.property.loading = true;
    first.property.classDTO = await firstValueFrom(
      this.backendExtra.fitWizardGetClassDTO(
        this.selectedElements()[0].root.id,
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
