import { generateShortId } from 'src/app/util/string';

/**
 * A Pane is a single "item" on the canvas, i.e. message spec treeview.
 */
export type Pane = {
  /**
   * Short string identifying this pane uniquely within this canvas.
   *
   * Used as key for angular to make moving panes more effecient,
   * and without losing state.
   * Also used to match details to panes.
   */
  paneId: string;
} & (
  | {
      type: 'element_tree'; // Message
      rootElementId: string;
      primary: boolean;
    }
  | {
      type: 'concept_tree'; // Taxonomy
      taxonomyVersionId: string;
      primary: boolean;
    }
  | {
      type: 'imported_ontologies';
      rootElementId: string;
    }
  | {
      type: 'ontology_tree';
      ontologyVersionId: string;
    }
);

export function paneToQueryString(pane: Pane): string {
  let parts: string[] = [];

  if (pane.type == 'element_tree') {
    parts = [pane.type, pane.rootElementId, pane.paneId];
    if (pane.primary) {
      parts.push('primary');
    }
  } else if (pane.type == 'concept_tree') {
    parts = [pane.type, pane.taxonomyVersionId, pane.paneId];
    if (pane.primary) {
      parts.push('primary');
    }
  } else if (pane.type == 'imported_ontologies') {
    parts = [pane.type, pane.rootElementId, pane.paneId];
  } else if (pane.type == 'ontology_tree') {
    parts = [pane.type, pane.ontologyVersionId, pane.paneId];
  } else {
    console.error('Unknown pane type', pane);
  }

  return parts.join(':');
}

export function queryStringToPane(string: string): Pane | null {
  const [type, id, paneId, extra1] = string.split(':');

  if (type == 'element_tree') {
    return {
      type: 'element_tree',
      rootElementId: id,
      paneId,
      primary: extra1 == 'primary',
    };
  } else if (type == 'imported_ontologies') {
    return {
      type: 'imported_ontologies',
      rootElementId: id,
      paneId,
    };
  } else if (type == 'ontology_tree') {
    return {
      type: 'ontology_tree',
      ontologyVersionId: id,
      paneId,
    };
  } else if (type == 'concept_tree') {
    return {
      type: 'concept_tree',
      taxonomyVersionId: id,
      paneId,
      primary: extra1 == 'primary',
    };
  } else {
    console.error(`Unknown pane type: ${type}`);
  }

  return null;
}

export function createPaneId() {
  return generateShortId();
}
