/**
 * A detailed view of something selected in a pane. For example, the
 * element editor for a message treeview.
 */
export type Detail = {
  /**
   * The id of the pane this detail belongs to. Is used to show details next to
   * the correct pane.
   */
  paneId: string;
} & (
  | {
      type: 'element'; // Part of message
      elementId: string;
    }
  | {
      type: 'concept'; // Part of taxonomy
      path: string[];
    }
);

export function detailToQueryString(detail: Detail): string {
  let parts: string[] = [];

  if (detail.type == 'element') {
    parts = [detail.type, detail.elementId, detail.paneId];
  } else if (detail.type == 'concept') {
    parts = [detail.type, detail.path.join('|'), detail.paneId];
  } else {
    console.error('Unknown detail type', detail);
  }

  return parts.join(':');
}

export function queryStringToDetail(string: string): Detail | null {
  const [type, id, paneId] = string.split(':');

  if (type == 'element') {
    return {
      type,
      paneId,
      elementId: id,
    };
  } else if (type == 'concept') {
    return {
      type,
      paneId,
      path: id.split('|'),
    };
  } else {
    console.error(`Unknown detail type: ${type}`);
  }

  return null;
}
