import { TaxonomytreeInterface } from './taxonomy.model';
import { ConceptTreeOptions } from './concept-tree/concept-tree.component';
import { last } from '../../util/array';
import { sortAlphanum } from '../../util/sort';

/**
 * Helper class for creating an actual nested tree of concepts with some helper methods.
 */
export class Concept {
  data: TaxonomytreeInterface['concepts'][0];
  children: Concept[] = [];
  parents: Concept[] = [];
  relatedIds: string[] = []; // Related concepts in other (syntax/version) trees

  // UI state:
  collapsed = true;

  constructor(data: TaxonomytreeInterface['concepts'][0]) {
    this.data = data;
  }

  get id() {
    return this.data.id;
  }

  addChild(child: Concept) {
    if (!child.parents.includes(this)) {
      child.parents.push(this);
      Concept.sort(child.parents);
    }

    this.children.push(child);
    this.sortChildren();
  }

  sortChildren() {
    Concept.sort(this.children);
  }

  static sort(concepts: Concept[]) {
    concepts.sort((a, b) =>
      sortAlphanum(a.data.seqNr ?? a.data.label, b.data.seqNr ?? b.data.label),
    );
  }

  matches(searchQuery: string): boolean {
    if (!searchQuery) return false;

    return this.data.label
      .toLocaleLowerCase()
      .includes(searchQuery.toLocaleLowerCase());
  }

  childMatches(searchQuery: string): boolean {
    if (!searchQuery) return false;

    // Use cache to speed up large / duplicated trees
    if (Concept._childCacheQuery != searchQuery) {
      // Reset cache
      Concept._childCacheQuery = searchQuery;
      Concept._childCacheResults = new Map<Concept, boolean>();
    }

    for (const child of this.children) {
      if (Concept._childCacheResults.has(child)) {
        const matches = Concept._childCacheResults.get(child)!;
        if (matches) return true;
      } else {
        const matches =
          child.matches(searchQuery) || child.childMatches(searchQuery);
        Concept._childCacheResults.set(child, matches);
        if (matches) return true;
      }
    }

    return false;
  }
  static _childCacheQuery = '';
  static _childCacheResults = new Map<Concept, boolean>();

  static firstMatchBreadthFirst(
    concepts: Concept[],
    searchQuery: string,
  ): Concept[] | null {
    const queue: Concept[][] = concepts.map((c) => [c]);
    const seenIds = new Map<string, boolean>();

    while (queue.length) {
      const path = queue.shift();
      if (path === undefined) return null;
      const concept = last(path);

      if (concept.matches(searchQuery)) {
        return path;
      } else {
        for (const child of concept.children) {
          if (!seenIds.has(child.id)) {
            queue.push([...path!, child]);
            seenIds.set(child.id, true);
          }
        }
      }
    }

    return null;
  }

  static firstMatchDepthFirst(
    concepts: Concept[],
    searchQuery: string,
    // Use an object for `skip` so every (recursive) call has the same value
    skip: { number: number },
  ): Concept[] | null {
    for (const concept of concepts) {
      if (concept.matches(searchQuery)) {
        if (skip.number > 0) {
          skip.number--;
        } else {
          return [concept];
        }
      }

      const match = this.firstMatchDepthFirst(
        concept.children,
        searchQuery,
        skip,
      );
      if (match) {
        return [concept, ...match];
      }
    }

    return null;
  }

  setCollapsedRecursive(collapsed: boolean) {
    if (this.collapsed != collapsed) {
      for (const child of this.children) {
        child.setCollapsedRecursive(collapsed);
      }
    }
    this.collapsed = collapsed;
  }

  isRoot() {
    return this.data.broader.length === 0;
  }

  getCollapseIcon(_options: ConceptTreeOptions): string {
    if (this.children.length) {
      if (this.collapsed) {
        return 'pi-caret-right';
      } else {
        return 'pi-caret-down';
      }
    }

    return '';
  }

  showAsOpen(_options: ConceptTreeOptions): boolean {
    return !this.collapsed;
  }

  static find(concepts: Concept[], id: string): Concept[] | undefined {
    for (const concept of concepts) {
      const result = concept.find(id);
      if (result) return result;
    }

    return undefined;
  }

  /**
   * @return Path to first match
   */
  find(id: string): Concept[] | undefined {
    if (this.id == id) return [this];

    for (const child of this.children) {
      const result = child.find(id);
      if (result) return [this, ...result];
    }

    return undefined;
  }

  isSelected(selectedConceptIds: string[]): boolean {
    return selectedConceptIds.includes(this.id);
  }

  /**
   * @param memory Is for speedup, because concepts can appear at many points in
   *               the tree this speeds up lookup a lot.
   */
  childIsSelected(
    selectedConceptIds: string[],
    memory: Map<string, boolean> = new Map(),
  ): boolean {
    if (memory.has(this.id)) return memory.get(this.id)!;

    for (const child of this.children) {
      if (
        child.isSelected(selectedConceptIds) ||
        child.childIsSelected(selectedConceptIds, memory)
      ) {
        memory.set(this.id, true);
        return true;
      }
    }

    memory.set(this.id, false);
    return false;
  }

  /**
   * Walk all children, can be used like `for (let child of root.walk()) { ... }`
   */
  *walk(): Generator<Concept> {
    yield this;
    for (const child of this.children) {
      yield* child.walk();
    }
  }
}

/**
 * Convert json data to Concept classes with correct tree structure
 */
export function createConceptTreeFromJson(json: TaxonomytreeInterface) {
  const concepts = json.concepts.map((data) => {
    return new Concept(Object.freeze(data)); // Freeze data to detect bugs during development
  });

  const id2concept: { [key: string]: Concept } = {};
  concepts.forEach((c) => (id2concept[c.id] = c));
  concepts.forEach((c) => {
    c.data.broader.forEach((parentId) => {
      id2concept[parentId]?.addChild(c);
    });
  });

  // Top level concepts can be specified explicitly
  // When relation is empty for a given taxonomy, the top level concepts are those that don't have a broader concept defined
  let roots;
  if (json.topLevelConcepts.length !== 0) {
    roots = json.topLevelConcepts.map((id) => id2concept[id]);
  } else {
    roots = concepts.filter((e) => e.isRoot());
  }

  roots.forEach((r) => r.sortChildren());
  Concept.sort(roots);

  return { roots, concepts };
}
