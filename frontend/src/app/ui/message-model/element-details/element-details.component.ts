import { HttpClient } from '@angular/common/http';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ElementInterface } from 'src/app/generated/element/element.interface';
import { IssuesService } from 'src/app/ui/issue/issues.service';
import { BackendService } from 'src/app/generated/backend.service';
import {
  CreateIssueEvent,
  IssueFormComponent,
} from '../../issue/issue-form/issue-form.component';
import { IssuesSmallListComponent } from '../../issue/issues-small-list/issues-small-list.component';
import { getLocalName } from 'src/app/util/namespaces';
import { KeysWithType } from 'src/app/util/typescript-utility-types';
import { CreateDiscussionPostEvent } from '../../discussion-post/discussion-post-form/discussion-post-form.component';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import {
  CreateDiscussionReplyEvent,
  DiscussionPostListComponent,
} from '../../discussion-post/discussion-post-list/discussion-post-list.component';
import { OrderByPipe } from '../../../shared_sth/pipes/order-by.pipe';
import { ButtonModule } from 'primeng/button';
import { CodeExampleComponent } from '../../general/code-example/code-example.component';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { RouterLink } from '@angular/router';
import { CodelistExpandableComponent } from '../../codelist/codelist-expandable/codelist-expandable.component';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { TooltipModule } from 'primeng/tooltip';
import { PathBreadcrumbComponent } from '../../general/path-breadcrumb/path-breadcrumb.component';
import { NewissueInterface } from 'src/app/generated/newissue/newissue.interface';

type NewIssueBody = NewissueInterface['issueAbout'][0];

/**
 * Large pane showing all properties of an element within a message model.
 */
@Component({
  selector: 'app-element-details',
  templateUrl: './element-details.component.html',
  styleUrls: ['./element-details.component.scss'],
  standalone: true,
  imports: [
    PathBreadcrumbComponent,
    TooltipModule,
    MarkdownDirective,
    CodelistExpandableComponent,
    RouterLink,
    IfcsDropdownComponent,
    CodeExampleComponent,
    IssuesSmallListComponent,
    ButtonModule,
    IssueFormComponent,
    DiscussionPostListComponent,
    OrderByPipe,
  ],
})
export class ElementDetailsComponent implements OnChanges {
  @Input({ required: true }) elementId: string;
  @ViewChild('smallIssueList') smallIssueList: IssuesSmallListComponent;
  @Output() elementMappingClicked =
    new EventEmitter<ElementMappingClickedEvent>();
  @Output() treeShouldRefresh = new EventEmitter();
  @Output() classUriClicked = new EventEmitter();
  @Output() closeClicked = new EventEmitter();

  element?: ElementInterface;
  loading = false;

  newIssue = false;
  submittingIssue = false;

  // newDiscussionPost = false;
  submittingDiscussionPost = false;

  // newReplyOn: string | undefined;
  submittingReply = false;

  constructor(
    private backend: BackendService,
    private http: HttpClient,
    public issueHelper: IssuesService,
    public auth: AuthService,
  ) {}

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.elementId != this.element?._id_) {
      this.refresh();
    }
  }

  async refresh() {
    this.loading = true;

    const elementJson = await firstValueFrom(
      this.backend.getElement(this.elementId, { params: {} }),
    );

    this.element = elementJson;

    this.loading = false;
  }

  emitElementMapping(elementMapping: ElementInterface['mapping'][0]) {
    if (!this.element) return;

    this.elementMappingClicked.emit({
      srcElement: this.element,
      elementMapping,
    });
  }

  async onCreateIssue(event: CreateIssueEvent) {
    if (!this.element) return;
    if (this.submittingIssue) return;

    this.submittingIssue = true;

    await firstValueFrom(
      this.http.post(
        `resource/Artefact/${this.element.artefact._id_}/NewIssue/issueAbout`,
        <NewIssueBody>{
          title: event.title,
          request: event.body,
        },
      ),
    );

    await this.refresh();

    this.newIssue = false;
    this.submittingIssue = false;

    await this.treeShouldRefresh.emit();
  }

  async onCreateDiscussionPost(event: CreateDiscussionPostEvent) {
    if (!this.element) return;

    await firstValueFrom(
      this.http.post(
        `resource/Artefact/${this.element.review._id_}/NewDiscussionPost/dpAbout`,
        {
          comment: event.body,
        },
      ),
    );

    await this.refresh();

    await this.treeShouldRefresh.emit();
  }

  async onCreateReply(_event: CreateDiscussionReplyEvent) {
    if (!this.element) return;

    await this.refresh();

    await this.treeShouldRefresh.emit();
  }

  /**
   * A list of simple values in element.Semantics we want displayed
   */
  get valueContraintsToShow(): {
    key: KeysWithType<ElementInterface['Semantics'], number | string>;
    label: string;
  }[] {
    return [
      {
        label: $localize`Fixed value`,
        key: 'Fixed_32_value',
      },
      {
        label: $localize`Minimum inclusive value`,
        key: 'minInclusive',
      },
      {
        label: $localize`Maximum inclusive value`,
        key: 'maxInclusive',
      },
      {
        label: $localize`Minimum exclusive value`,
        key: 'minExclusive',
      },
      {
        label: $localize`Maximum exclusive value`,
        key: 'maxExclusive',
      },
      {
        label: $localize`Max total digits`,
        key: 'totalDigits',
      },
      {
        label: $localize`Max fraction digits`,
        key: 'fractionDigits',
      },
      {
        label: $localize`Minimum length`,
        key: 'minLength',
      },
      {
        label: $localize`Maximum length`,
        key: 'maxLength',
      },
      {
        label: $localize`Exact length`,
        key: 'exactLength',
      },
      {
        label: $localize`Text pattern (regex)`,
        key: 'textPattern',
      },
    ];
  }

  getLocalName = getLocalName;
}

export interface ElementMappingClickedEvent {
  srcElement: ElementInterface;
  elementMapping: ElementInterface['mapping'][0];
}
