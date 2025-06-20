import {
  Component,
  ElementRef,
  HostBinding,
  OnChanges,
  SimpleChanges,
  input,
  model,
  signal,
  output,
  viewChild,
  effect,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OverlayPanel, OverlayPanelModule } from 'primeng/overlaypanel';
import { BackendService } from 'src/app/generated/backend.service';
import { MessageModelInterface } from 'src/app/generated/message-model/message-model.interface';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import {
  createElementTreeFromJson,
  Element,
  updateElementTreeFromJson,
} from '../element.class';
import {
  SelectElementEvent,
  AddSubElementEvent,
  ElementLeafComponent,
  LeafDropEvent,
} from '../element-leaf/element-leaf.component';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { ElementTreeOptions } from './element-tree-options.class';
import { HDragBtnComponent } from '../../general/h-drag-btn/h-drag-btn.component';
import { SharedModule } from 'primeng/api';
import { SearchInputComponent } from '../../general/search-input/search-input.component';
import { ButtonModule } from 'primeng/button';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { DraggablePaneDirective } from '../../canvas/pane-draggable-handle/draggablePane.directive';
import { PaneDraggableHandleComponent } from '../../canvas/pane-draggable-handle/pane-draggable-handle.component';
import { FitWizardElement } from 'src/app/ui/message-model/wizard.model';
import { sortSemanticVersions } from 'src/app/util/sort';
import {
  CustomProjectInterface,
  ProjectService,
} from 'src/app/ui/project/project.service';
import { effectWithWrite } from 'src/app/util/signals';

/**
 * Collapsable tree of elements, with filters like search, mandatory etc.
 */
@Component({
  selector: 'app-element-tree',
  templateUrl: './element-tree.component.html',
  styleUrls: ['./element-tree.component.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    SearchInputComponent,
    OverlayPanelModule,
    SharedModule,
    FormsModule,
    RouterLink,
    ElementLeafComponent,
    HDragBtnComponent,
    PaneDraggableHandleComponent,
  ],
  hostDirectives: [
    {
      directive: DraggablePaneDirective,
      inputs: ['paneIndex'],
      outputs: ['dragPaneOver', 'dropPane', 'dragPaneEnd'],
    },
  ],
})
export class ElementTreeComponent implements OnChanges {
  mode = input.required<'primary-tree' | 'secondary-tree'>();
  messageId = input.required<string>();
  messageModel = input<MessageModelInterface>(); // Only for primary
  selectedElementIds = input.required<string[]>();
  /** Is this tree currently used in a message editor, like in the wizard */
  isEditor = input.required<boolean>();

  dropdown = viewChild<OverlayPanel>('dropdown');

  rootLoaded = output<void>();
  selectElement = output<SelectElementEvent>();
  addSubElementEmitter = output<AddSubElementEvent>();
  leafDrop = output<LeafDropEvent>();
  changeVersion = output<string>(); // Only for primary
  closeClicked = output(); // Only for secondary

  loading = false;
  root = signal<Element | undefined>(undefined);
  project = signal<CustomProjectInterface | undefined>(undefined);

  @HostBinding('style.width.px') width = 300;

  options = new ElementTreeOptions();
  owlThingClassDTO?: FitWizardElement;

  constructor(
    private hostElem: ElementRef<HTMLElement>,
    private backend: BackendService,
    private backendExtra: BackendExtraService,
    private router: Router,
    public auth: AuthService,
    public activatedRoute: ActivatedRoute,
    private projectService: ProjectService,
  ) {
    /* Keep options.isEditor in sync */
    effectWithWrite(() => {
      this.options.isEditor.set(this.isEditor());
    });

    /* Load elements */
    effect(() => {
      this.loading = true;

      this.backendExtra
        .getTreeviewTree(this.messageId())
        .subscribe((treeviewTree) => {
          this.loading = false;

          this.root.set(
            createElementTreeFromJson(
              treeviewTree,
              undefined,
              this.auth,
              this.backendExtra,
            ),
          );

          this.rootLoaded.emit();
        });
    });

    /* Load owlThingClassDTO */
    effect(() => {
      if (
        this.messageId() &&
        this.owlThingClassDTO === undefined &&
        this.isEditor() &&
        this.isPrimary
      ) {
        this.backendExtra
          .fitWizardGetGenericProperties(this.messageId())
          .subscribe((data) => (this.owlThingClassDTO = data));
      }
    });

    /* Load project (for labels filter) */
    effectWithWrite(() => {
      // Labels are only shown on primary editor for now, so only need to load this then
      if (!this.isPrimary || !this.isEditor()) return;

      const projectId = this.root()?.data.msgInfo?.project;
      if (projectId) {
        this.projectService
          .getProjectMetadata(projectId)
          .subscribe((project) => {
            this.project.set(project);
          });
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.options.selectedElementIds = this.selectedElementIds();

    // Scroll related element into view, if there is only 1 selected
    if (
      changes['selectedElementIds'] &&
      this.selectedElementIds.length == 1 &&
      this.hostElem.nativeElement
    ) {
      this.scrollIntoView('.element-leaf.related');
    }
  }

  scrollIntoView(selector: string) {
    requestAnimationFrame(() => {
      this.hostElem.nativeElement
        .querySelector(selector)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  expandAll() {
    this.root()?.setCollapsedRecursive(false);
  }

  collapseAll() {
    const root = this.root();
    if (!root) return;
    root.setCollapsedRecursive(true);
    root.collapsed = false; // never collapse root
  }

  get versionsWithTree(): MessageModelInterface['Versions'] {
    return (
      this.messageModel()
        ?.Versions.filter(
          (v) =>
            !!v.Message_32_model &&
            (v.Published ||
              v.Version._label_ === this.root()!.data.msgInfo?.versionId ||
              this.auth.isAccessible('Edit_32_element')),
        )
        .sort((a, b) =>
          sortSemanticVersions(b.Version._label_, a.Version._label_),
        ) ?? []
    );
  }

  /**
   * Change messageModel version.
   * Only for primary tree.
   */
  onChangeVersion(e: Event) {
    const messageId = (e.currentTarget as HTMLSelectElement)?.value;

    this.changeVersion.emit(messageId);
  }

  getRoot() {
    return this.root();
  }

  /**
   * On enter, scroll first match into view and select it.
   */
  searchKeyUp(e: KeyboardEvent) {
    if (e.key == 'Enter') {
      this.scrollIntoView('.element-leaf.is-search-match');

      const root = this.root();
      if (!root) return;

      for (const child of root.walk()) {
        if (child.matches(this.options.searchQuery)) {
          this.selectElement.emit({ element: child, ctrlKey: false });
          break;
        }
      }
    }
  }

  refresh(): Promise<void> {
    return new Promise((resolve) => {
      const root = this.root();
      if (!this.messageId() || !root) {
        resolve();
        return;
      }

      this.loading = true;

      this.backendExtra.getTreeviewTree(this.messageId()).subscribe((json) => {
        this.loading = false;

        this.root.set(
          updateElementTreeFromJson(root, json, this.auth, this.backendExtra),
        );

        this.rootLoaded.emit();

        resolve();
      });
    });
  }

  onDragChange(deltaX: number) {
    this.width += deltaX;
    this.width = Math.max(150, this.width);
  }

  get isPrimary() {
    return this.mode() == 'primary-tree';
  }
}
