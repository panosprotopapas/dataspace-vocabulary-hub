import { signal } from '@angular/core';

import { TreeviewTreeInterface } from './treeview.model';
import { FitWizardElement, PropertyWrap } from './wizard.model';
import { ElementTreeOptions } from './element-tree/element-tree-options.class';
import { AuthService } from '../../shared_sth/auth/auth.service';
import { BackendExtraService } from '../../shared_sth/services/backend-extra.service';

/**
 * Helper class for creating an actual nested tree of elements with some helper methods.
 */
export class Element {
  data: TreeviewTreeInterface[0];
  children: Element[] = [];
  /**
   * Related elements in other trees.
   * Based on `elementMapping`
   * TODO: add related elements from previous versions (`elmPred`)
   *
   * Only mappings from the primary tree are considered for this.
   *
   * @see linkSecondaryTrees
   */
  relatedIds: string[] = [];

  /**
   * On primary trees this is true if this element has a mapping where the
   * target is currently visible in one of the secondary trees.
   *
   * On secondary trees this is true if the primary tree has a mapping with this
   * element as target.
   */
  hasVisibleMapping = false;
  root: Element;

  /**
   * For edit mode. Possible children as loaded from the related ontology.
   *
   * When a message model is based on an ontology, an element can be linked to a
   * property with a specific target/range class from the imported ontologies.
   *
   * The set of properties that can be used to select + add sub elements is provided
   * by the wizard API. A classDTO (data transfer object) is returned that contains
   * properties and a class classification tree with properties for any of the super
   * classes.
   */
  private classDTO = signal<FitWizardElement | undefined>(undefined);

  // UI state:
  collapsed = true;
  addingNextLevelDescendants = false;
  addingFreeChild = 0;
  loadedClassDto = false;

  constructor(
    data: TreeviewTreeInterface[0],
    private auth: AuthService,
    private backendExtra: BackendExtraService,
  ) {
    this.data = data;
  }

  getClassDto() {
    if (!this.loadedClassDto) {
      this.loadedClassDto = true;

      this.backendExtra
        .fitWizardGetElement(this.data.id)
        .subscribe((d) => this.classDTO.set(d));
    }
    return this.classDTO();
  }

  get id() {
    return this.data.id;
  }

  addChild(child: Element) {
    this.children.push(child);
    this.sortChildren();
  }

  setRoot(root: Element) {
    this.root = root;
  }

  sortChildren() {
    this.children.sort((a, b) => a.data.seqNr - b.data.seqNr);
  }

  getDisplayedChildren(options: ElementTreeOptions) {
    return this.children.filter((c) => {
      if (!c.data.visible && !options.isEditor()) return false;

      if (options.onlyMandatory && !c.isMandatory()) {
        return false;
      }

      if (options.onlyGDRP && !c.isGdprFlagged() && !c.childIsGdprFlagged()) {
        return false;
      }

      if (
        options.onlyWithLabels.length &&
        !c.hasLabels(options.onlyWithLabels) &&
        !c.childHasLabels(options.onlyWithLabels)
      ) {
        return false;
      }

      if (
        options.onlyOpenIssues &&
        !(c.hasOpenIssues() || c.childHasOpenIssues()) &&
        !(
          this.auth.hasActiveRoleReviewer() &&
          (c.hasOpenDiscussionPosts() || c.childHasOpenDiscussionPosts())
        )
      ) {
        return false;
      }

      return true;
    });
  }

  isMandatory(): boolean {
    return this.data.min !== '0';
  }

  isGdprFlagged(): boolean {
    return this.data.gdprFlag;
  }

  childIsGdprFlagged(): boolean {
    for (const child of this.children) {
      if (child.isGdprFlagged() || child.childIsGdprFlagged()) {
        return true;
      }
    }

    return false;
  }

  childHasVisibleMapping(): boolean {
    for (const child of this.children) {
      if (child.hasVisibleMapping || child.childHasVisibleMapping()) {
        return true;
      }
    }

    return false;
  }

  hasOpenIssues(): boolean {
    return this.data.numOpenIssues > 0;
  }
  childHasOpenIssues(): boolean {
    for (const child of this.children) {
      if (child.hasOpenIssues() || child.childHasOpenIssues()) {
        return true;
      }
    }

    return false;
  }

  hasOpenDiscussionPosts(): boolean {
    return this.data.numOpenDiscussionPosts > 0;
  }
  childHasOpenDiscussionPosts(): boolean {
    for (const child of this.children) {
      if (
        child.hasOpenDiscussionPosts() ||
        child.childHasOpenDiscussionPosts()
      ) {
        return true;
      }
    }

    return false;
  }

  hasLabels(labelIds: string[]): boolean {
    return labelIds.every((l) => this.data.labels[0]?.split(',').includes(l));
  }
  childHasLabels(labelIds: string[]): boolean {
    for (const child of this.children) {
      if (child.hasLabels(labelIds) || child.childHasLabels(labelIds)) {
        return true;
      }
    }

    return false;
  }

  isAttribute(): boolean {
    return this.data.attr;
  }

  matches(searchQuery: string): boolean {
    if (!searchQuery) return false;

    return this.data.label
      .toLocaleLowerCase()
      .includes(searchQuery.toLocaleLowerCase());
  }

  childMatches(searchQuery: string): boolean {
    if (!searchQuery) return false;

    for (const child of this.children) {
      if (child.matches(searchQuery) || child.childMatches(searchQuery)) {
        return true;
      }
    }

    return false;
  }

  setCollapsedRecursive(collapsed: boolean) {
    this.collapsed = collapsed;

    for (const child of this.children) {
      child.setCollapsedRecursive(collapsed);
    }
  }

  isRoot() {
    return this.data.parent === null;
  }

  getCollapseIcon(options: ElementTreeOptions): string {
    if (this.isRoot()) {
      return '';
    }

    if (this.getDisplayedChildren(options).length) {
      if (this.collapsed) {
        return 'pi-caret-right';
      } else {
        return 'pi-caret-down';
      }
    }

    return '';
  }

  showAsOpen(options: ElementTreeOptions): boolean {
    return (
      !this.collapsed ||
      this.childMatches(options.searchQuery) ||
      this.childIsSelected(options.selectedElementIds) ||
      this.childIsRelatedTo(options.selectedElementIds)
    );
  }

  /**
   * Link this (primary) tree to a secondary tree. This means that related
   * elements are marked by setting `relatedIds` both ways.
   *
   * This is based on `elementMapping`.
   *
   * Only the primary tree's mappings are considered for this.
   */
  linkSecondaryTrees(secondaryRoots: Element[]) {
    this.clearVisibleMapping();
    this.clearRelatedIds();
    for (const secondaryRoot of secondaryRoots) {
      secondaryRoot.clearVisibleMapping();
      secondaryRoot.clearRelatedIds();
    }

    for (const secondaryRoot of secondaryRoots) {
      this.linkSecondaryTree(secondaryRoot);
    }
  }

  private clearVisibleMapping() {
    this.hasVisibleMapping = false;
    for (const child of this.children) {
      child.clearVisibleMapping();
    }
  }

  private clearRelatedIds() {
    this.relatedIds = [];
    for (const child of this.children) {
      child.clearRelatedIds();
    }
  }

  private linkSecondaryTree(secondaryRoot: Element) {
    if (this.data.mapping) {
      // Element mappings
      const ids = this.data.mapping.map((s) => s.split(',')).flat();

      this.relatedIds = ids;

      ids.forEach((id) => {
        const related = secondaryRoot.find(id);
        if (related) {
          related.hasVisibleMapping = true;
          this.hasVisibleMapping = true;

          related.relatedIds.push(this.id);
        }
      });
    }

    for (const child of this.children) {
      child.linkSecondaryTree(secondaryRoot);
    }
  }

  find(id: string): Element | undefined {
    if (this.id == id) return this;

    for (const child of this.children) {
      const result = child.find(id);
      if (result) return result;
    }

    return undefined;
  }

  isRelatedTo(selectedElementIds: string[]): boolean {
    for (const selectedId of selectedElementIds) {
      if (this.relatedIds.includes(selectedId)) return true;
    }

    return false;
  }

  childIsRelatedTo(selectedElementIds: string[]): boolean {
    for (const child of this.children) {
      if (
        child.isRelatedTo(selectedElementIds) ||
        child.childIsRelatedTo(selectedElementIds)
      ) {
        return true;
      }
    }

    return false;
  }

  isSelected(selectedElementIds: string[]): boolean {
    return selectedElementIds.includes(this.id);
  }

  childIsSelected(selectedElementIds: string[]): boolean {
    for (const child of this.children) {
      if (
        child.isSelected(selectedElementIds) ||
        child.childIsSelected(selectedElementIds)
      ) {
        return true;
      }
    }

    return false;
  }

  /**
   * Walk all children, can be used like `for (let child of root.walk()) { ... }`
   */
  *walk(): Generator<Element> {
    yield this;
    for (const child of this.children) {
      yield* child.walk();
    }
  }

  hasSubElementWithPropertyUri(uri: string): boolean {
    return this.children.some((child) => child.data.propertyUri === uri);
  }

  getSubElementUris(): Array<string> {
    return this.children.map((child) => child.data.propertyUri);
  }

  /**
   * Return properties that aren't already a child of this element.
   */
  filteredPossibleChildProps(options: ElementTreeOptions): PropertyWrap[] {
    const classDTO = this.classDTO();
    if (!classDTO) return [];

    return options.showUsedProperties
      ? classDTO['properties-out']
      : classDTO['properties-out'].filter(
          (prop) => !this.hasSubElementWithPropertyUri(prop.property.uri),
        );
  }

  get shortClassUri(): string {
    return this.data.classUri.split(/[/#]/).pop() ?? '';
  }
}

/**
 * Convert json data to Element classes with correct tree structure
 */
export function createElementTreeFromJson(
  json: TreeviewTreeInterface,
  existingRoot: Element | undefined = undefined, // Pass to update/refresh
  auth: AuthService,
  backend: BackendExtraService,
) {
  const elements = json.map((data) => {
    let elem: Element | undefined;

    if (existingRoot) {
      elem = existingRoot.find(data.id);
      if (elem) {
        // Refresh elem
        elem.data = data;
        elem.children = [];
      }
    }

    if (!elem) {
      elem = new Element(Object.freeze(data), auth, backend); // Freeze data to detect bugs during development
    }

    return elem;
  });

  const id2elem: { [key: string]: Element } = {};
  elements.forEach((e) => (id2elem[e.id] = e));
  elements.forEach((e) => id2elem[e.data.parent]?.addChild(e));

  const rootElem = elements.find((e) => e.isRoot())!;
  elements.forEach((e) => e.setRoot(rootElem));
  rootElem.sortChildren();
  rootElem.collapsed = false; // Never collapse root

  return rootElem;
}

export function updateElementTreeFromJson(
  rootElem: Element,
  json: TreeviewTreeInterface,
  auth: AuthService,
  backend: BackendExtraService,
) {
  return createElementTreeFromJson(json, rootElem, auth, backend);
}
