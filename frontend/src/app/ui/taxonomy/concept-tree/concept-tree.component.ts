import {
  Component,
  computed,
  ElementRef,
  EventEmitter,
  HostBinding,
  Input,
  OnChanges,
  OnInit,
  output,
  Output,
  signal,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { OverlayPanel } from 'primeng/overlaypanel';
import {
  Concept,
  createConceptTreeFromJson,
} from 'src/app/ui/taxonomy/concept.class';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { TaxonomytreeInterface } from 'src/app/ui/taxonomy/taxonomy.model';
import {
  SelectConceptEvent,
  ConceptLeafComponent,
} from '../concept-leaf/concept-leaf.component';
import { HDragBtnComponent } from '../../general/h-drag-btn/h-drag-btn.component';
import { SearchInputComponent } from '../../general/search-input/search-input.component';
import { PaneDraggableHandleComponent } from '../../canvas/pane-draggable-handle/pane-draggable-handle.component';
import { ButtonModule } from 'primeng/button';
import { DraggablePaneDirective } from '../../canvas/pane-draggable-handle/draggablePane.directive';
import { BackendService } from 'src/app/generated/backend.service';
import { TaxonomyInterface } from 'src/app/generated/taxonomy/taxonomy.interface';
import { sortSemanticVersions } from 'src/app/util/sort';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';

/**
 * Expandable searchable treeview of "Concepts", the items that a taxonomy is
 * made up of.
 */
@Component({
  selector: 'app-concept-tree',
  templateUrl: './concept-tree.component.html',
  styleUrls: ['./concept-tree.component.scss'],
  standalone: true,
  imports: [
    SearchInputComponent,
    ConceptLeafComponent,
    HDragBtnComponent,
    PaneDraggableHandleComponent,
    ButtonModule,
  ],
  hostDirectives: [
    {
      directive: DraggablePaneDirective,
      inputs: ['paneIndex'],
      outputs: ['dragPaneOver', 'dropPane', 'dragPaneEnd'],
    },
  ],
})
export class ConceptTreeComponent implements OnInit, OnChanges {
  @Input({ required: true }) mode: 'primary-tree' | 'secondary-tree';
  @Input({ required: true }) taxonomyVersionId: string;
  @Input({ required: true }) selectedConceptIds: string[];
  @ViewChild('dropdown') dropdown: OverlayPanel;
  @Output() selectConcept = new EventEmitter<SelectConceptEvent>();
  @Output() rootLoaded = new EventEmitter<TaxonomytreeInterface>();
  @Output() closeClicked = new EventEmitter(); // Only for secondary
  changeVersion = output<string>(); // Only for primary

  loading = false;
  taxonomyTree?: TaxonomytreeInterface;
  taxonomy = signal<TaxonomyInterface | undefined>(undefined);
  roots: Concept[] = [];
  allConcepts: Concept[] = [];

  options: ConceptTreeOptions = {
    searchQuery: '',
    selectedConceptIds: [],
  };

  @HostBinding('style.width.px')
  width = 300;

  constructor(
    private hostElem: ElementRef<HTMLElement>,
    private backend: BackendService,
    private backendExtra: BackendExtraService,
    private auth: AuthService,
  ) {}

  ngOnInit(): void {
    this.loading = true;

    this.backendExtra
      .getTaxonomytree(this.taxonomyVersionId)
      .subscribe((taxonomyTree) => {
        this.taxonomyTree = taxonomyTree;

        const { roots, concepts } = createConceptTreeFromJson(taxonomyTree);
        this.roots = roots;
        this.allConcepts = concepts;

        this.loading = false;

        this.rootLoaded.emit(this.taxonomyTree);

        this.backend
          .getTaxonomy(this.taxonomyTree.taxonomy.techId)
          .subscribe((t) => {
            this.taxonomy.set(t);
          });
      });
  }

  ngOnChanges(_changes: SimpleChanges): void {
    this.options.selectedConceptIds = this.selectedConceptIds;
  }

  scrollIntoView(selector: string, behavior: ScrollBehavior = 'smooth') {
    requestAnimationFrame(() => {
      this.hostElem.nativeElement
        .querySelector(selector)
        ?.scrollIntoView({ behavior, block: 'center' });
    });
  }

  scrollSelectedIntoView() {
    this.scrollIntoView('.concept-leaf.selected');
  }

  prevEnterQuery = '';
  prevEnterSkip = 0;

  /**
   * On enter, search first match (breadth first) and select it
   */
  searchKeyUp(e: KeyboardEvent) {
    if (e.key == 'Enter') {
      if (this.options.searchQuery == this.prevEnterQuery) {
        this.prevEnterSkip++;
      } else {
        this.prevEnterQuery = this.options.searchQuery;
        this.prevEnterSkip = 0;
      }

      const path = Concept.firstMatchDepthFirst(
        this.roots,
        this.options.searchQuery,
        { number: this.prevEnterSkip },
      );

      if (path) {
        // Expand path only
        this.roots.forEach((r) => r.setCollapsedRecursive(true));
        path.forEach((concept) => (concept.collapsed = false));

        this.selectConcept.emit({ path, ctrlKey: false });
      } else {
        this.prevEnterSkip = 0;
      }

      this.scrollIntoView('.tree-item-row.selected');
    }
  }

  /**
   * When the query is cleared, try to keep the selected item in view.
   */
  searchQueryChanged() {
    if (this.options.searchQuery == '') {
      this.scrollIntoView('.tree-item-row.selected', 'instant');
    }
  }

  numConceptsMatch(searchQuery: string): number {
    return this.allConcepts.filter((c) => c.matches(searchQuery)).length;
  }

  onDragChange(deltaX: number) {
    this.width += deltaX;
    this.width = Math.max(150, this.width);
  }

  sortedVersions = computed((): TaxonomyInterface['Versions'] => {
    const taxonomy = this.taxonomy();
    if (!taxonomy) return [];

    return taxonomy.Versions.sort((a, b) =>
      sortSemanticVersions(b.Id, a.Id),
    ).filter(
      (v) =>
        v.Published ||
        v.Id == this.taxonomyVersionId ||
        this.auth.isAccessible('Edit_32_Concept'),
    );
  });

  onChangeVersion(e: Event) {
    const messageId = (e.currentTarget as HTMLSelectElement)?.value;

    this.changeVersion.emit(messageId);
  }
}

export interface ConceptTreeOptions {
  searchQuery: string;
  selectedConceptIds: string[];
}
