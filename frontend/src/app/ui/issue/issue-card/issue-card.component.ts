import { Component, Input } from '@angular/core';
import { IssuesService, SingleIssue } from 'src/app/ui/issue/issues.service';
import { IfcsService } from 'src/app/shared_sth/services/ifcs.service';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { PathBreadcrumbComponent } from '../../general/path-breadcrumb/path-breadcrumb.component';
import { FileObjectViewComponent } from '../../general/file-object-view/file-object-view.component';

export interface CardIssue {
  issueId: string;
  submitter: { displayName: string };
  dateSubmitted?: string;
  title?: string;
  references?: { label: string; resource?: SingleIssue['References'][0] }[];
  body: { label?: string; body: string };
  supportedBy?: SingleIssue['SupportedBy'];
  labels?: string[];
  type?: string;
  attachments?: SingleIssue['Attachments'];
}

/**
 * Show a box with a single issue/comment
 */
@Component({
  selector: 'app-issue-card',
  templateUrl: './issue-card.component.html',
  styleUrls: ['./issue-card.component.scss'],
  standalone: true,
  imports: [
    PathBreadcrumbComponent,
    MarkdownDirective,
    FileObjectViewComponent,
  ],
})
export class IssueCardComponent {
  @Input() issue: CardIssue;

  constructor(
    public issueHelper: IssuesService,
    private ifcs: IfcsService,
  ) {}

  getMeta() {
    return [
      '#' + this.issue.issueId,
      this.issue.submitter.displayName,
      this.issue.dateSubmitted,
      ...(this.issue.labels ?? []),
    ].filter((x) => !!x);
  }

  refClicked(ref: SingleIssue['References'][0] | undefined) {
    if (!ref) return;

    this.ifcs.navigateToPrimaryIfc(
      ref.aboutCodelist ??
        ref.aboutElement ??
        ref.aboutSkosConcept ??
        ref.aboutSpecVersion ??
        ref.aboutSpecification,
    );
  }
}
