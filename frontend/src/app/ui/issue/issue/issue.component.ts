import { HttpClient } from '@angular/common/http';
import {
  Component,
  ElementRef,
  OnInit,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { BackendService } from 'src/app/generated/backend.service';
import { IssuesService, SingleIssue } from 'src/app/ui/issue/issues.service';
import { waitFrame } from 'src/app/util/promise';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import {
  CardIssue,
  IssueCardComponent,
} from '../issue-card/issue-card.component';
import { ButtonModule } from 'primeng/button';
import { CkeditorComponent } from '../../general/ckeditor/ckeditor.component';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { LabelPillComponent } from '../../label/label-pill/label-pill.component';

@Component({
  selector: 'app-issue',
  templateUrl: './issue.component.html',
  styleUrls: ['./issue.component.scss'],
  standalone: true,
  imports: [
    IssueCardComponent,
    IfcsDropdownComponent,
    CkeditorComponent,
    ButtonModule,
    LabelPillComponent,
  ],
})
export class IssueComponent implements OnInit {
  @ViewChildren('comment', { read: ElementRef }) comments: QueryList<
    ElementRef<HTMLElement>
  >;

  issue?: SingleIssue;
  top: CardIssue;
  solution: CardIssue;
  reply: CardIssue;
  discussion: CardIssue[] = [];

  newComment = ``;
  submittingComment = false;

  constructor(
    private backend: BackendService,
    private route: ActivatedRoute,
    private http: HttpClient,
    public issueHelper: IssuesService,
    public el: ElementRef<HTMLElement>,
    private recentlyViewed: RecentlyViewedService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.refresh(params['id']);
      }
    });
  }

  refresh(id: string | undefined = this.issue?._id_): Promise<void> {
    if (!id) return Promise.resolve();

    return new Promise((resolve) => {
      this.backend
        .getIssue(id, {
          params: { metaData: true, navIfc: true },
        })
        .subscribe((issue) => {
          this.issue = issue;

          // Cache values to prevent constant re-rendering
          this.top = this.convertTopToCardIssue(issue);
          this.solution = this.convertSolutionToCardIssue(issue);
          this.reply = this.convertReplyToCardIssue(issue);
          this.discussion = this.convertDiscussionToCardIssues(issue);

          resolve();

          this.recentlyViewed.add({
            type: $localize`Issue`,
            label: this.issue._label_,
            url: `/issue/${this.issue._id_}`,
          });
        });
    });
  }

  private convertTopToCardIssue(issue: SingleIssue): CardIssue {
    return {
      issueId: issue._view_.id,
      submitter: { displayName: issue.Submitter?._label_ },
      dateSubmitted: issue.Date_32_submitted,
      title: issue._view_.title,
      references:
        issue.References.length > 0
          ? issue.References.map((ref) => ({
              label: `${issue.Project?._label_}/${ref._label_}`,
              resource: ref,
            }))
          : // No references, just show project
            [{ label: issue.Project?._label_ }],
      body: {
        label: 'Request',
        body: issue.Request,
      },
      supportedBy: issue.SupportedBy,
      labels: issue.Labels.slice(1) // don't add first label at top, it's shown on right
        .map((l) => l._label_),
      attachments: issue.Attachments,
    };
  }
  private convertSolutionToCardIssue(issue: SingleIssue): CardIssue {
    return {
      issueId: issue._view_.id,
      submitter: { displayName: 'Staff' },
      body: {
        body: issue.Solution,
      },
      type: 'Solution',
    };
  }

  private convertReplyToCardIssue(issue: SingleIssue): CardIssue {
    return {
      issueId: issue._view_.id,
      submitter: { displayName: 'Staff' },
      body: {
        body: issue.Reply,
      },
    };
  }
  private convertDiscussionToCardIssues(issue: SingleIssue): CardIssue[] {
    return issue.Discussion.slice()
      .sort((a, b) => new Date(a.Date).getTime() - new Date(b.Date).getTime())
      .map((comment) => ({
        issueId: issue._view_.id,
        submitter: { displayName: comment.By._label_ },
        dateSubmitted: comment.Date,
        body: { body: comment.Comment },
      }));
  }

  viewSolution() {
    if (!this.issue) return;

    if (this.issue.Solution) {
      this.el.nativeElement
        ?.querySelector('.solution')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  async submitComment() {
    if (this.submittingComment) return;
    this.submittingComment = true;

    await firstValueFrom(
      this.http.patch(`resource/Issue/${this.issue?._id_}/Issue`, [
        {
          op: 'replace',
          path: '/Reply',
          value: this.newComment,
        },
      ]),
    );

    this.newComment = '';

    await this.refresh();

    this.submittingComment = false;

    await waitFrame();
    this.comments.last.nativeElement?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }
}
