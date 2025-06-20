import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { PropertyWrap } from 'src/app/ui/message-model/wizard.model';
import { isEllipsisActive } from 'src/app/util/dom';
import { Element } from '../element.class';
import { ElementTreeOptions } from '../element-tree/element-tree-options.class';
import {
  CustomProjectInterface,
  ProjectService,
} from 'src/app/ui/project/project.service';
import { map } from 'rxjs';
import { getTextColor } from 'src/app/util/dynamic-text-color';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { TooltipModule } from 'primeng/tooltip';
import { NgClass, AsyncPipe, NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule } from 'primeng/dragdrop';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ClassTreeItemComponent } from '../../ontology/class-tree-item/class-tree-item.component';
import { SelectPropertyEvent } from '../../ontology/SelectPropertyEvent.type';
import { ElementTreeComponent } from '../element-tree/element-tree.component';
import { LabelPillComponent } from '../../label/label-pill/label-pill.component';

/**
 * View for a single element in element-tree, and its children (recursive)
 */
@Component({
  selector: 'app-element-leaf',
  templateUrl: './element-leaf.component.html',
  styleUrls: ['./element-leaf.component.scss'],
  standalone: true,
  imports: [
    NgClass,
    NgTemplateOutlet,
    TooltipModule,
    AsyncPipe,
    FormsModule,
    DragDropModule,
    ClassTreeItemComponent,
    LabelPillComponent,
  ],
})
export class ElementLeafComponent implements OnInit {
  @Input() element: Element;
  @Input() options: ElementTreeOptions;
  @Input() mode: 'primary-tree' | 'secondary-tree';
  @Input({ required: true }) treeComponent: ElementTreeComponent;
  @ViewChild('label') label: ElementRef<HTMLDivElement>;
  @Output() selectElement = new EventEmitter<SelectElementEvent>();
  @Output() addSubElementEmitter = new EventEmitter<AddSubElementEvent>();
  @Output() leafDrop = new EventEmitter<LeafDropEvent>();

  tooltipDisabled = true;
  labelObjects: CustomProjectInterface['labels'];
  freeChildName = '';

  constructor(
    private projectService: ProjectService,
    private messageService: MessageService,
    public auth: AuthService,
    private confirmationService: ConfirmationService,
  ) {}

  ngOnInit(): void {}

  get collapsed() {
    return this.element.collapsed;
  }

  toggle(event: MouseEvent) {
    if (event.ctrlKey) {
      // Control-click: expand/collapse all children recursively
      this.element.setCollapsedRecursive(!this.element.collapsed);
    } else {
      this.element.collapsed = !this.element.collapsed;
    }
  }

  onSelect(event: MouseEvent) {
    // Auto expand on select
    this.element.collapsed = false;

    this.selectElement.emit({
      element: this.element,
      ctrlKey: event.ctrlKey,
    });
  }

  get isSelected(): boolean {
    return this.options.selectedElementIds.includes(this.element.id);
  }

  getLabel() {
    return this.options.showName
      ? this.element.data.name
      : this.element.data.label;
  }

  mouseEnterLabel() {
    this.tooltipDisabled = !isEllipsisActive(this.label.nativeElement);
  }

  onSelectPropertyEvent(event: SelectPropertyEvent) {
    this.addSubElementEmitter.emit({
      type: 'multi',
      parentElement: this.element,
      properties: event.map((selectedProperty) => {
        return {
          property: selectedProperty.property,
          targetUri: selectedProperty.targetUri,
        };
      }),
    });
  }

  addNextLevelDescendants() {
    this.confirmationService.confirm({
      header: $localize`Confirmation`,
      message: $localize`Add next level descendants?`,
      icon: 'pi pi-question-circle',
      accept: () => {
        this.addSubElementEmitter.emit({
          type: 'next level descendants',
          parentElement: this.element,
        });
      },
    });
  }

  getLabelObjects() {
    const projectId = this.element.root.data.msgInfo!.project;
    const labelObjectIds = this.element.data.labels[0]?.split(',') ?? [];

    return this.projectService
      .getProjectMetadata(projectId)
      .pipe(
        map((project) =>
          project.labels.filter((labelObject) =>
            labelObjectIds.includes(labelObject.id),
          ),
        ),
      );
  }

  onFreeChildKeyDown(e: KeyboardEvent, parentElement: Element) {
    if (e.key == 'Enter') {
      this.addSubElementEmitter.emit({
        type: 'free',
        name: this.freeChildName,
        parentElement,
      });

      this.freeChildName = '';
    }
  }

  get isPrimary() {
    return this.mode == 'primary-tree';
  }

  getTextColor = getTextColor;

  /* ========== Drag & Drop to create mapping ========== */

  drag(e: DragEvent) {
    e.dataTransfer?.setData('sourceElementLabel', this.element.data.label);
    e.dataTransfer?.setData('sourceElementId', this.element.id);

    if (!window.sessionStorage['dndExplanationDone']) {
      this.messageService.add({
        severity: 'info',
        detail: 'Drop the element on a different tree to create a mapping',
        closable: false,
        life: 3 * 1000,
      });
    }
  }

  drop(e: DragEvent) {
    window.sessionStorage['dndExplanationDone'] = false;

    const sourceElementId = e.dataTransfer?.getData('sourceElementId');
    if (!sourceElementId) return;

    this.leafDrop.emit({
      type: 'drag and drop',
      sourceElementId,
      targetElementId: this.element.id,
    });
  }
}

export interface SelectElementEvent {
  element: Element;
  ctrlKey: boolean;
}

export type AddSubElementEvent =
  | {
      type: 'multi';
      parentElement: Element;
      properties: Array<{
        property: PropertyWrap;
        targetUri: string;
      }>;
    }
  | {
      type: 'next level descendants';
      parentElement: Element;
    }
  | {
      type: 'free';
      name: string;
      parentElement: Element;
    };

export type LeafDropEvent = {
  type: 'drag and drop';
  sourceElementId: string;
  targetElementId: string;
};
