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
import { BackendService } from 'src/app/generated/backend.service';
import { ConceptviewInterface } from 'src/app/generated/conceptview/conceptview.interface';
import { IssuesService } from 'src/app/ui/issue/issues.service';
import {
  CreateIssueEvent,
  IssueFormComponent,
} from '../../issue/issue-form/issue-form.component';
import { IssuesSmallListComponent } from '../../issue/issues-small-list/issues-small-list.component';
import { last } from 'src/app/util/array';
import { OrderByPipe } from '../../../shared_sth/pipes/order-by.pipe';
import { RouterLink } from '@angular/router';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { SharedModule } from 'primeng/api';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { NewissueInterface } from 'src/app/generated/newissue/newissue.interface';

type NewIssueBody = NewissueInterface['issueAbout'][0];

/**
 * Large pane showing all properties of an concept within a taxonomy.
 */
@Component({
  selector: 'app-concept-details',
  templateUrl: './concept-details.component.html',
  styleUrls: ['./concept-details.component.scss'],
  standalone: true,
  imports: [
    ButtonModule,
    OverlayPanelModule,
    SharedModule,
    MarkdownDirective,
    RouterLink,
    IssuesSmallListComponent,
    IssueFormComponent,
    OrderByPipe,
  ],
})
export class ConceptDetailsComponent implements OnChanges {
  @Input() path: string[]; // array of conceptIds
  @Input() taxonomyVersionId: string;
  @ViewChild('smallIssueList') smallIssueList: IssuesSmallListComponent;
  @Output() broaderClicked = new EventEmitter<string>();
  @Output() conceptClicked = new EventEmitter<string[]>();
  @Output() closeClicked = new EventEmitter();
  @Output() taxonomyVersionClicked = new EventEmitter<string>();
  concept?: ConceptviewInterface;
  loading = false;

  cutoff = 15; // start hiding broader/narrower when there are more then this
  cutoffShow = 10; // then show this many items. Use this to prevent a button for just a few items.
  expandBroader = false;
  expandNarrower = false;

  newIssue = false;
  submittingIssue = false;

  constructor(
    private backend: BackendService,
    private http: HttpClient,
    public issueHelper: IssuesService,
  ) {}

  get conceptId() {
    return last(this.path);
  }

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.conceptId != this.concept?._id_) {
      this.refresh();
    }
  }

  async refresh() {
    this.loading = true;

    const conceptJson = await firstValueFrom(
      this.backend.getConceptview(this.conceptId),
    );

    this.loading = false;

    this.concept = conceptJson;
    this.concept.Semantics.Broader.sort((a, b) =>
      a._view_.label.localeCompare(b._view_.label),
    );
    this.concept.Semantics.Narrower.sort((a, b) =>
      a._view_.label.localeCompare(b._view_.label),
    );
  }

  broader() {
    return this.slice(this.concept?.Semantics.Broader, this.expandBroader);
  }

  narrower() {
    return this.slice(this.concept?.Semantics.Narrower, this.expandNarrower);
  }

  private slice<T>(items: T[] | undefined, expand: boolean): T[] {
    if (!items) return [];

    if (items.length > this.cutoff && !expand) {
      return items.slice(0, this.cutoffShow);
    } else {
      return items;
    }
  }

  async onCreateIssue(event: CreateIssueEvent) {
    if (!this.concept) return;
    if (this.submittingIssue) return;

    this.submittingIssue = true;

    await firstValueFrom(
      this.http.post(
        `resource/Artefact/${this.concept.artefact._id_}/NewIssue/issueAbout`,
        <NewIssueBody>{
          title: event.title,
          request: event.body,
        },
      ),
    );

    await this.refresh();

    this.newIssue = false;
    this.submittingIssue = false;
  }

  childClicked(child: ConceptviewInterface['Semantics']['Narrower'][number]) {
    this.conceptClicked.emit([...this.path, child._id_]);
  }
  parentClicked(parent: ConceptviewInterface['Semantics']['Broader'][number]) {
    if (this.path[this.path.length - 2] == parent._id_) {
      this.conceptClicked.emit(this.path.slice(0, -1));
    }

    this.broaderClicked.emit(parent._id_);
  }
}
