import { Injectable } from '@angular/core';
import { ConceptviewInterface } from '../../generated/conceptview/conceptview.interface';
import { ElementInterface } from '../../generated/element/element.interface';
import { IssueInterface } from '../../generated/issue/issue.interface';
import { IssuesInterface } from '../../generated/issues/issues.interface';

export type ListIssue = IssuesInterface['all'][0] | IssuesInterface['myOrg'][0];

export type SingleIssue = IssueInterface;

export type Issue =
  | ListIssue
  | SingleIssue
  | ConceptviewInterface['artefact']['issues'][0]
  | ElementInterface['artefact']['issues'][0];

/**
 * Methods to help work with the json structures for issues in it's various forms.
 */
@Injectable({ providedIn: 'root' })
export class IssuesService {
  getStatusImage(issue: Issue) {
    let open = true;

    if ('Open' in issue) {
      open = issue.Open;
    } else if ('Is_32_open' in issue) {
      open = issue.Is_32_open;
    } else if ('IsOpen' in issue) {
      open = issue.IsOpen;
    }

    return open
      ? 'assets/images/issue/open.svg'
      : 'assets/images/issue/closed.svg';
  }

  lastChange(issue: ListIssue) {
    return issue.Last_32_comment ? issue.Last_32_comment : issue.Submitted;
  }

  /**
   * Convert submitter email to max three letter alias.
   * Example: 'bert.heuvel@exmaple.com' => 'BH'
   */
  shortSubmitterName(email: string | undefined) {
    if (!email) return '';
    return email
      .split('@')[0]
      ?.split(/[\._\- ]/g)
      ?.map((part) => part.slice(0, 1))
      .join('')
      .slice(0, 3)
      .toLocaleUpperCase();
  }
}
