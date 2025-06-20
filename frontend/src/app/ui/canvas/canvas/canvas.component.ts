import {
  Component,
  OnInit,
  computed,
  output,
  signal,
  viewChild,
  viewChildren,
  input,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from 'src/app/generated/backend.service';
import { ElementInterface } from 'src/app/generated/element/element.interface';
import { MessageModelInterface } from 'src/app/generated/message-model/message-model.interface';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { last, relocate, removeFalsy, removeNullish } from 'src/app/util/array';
import { ElementTreeComponent } from '../../message-model/element-tree/element-tree.component';
import {
  LeafDropEvent,
  SelectElementEvent,
  AddSubElementEvent,
} from '../../message-model/element-leaf/element-leaf.component';
import {
  ElementMappingClickedEvent,
  ElementDetailsComponent,
} from '../../message-model/element-details/element-details.component';
import { PropertyWrap } from 'src/app/ui/message-model/wizard.model';
import { DetailsColComponent } from '../../message-model/details-col/details-col.component';
import { stringToXmlName } from 'src/app/util/xml';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ProjectModule } from 'src/app/generated/project.module';
import { ImportedOntologiesTreeComponent } from '../../ontology/imported-ontologies-tree/imported-ontologies-tree.component';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { Element } from 'src/app/ui/message-model/element.class';
import {
  Pane,
  createPaneId,
  paneToQueryString,
  queryStringToPane,
} from './Pane';
import { DraggablePaneDirective } from '../pane-draggable-handle/draggablePane.directive';
import {
  AutoCompleteModule,
  AutoCompleteSelectEvent,
} from 'primeng/autocomplete';
import { FormsModule } from '@angular/forms';
import {
  SpecificationService,
  SpecificationType,
} from 'src/app/ui/specification/specification.service';
import { upperCaseFirst } from 'src/app/util/string';
import { MyMessageService } from 'src/app/shared_sth/services/my-message.service';
import { AllspecificationsInterface } from 'src/app/generated/allspecifications/allspecifications.interface';
import { ConceptTreeComponent } from '../../taxonomy/concept-tree/concept-tree.component';
import { Concept } from 'src/app/ui/taxonomy/concept.class';
import { SelectConceptEvent } from '../../taxonomy/concept-leaf/concept-leaf.component';
import { TaxonomytreeInterface } from 'src/app/ui/taxonomy/taxonomy.model';
import { ConceptDetailsComponent } from '../../taxonomy/concept-details/concept-details.component';
import { NgClass } from '@angular/common';
import { Detail, detailToQueryString, queryStringToDetail } from './Detail';
import { deepCopy } from 'src/app/util/deep-copy';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { MyElementEditorComponent } from '../../ontology/message-model/my-element-editor/my-element-editor.component';
import { ButtonModule } from 'primeng/button';
import { OntologyTreeComponent } from '../../ontology/ontology-tree/ontology-tree.component';
import { OntologyversionInterface } from 'src/app/generated/ontologyversion/ontologyversion.interface';
import { effectWithWrite } from 'src/app/util/signals';
import { ConfirmationService } from 'primeng/api';
import { MyConfirmationService } from 'src/app/shared_sth/services/my-confirmation.service';
import { delay } from 'src/app/util/promise';

/**
 * The canvas shows multiple panes next to each other, so that they can be
 * compared, mapped etc.
 * Panes can show a few different things, like message treeviews, taxonomies.
 */
@Component({
  selector: 'app-canvas',
  templateUrl: './canvas.component.html',
  styleUrl: './canvas.component.scss',
  standalone: true,
  imports: [
    ElementTreeComponent,
    DetailsColComponent,
    ElementDetailsComponent,
    ProjectModule,
    ImportedOntologiesTreeComponent,
    DraggablePaneDirective,
    AutoCompleteModule,
    FormsModule,
    ConceptTreeComponent,
    ConceptDetailsComponent,
    NgClass,
    MyElementEditorComponent,
    ButtonModule,
    OntologyTreeComponent,
  ],
  animations: [
    trigger('slideOpen', [
      state('open', style({})),
      transition('void => *', [style({ width: 0 }), animate(200)]),
      transition('* => void', [animate(200, style({ width: 0 }))]),
    ]),
  ],
})
export class CanvasComponent implements OnInit {
  /** Is this canvas currently in edit mode */
  isEditor = input.required<boolean>();
  /** The base URL used when the canvas manipulates the URL to reflect opened trees etc. */
  baseUrl = input.required<string>();
  // Use one of:
  /* Primary tree root element id */
  messageId = input<string>();
  /* Primary taxonomy version id */
  taxonomyVersionId = input<string>();
  /* Primary ontology version id */
  ontologyVersionId = input<string>();

  primaryTree = viewChild<ElementTreeComponent>('primaryTree');
  secondaryTrees = viewChildren<ElementTreeComponent>('secondaryTree');
  conceptTrees = viewChildren<ConceptTreeComponent>('conceptTree');
  elementEditors = viewChildren<MyElementEditorComponent>('elementEditor');
  elementDetails = viewChildren<ElementDetailsComponent>('elementDetails');

  messageModelLoaded = output<string>();
  taxonomyLoaded = output<TaxonomytreeInterface>();
  ontologyLoaded = output<OntologyversionInterface>();
  messageVersionChanged = output<string>();

  panes: Pane[] = [];
  paneIds = computed<string[]>(() => this.panes.map((p) => p.paneId));

  details = signal<Detail[]>([]);
  selectedElements = computed<Element[]>(() => {
    return this.details()
      .map((d): Element | undefined => {
        if (d.type != 'element') return;

        return (
          this.primaryTree()?.root()?.find(d.elementId) ??
          this.secondaryTrees()
            .find((tree) => !!tree.root()?.find(d.elementId))
            ?.root()
            ?.find(d.elementId)
        );
      })
      .filter(removeNullish);
  });
  selectedElementIds = computed<string[]>(() => {
    return this.selectedElements().map((e) => e.id);
  });
  selectedConceptIds = computed<string[]>(() => {
    return this.details()
      .map((d) => {
        if (d.type != 'concept') return;
        return last(d.path);
      })
      .filter(removeNullish);
  });
  allTrees = computed<ElementTreeComponent[]>(() => {
    return [this.primaryTree(), ...this.secondaryTrees()].filter(removeNullish);
  });

  paneHasDetails = computed<{ [paneId: string]: boolean }>(() => {
    const result: { [paneId: string]: boolean } = {};
    this.details().forEach((d) => (result[d.paneId] = true));
    return result;
  });

  messageModel = signal<MessageModelInterface | undefined>(undefined);
  messageModelVersion = signal<
    MessageModelInterface['Versions'][number] | undefined
  >(undefined);
  rootElementJson = signal<ElementInterface | undefined>(undefined);
  relatedOpen = signal<boolean>(false);

  constructor(
    private route: ActivatedRoute,
    private backend: BackendService,
    private backendExtra: BackendExtraService,
    private router: Router,
    private messageService: MyMessageService,
    private confirmationService: MyConfirmationService,
    private http: HttpClient,
    private specHelper: SpecificationService,
    protected auth: AuthService,
  ) {
    /* Open/change primary tree whenever the canvas inputs change. */
    effectWithWrite(() => {
      if (this.taxonomyVersionId() && this.panes.length == 0) {
        this.openConceptTree(this.taxonomyVersionId()!, {
          primary: true,
          replaceUrl: true,
        });
      }
    });
    effectWithWrite(() => {
      if (this.messageId() && this.panes.length == 0) {
        this.openElementTree(this.messageId()!, {
          primary: true,
          replaceUrl: true,
        });
      }
    });
    effectWithWrite(() => {
      if (this.ontologyVersionId() && this.panes.length == 0) {
        this.openSingleOntologyTree(this.ontologyVersionId()!);
      }
    });
  }

  ngOnInit(): void {
    if (this.messageId()) {
      // Load root message json for "add specification" mapped specs
      this.backend
        .getElement(this.messageId()!, { params: {} })
        .subscribe((rootElementJson) => {
          this.rootElementJson.set(rootElementJson);
        });
    }

    /* Subscribe to changes in route (url) */
    this.route.queryParams.subscribe((params) => {
      // Panes
      this.panes = ((params['panes'] ?? '') as string)
        .split(',')
        .filter(removeFalsy)
        .map(queryStringToPane)
        .filter(removeNullish);

      // Details
      this.details.set(
        ((params['details'] ?? '') as string)
          .split(',')
          .filter(removeFalsy)
          .map(queryStringToDetail)
          .filter(removeNullish),
      );
    });

    this.relatedOpen.set(false);
  }

  rootElementLoaded() {
    const messageModelId = this.primaryTree()?.root()?.data.msgInfo?.modelId;
    if (messageModelId) {
      this.loadMessageModel(messageModelId);
    }

    this.linkTrees();

    this.setMessageModelVersion();
  }

  // Load message model from backend
  loadMessageModel(messageModelId: string) {
    if (this.messageModel()?._id_ != messageModelId) {
      this.backend.getMessageModel(messageModelId).subscribe((messageModel) => {
        this.messageModel.set(messageModel);

        this.setMessageModelVersion();

        this.messageModelLoaded.emit(messageModel._label_);
      });
    }
  }

  setMessageModelVersion() {
    const messageModel = this.messageModel();

    if (messageModel && this.primaryTree()?.root()) {
      this.messageModelVersion.set(
        messageModel.Versions.find(
          (v) =>
            v._id_ ==
            this.primaryTree()?.root()?.data.msgInfo?.messageModelVersion,
        ),
      );
    }
  }

  onSelectElement(paneId: string, event: SelectElementEvent) {
    const match = (d: Detail) =>
      d.type == 'element' &&
      d.paneId == paneId &&
      d.elementId == event.element.id;
    const newDetail: Detail = {
      type: 'element',
      paneId,
      elementId: event.element.id,
    };

    this.onSelectDetail(event, match, newDetail);
  }

  async onChangeMessageVersion(messageId: string) {
    this.messageVersionChanged.emit(messageId);

    // Wait to allow changes from above emit to propagate to baseUrl
    await delay(0);

    this.swapPrimaryPane({
      type: 'element_tree',
      rootElementId: messageId,
      primary: true,
      paneId: createPaneId(),
    });
  }

  swapPrimaryPane(newPane: Pane) {
    let oldPrimaryPaneId = '';

    this.router.navigate([this.baseUrl()], {
      queryParams: {
        panes: this.panes
          // Replace primary pane
          .map((p): Pane => {
            if (p.type == newPane.type && 'primary' in p && p.primary) {
              oldPrimaryPaneId = p.paneId;

              return newPane;
            } else {
              return p;
            }
          })
          .map(paneToQueryString)
          .join(','),

        details: this.details()
          .filter((d) => d.paneId != oldPrimaryPaneId)
          .map(detailToQueryString)
          .join(','),
      },
      queryParamsHandling: 'merge',
    });
  }

  /**
   * Generic function to add / remove Detail from URL
   */
  onSelectDetail(
    event: { ctrlKey: boolean },
    match: (d: Detail) => boolean,
    newDetail: Detail,
  ) {
    let details = deepCopy(this.details());

    // Ctrl key for multiple select
    if (event.ctrlKey) {
      // Already in there? --> remove
      if (details.find(match)) {
        details = details.filter((d) => !match(d));
        // Else add to selection
      } else {
        details.push(newDetail);
      }
    } else {
      // No ctrl, single select

      if (
        details.filter((d) => d.paneId == newDetail.paneId).length == 1 &&
        details.find(match)
      ) {
        // Deselect
        details = details.filter((d) => d.paneId != newDetail.paneId);
      } else {
        // Select only this one (for this pane / type)
        details = details.filter((d) => d.paneId != newDetail.paneId);
        details.push(newDetail);
      }
    }

    this.router.navigate([this.baseUrl()], {
      queryParams: { details: details.map(detailToQueryString).join(',') },
      queryParamsHandling: 'merge',
    });
  }

  closeDetail(detail: Detail) {
    const details = this.details().filter((d) => d !== detail);
    this.router.navigate([this.baseUrl()], {
      queryParams: { details: details.map(detailToQueryString).join(',') },
      queryParamsHandling: 'merge',
    });
  }

  refreshTrees() {
    this.primaryTree()?.refresh();
    this.secondaryTrees().forEach((t) => t.refresh());
  }
  refreshElementEditors() {
    this.elementEditors().forEach((e) => e.refresh());
  }
  refreshElementDetails() {
    this.elementDetails().forEach((d) => d.refresh());
  }

  closePane(paneId: string) {
    this.router.navigate([this.baseUrl()], {
      queryParams: {
        panes: this.panes
          .filter((p) => p.paneId != paneId)
          .map(paneToQueryString)
          .join(','),

        // Also close details related to pane
        details: this.details()
          .filter((d) => d.paneId != paneId)
          .map(detailToQueryString)
          .join(','),
      },
      queryParamsHandling: 'merge',
    });
  }

  ////////////////////// Secondary element trees

  /**
   * Link secondary trees to primary tree, no matter what order they loaded in.
   * @see Element.linkSecondaryTree
   */
  linkTrees() {
    this.primaryTree()
      ?.root()
      ?.linkSecondaryTrees(
        this.secondaryTrees()
          .map((t) => t.root())
          .filter(removeNullish),
      );
  }

  /**
   * Show a related (via mapping/other version) message tree next to the main one
   */
  openElementTree(
    id: string,
    options?: { primary: boolean; replaceUrl: boolean },
  ) {
    this.relatedOpen.set(false);

    // Put open tree state in the URL so that it can be shared etc
    this.router.navigate([this.baseUrl()], {
      queryParams: {
        panes: this.panes
          .concat({
            type: 'element_tree',
            rootElementId: id,
            primary: options?.primary ?? false,
            paneId: createPaneId(),
          })
          .map(paneToQueryString)
          .join(','),
      },
      queryParamsHandling: 'merge',
      replaceUrl: options?.replaceUrl,
    });
  }

  onElementMappingClicked(paneId: string, event: ElementMappingClickedEvent) {
    const details: Detail[] = [
      {
        type: 'element',
        paneId,
        elementId: event.elementMapping.tgtElement._id_,
      },
    ];
    this.router.navigate([this.baseUrl()], {
      queryParams: { details: details.map(detailToQueryString) },
      queryParamsHandling: 'merge',
    });

    // Open related tree if needed
    const tgtMessageId = event.elementMapping.tgtMessage._id_;
    if (
      !this.panes.find(
        (p) => p.type == 'element_tree' && p.rootElementId == tgtMessageId,
      )
    ) {
      this.openElementTree(tgtMessageId);
    }
  }

  ////////////////////// Taxonomy (concept) tree

  openConceptTree(
    taxonomyVersionId: string,
    options?: { primary: boolean; replaceUrl: boolean },
  ) {
    this.relatedOpen.set(false);

    // Put open tree state in the URL so that it can be shared etc
    this.router.navigate([this.baseUrl()], {
      queryParams: {
        panes: this.panes
          .concat({
            type: 'concept_tree',
            taxonomyVersionId,
            primary: options?.primary ?? false,
            paneId: createPaneId(),
          })
          .map(paneToQueryString)
          .join(','),
      },
      queryParamsHandling: 'merge',
      replaceUrl: options?.replaceUrl,
    });
  }

  onChangeTaxonomyVersion(taxonomyVersionId: string) {
    this.swapPrimaryPane({
      type: 'concept_tree',
      taxonomyVersionId: taxonomyVersionId,
      primary: true,
      paneId: createPaneId(),
    });
  }

  onSelectConcept(paneId: string, event: SelectConceptEvent) {
    const newPath = event.path.map((c) => c.id);
    const match = (d: Detail) =>
      d.type == 'concept' &&
      d.paneId == paneId &&
      d.path.join() == newPath.join();
    const newDetail: Detail = {
      type: 'concept',
      paneId,
      path: newPath,
    };

    this.onSelectDetail(event, match, newDetail);
  }

  conceptClicked(paneId: string, path: string[]) {
    this.navigateToConcept(paneId, path);

    this.conceptTrees().forEach((t) => t.scrollSelectedIntoView());
  }

  broaderClicked(paneId: string, conceptId: string) {
    let path: Concept[] | undefined;
    for (const tree of this.conceptTrees()) {
      for (const root of tree.roots) {
        path = root.find(conceptId);
        if (path) break;
      }
    }

    if (path) {
      this.navigateToConcept(
        paneId,
        path.map((c) => c.id),
      );

      path.forEach((c) => (c.collapsed = false));

      this.conceptTrees().forEach((t) => t.scrollSelectedIntoView());
    }
  }

  navigateToConcept(paneId: string, path: string[]) {
    const match = (d: Detail) =>
      d.type == 'concept' && d.paneId == paneId && d.path.join() == path.join();
    const newDetail: Detail = {
      type: 'concept',
      paneId,
      path: path,
    };

    this.onSelectDetail({ ctrlKey: false }, match, newDetail);
  }

  onTaxonomyLoaded(paneId: string, taxonomyTree: TaxonomytreeInterface) {
    // Expand selected path on load

    const selectedPaths = this.details()
      .map((d) => {
        if (d.type != 'concept') return;
        return d.path;
      })
      .filter(removeNullish);

    for (const path of selectedPaths) {
      let concepts: Concept[] = this.conceptTrees()
        .map((t) => t.roots)
        .flat(1);
      for (const id of path) {
        const concept = concepts.find((c) => c.id == id);
        if (concept) {
          concept.collapsed = false;
          concepts = concept.children;
        }
      }
    }

    this.taxonomyLoaded.emit(taxonomyTree);
  }

  ////////////////////// Edit mode
  onAddSubElementEvent(event: AddSubElementEvent) {
    if (event.type === 'multi') {
      event.properties.forEach((e) => (e.property.loading = true));

      // Shallow copy of object is fine here as we only overwrite top-level property
      const clones: PropertyWrap[] = event.properties.map((e) => {
        return {
          ...e.property,
          targetClass: e.targetUri, // overwrite targetClass, because a target sub class can be given
        };
      });

      this.backendExtra
        .fitWizardAddChildProperties(event.parentElement.id, clones)
        .subscribe(async (_newElemJson) => {
          await this.primaryTree()?.refresh();
          event.properties.forEach((e) => (e.property.loading = false));
        });
    } else if (event.type == 'next level descendants') {
      event.parentElement.addingNextLevelDescendants = true;

      this.backendExtra
        .fitWizardAddNextLevelDescendants(event.parentElement.id)
        .subscribe(async () => {
          await this.primaryTree()?.refresh();

          event.parentElement.addingNextLevelDescendants = false;
        });
    } else if (event.type == 'free') {
      event.parentElement.addingFreeChild++;

      const newProperty = {
        min: 0,
        max: 1,
        propertyType: 'rdf:Property',
        property: {
          name: stringToXmlName(event.name),
          label: event.name,
        },
      };

      this.backendExtra
        .fitWizardAddChildProperties(event.parentElement.id, [
          newProperty as any,
        ])
        .subscribe(async () => {
          await this.primaryTree()?.refresh();

          event.parentElement.addingFreeChild--;
        });
    } else {
      console.error('TODO: implement property select:', event);
    }
  }

  /**
   * Leaf drop event. Initiated by dragging an element from primary tree,
   * and dropping it on a different element.
   */
  async onLeafDrop(event: LeafDropEvent) {
    const sourceElem = this.primaryTree()
      ?.getRoot()
      ?.find(event.sourceElementId);
    if (!sourceElem) {
      this.messageService.add({
        severity: 'error',
        detail: $localize`Source element must be picked from the primary tree`,
        closable: false,
        life: 3 * 1000,
      });
      return;
    }

    const targetElem = this.allTrees()
      .map((s) => s.getRoot())
      .filter(removeNullish)
      .map((e) => e.find(event.targetElementId))
      .filter(removeNullish)[0];
    if (!targetElem) {
      this.messageService.add({
        severity: 'error',
        detail: $localize`Please drop on an element`,
        closable: false,
        life: 3 * 1000,
      });
      return;
    }

    if (sourceElem === targetElem) {
      // Do nothing, probably an accidental drag
      return;
    }

    if (this.primaryTree()?.getRoot() == targetElem.root) {
      // source and target are from primary tree, move element
      return await this.moveElement(event, sourceElem, targetElem);
    } else {
      // target is from secondary tree, create mapping
      return await this.createMapping(event, sourceElem, targetElem);
    }
  }

  /**
   * Move element in primary tree by changing parent.
   */
  private async moveElement(
    event: LeafDropEvent,
    sourceElem: Element,
    targetElem: Element,
  ) {
    // Check if tree has imported ontologies, if so we issue a stern warning.
    // This is because moving elements messes up the relation to the ontology.
    const usesDefinitionsFrom =
      this.primaryTree()?.getRoot()?.data.msgInfo?.usesDefinitionsFrom ?? [];
    const hasOntologies = usesDefinitionsFrom.length > 0;

    // Confirm in any case, because drag may very well have been accidental
    await this.confirmationService.promise({
      header: hasOntologies ? $localize`Warning` : $localize`Move element`,
      message: hasOntologies
        ? $localize`Moving elements around causes a mismatch with the imported ontologies.
          <br>
          <br>
          Are you absolutely sure you want to move ${sourceElem.data.label} to be a child of ${targetElem.data.label}?`
        : $localize`Move ${sourceElem.data.label} to be a child of ${targetElem.data.label}?`,
      icon: 'pi pi-exclamation-triangle',
      acceptIcon: 'none',
      rejectIcon: 'none',
      rejectButtonStyleClass: 'p-button-text',
      acceptButtonStyleClass: hasOntologies ? 'p-button-danger' : '',
    });

    this.http
      .patch(`resource/Element/${sourceElem.id}/MoveElement`, [
        {
          op: 'replace',
          path: 'elmIsSubOf',
          value: targetElem.id,
        },
      ])
      .subscribe({
        next: (resp) => {
          this.primaryTree()?.refresh();
          this.refreshElementEditors();
          this.refreshElementDetails();
        },
        error: (err) => {
          alert($localize`A server error occurred while moving the element`);
        },
      });
  }

  /**
   * Create Element Mapping. Initiated by dragging an element from primary tree,
   * and dropping it on an element from a secondary tree.
   */
  private async createMapping(
    event: LeafDropEvent,
    sourceElem: Element,
    targetElem: Element,
  ) {
    // Find correct MessageMapping to add the new ElementMapping to
    let messageMapping = (
      await firstValueFrom(
        this.backend.getElement(sourceElem.root.id, {
          params: { metaData: true },
        }),
      )
    ).messageMappings.find(
      (m) => m.targetMessageLocal._id_ == targetElem.root.id,
    );

    // If no messageMapping found, create it automatically
    if (!messageMapping) {
      this.messageService.add({
        severity: 'info',
        detail: $localize`No message mapping found from '${sourceElem.root.data.msgInfo?.modelName} ${sourceElem.root.data.msgInfo?.versionId}' to '${targetElem.root.data.msgInfo?.modelName} ${targetElem.root.data.msgInfo?.versionId}', creating automatically...`,
        closable: false,
        life: 5 * 1000,
      });

      messageMapping = (
        await firstValueFrom(
          this.http.post<{ content: ElementInterface['messageMappings'][0] }>(
            `resource/MessageModelVersion/${sourceElem.root.data.msgInfo?.messageModelVersion}/Edit_32_message_32_model_32_version/Message_32_model/Message_32_definition/${sourceElem.root.id}/Mappings_32__40_new_32_style_41_`,
            '',
          ),
        )
      ).content;
      await firstValueFrom(
        this.http.patch(
          `resource/MessageModelVersion/${sourceElem.root.data.msgInfo?.messageModelVersion}/Edit_32_message_32_model_32_version`,
          [
            {
              op: 'add',
              path: `Message_32_model/Message_32_definition/${sourceElem.root.id}/Mappings_32__40_new_32_style_41_/${messageMapping._id_}/Target_32_message`,
              value: targetElem.root.id,
            },
          ],
        ),
      );
    }

    this.messageService.add({
      severity: 'info',
      detail: $localize`Creating mapping from ${sourceElem.data.label} to ${targetElem.data.label}`,
      closable: false,
      life: 5 * 1000,
    });

    // Create new element mapping
    const response: any = await firstValueFrom(
      this.http.post(
        `resource/Element/${sourceElem.id}/Edit_32_element/Mappings`,
        '',
      ),
    );
    const newElementMappingId = response.content._id_;
    await firstValueFrom(
      this.http.patch(`resource/Element/${sourceElem.id}/Edit_32_element`, [
        // Set message Mapping
        {
          op: 'replace',
          path: `Mappings/${newElementMappingId}/Part_32_of_32_mapping/setRelation`,
          value: messageMapping._id_,
        },
        // Set target element
        {
          op: 'replace',
          path: `Mappings/${newElementMappingId}/Target_32_element/setRelation`,
          value: targetElem.id,
        },
      ]),
    );

    this.primaryTree()?.refresh();
    this.refreshElementEditors();
    this.refreshElementDetails();
  }

  onElementPatched() {
    this.refreshTrees();
  }

  ///////// Ontologies

  /**
   * Open a treeview of all ontologies that are imported in current primaryTree
   * messageModelVersion
   */
  openImportedOntologies() {
    const rootElementId = this.primaryTree()?.root()?.id;
    if (!rootElementId) return;

    this.relatedOpen.set(false);

    // Put open tree state in the URL so that it can be shared etc
    this.router.navigate([this.baseUrl()], {
      queryParams: {
        panes: this.panes
          .concat({
            type: 'imported_ontologies',
            rootElementId,
            paneId: createPaneId(),
          })
          .map(paneToQueryString)
          .join(','),
      },
      queryParamsHandling: 'merge',
    });
  }

  getOntologyTreeUri() {
    const element = last(
      this.selectedElementIds()
        .map((id) => this.primaryTree()?.root()?.find(id))
        .filter(removeNullish),
    );
    if (!element) return;
    return element.data.classUri;
  }

  /**
   * Open a treeview of a single ontology
   */
  openSingleOntologyTree(
    ontologyVersionId: string,
    options?: { replaceUrl: boolean },
  ) {
    this.relatedOpen.set(false);

    // Put open tree state in the URL so that it can be shared etc
    this.router.navigate([this.baseUrl()], {
      queryParams: {
        panes: this.panes
          .concat({
            type: 'ontology_tree',
            ontologyVersionId: ontologyVersionId,
            paneId: createPaneId(),
          })
          .map(paneToQueryString)
          .join(','),
      },
      queryParamsHandling: 'merge',
      replaceUrl: options?.replaceUrl,
    });
  }

  ///////////////// Drag and drop

  /* Before what pane index do we want to show the drag & drop indicator. */
  dropIndicator = -1;

  dragPaneOver(paneIndex: number) {
    this.dropIndicator = paneIndex;
  }

  dropPane(sourcePaneIndex: number, targetPaneIndex: number) {
    const panesClone = structuredClone(this.panes);
    relocate(panesClone, sourcePaneIndex, targetPaneIndex);
    this.router.navigate([this.baseUrl()], {
      queryParams: { panes: panesClone.map(paneToQueryString).join(',') },
      queryParamsHandling: 'merge',
    });

    this.dropIndicator = -1;
  }

  dragPaneEnd() {
    this.dropIndicator = -1;
  }

  ///////////////// Search specs in add panel

  projects = signal<AllspecificationsInterface>([]);
  searchQuery = signal('');

  async loadItems() {
    if (this.projects().length != 0) return;

    this.projects.set(
      await firstValueFrom(
        this.backend.getAllspecifications({ params: { metaData: 'true' } }),
      ),
    );
  }

  items = computed<SearchItem[]>(() => {
    return this.projects()
      .map((spec) =>
        spec.versions.map((version) => {
          return {
            label: version._label_,
            icon: this.specHelper.getSpecificationTypeIcon(spec),
            spec,
            version,
          };
        }),
      )
      .flat(1)
      .filter((item) => {
        return [
          SpecificationType.MessageModel,
          SpecificationType.Ontology,
          SpecificationType.Taxonomy,
        ].includes(this.specHelper.getSpecificationType(item.spec));
      })

      .filter((item) => {
        const type = this.specHelper.getSpecificationType(item.spec);

        if (type == SpecificationType.MessageModel) {
          return (
            // Only with Message
            item.version.rootMessage &&
            // Only published, or beheerder
            (item.version.isPublished ||
              this.auth.isAccessible('Edit_32_element'))
          );
        } else {
          // Generic case, only published versions or have to be beheerder
          return (
            item.version.isPublished || this.auth.hasActiveRoleMaintainer()
          );
        }
      });
  });

  suggestions = computed<SearchItem[]>(() => {
    return this.items().filter((c) =>
      c.label.toLowerCase().includes(this.searchQuery().toLowerCase()),
    );
  });

  searchChange(e: AutoCompleteSelectEvent) {
    if (!e.value) return;
    const { spec, version } = e.value as SearchItem;

    const type = this.specHelper.getSpecificationType(spec);

    if (type == SpecificationType.MessageModel) {
      if (version.rootMessage) {
        this.openElementTree(version.rootMessage._id_);
      } else {
        this.messageService.error(
          `This message spec doesn't have a message model.`,
        );
      }
    } else if (type == SpecificationType.Taxonomy) {
      this.openConceptTree(version._id_);
    } else if (type == SpecificationType.Ontology) {
      this.openSingleOntologyTree(version._id_);
    } else {
      this.messageService.error(
        `${upperCaseFirst(type)} cannot be viewed here yet. Open it in a separate tab.`,
      );
    }
  }
}

interface SearchItem {
  label: string;
  spec: AllspecificationsInterface[0];
  version: AllspecificationsInterface[0]['versions'][0];
}
