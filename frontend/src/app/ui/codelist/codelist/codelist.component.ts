import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BackendService } from 'src/app/generated/backend.service';
import { CodelistInterface } from 'src/app/generated/codelist/codelist.interface';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { CreateDiscussionPostEvent } from '../../discussion-post/discussion-post-form/discussion-post-form.component';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { PathBreadcrumbComponent } from '../../general/path-breadcrumb/path-breadcrumb.component';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { TableModule } from 'primeng/table';
import { SearchInputComponent } from '../../general/search-input/search-input.component';
import { DiscussionPostListComponent } from '../../discussion-post/discussion-post-list/discussion-post-list.component';
import { CodelistEntriesComponent } from '../codelist-entries/codelist-entries.component';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { SharedModule } from 'primeng/api';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { ButtonModule } from 'primeng/button';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { TooltipModule } from 'primeng/tooltip';
import {
  createPaneId,
  Pane,
  paneToQueryString,
} from '../../canvas/canvas/Pane';
import { Detail, detailToQueryString } from '../../canvas/canvas/Detail';

@Component({
  selector: 'app-codelist',
  templateUrl: './codelist.component.html',
  styleUrls: ['./codelist.component.scss'],
  providers: [],
  standalone: true,
  imports: [
    TooltipModule,
    IfcsDropdownComponent,
    ButtonModule,
    OverlayPanelModule,
    SharedModule,
    MarkdownDirective,
    CodelistEntriesComponent,
    DiscussionPostListComponent,
    SearchInputComponent,
    TableModule,
    TypedTableRowDirective,
    RouterLink,
    PathBreadcrumbComponent,
  ],
})
export class CodelistComponent implements OnInit {
  constructor(
    private backend: BackendService,
    private route: ActivatedRoute,
    private router: Router,
    private recentlyViewed: RecentlyViewedService,
    public auth: AuthService,
    private http: HttpClient,
  ) {}

  codelist?: CodelistInterface;
  searchUsedByQuery = '';

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.backend.getCodelist(params['id']).subscribe((data) => {
        this.codelist = data;

        this.recentlyViewed.add({
          type: $localize`Codelist`,
          label: this.codelist._label_,
          url: `/codelist/${this.codelist!._id_}`,
        });
      });
    });
  }

  filteredUsedBy() {
    if (!this.codelist) return [];

    if (!this.searchUsedByQuery)
      return this.codelist.Used_32_by.Message_32_models;

    return this.codelist.Used_32_by.Message_32_models.filter((entry) =>
      entry.Used_32_by_32_element?._label_
        .toLocaleLowerCase()
        .includes(this.searchUsedByQuery.toLocaleLowerCase()),
    );
  }

  usedByClicked(
    element: CodelistInterface['Used_32_by']['Message_32_models'][0],
  ) {
    const paneId = createPaneId();
    const pane: Pane = {
      type: 'element_tree',
      rootElementId: element.Part_32_of_32_message._id_,
      primary: true,
      paneId,
    };
    const detail: Detail = {
      type: 'element',
      elementId: element._id_,
      paneId,
    };

    // Open message treeview
    this.router.navigate(
      ['/message-model-tree', element.Part_32_of_32_message._id_],
      {
        queryParams: {
          panes: paneToQueryString(pane),
          details: detailToQueryString(detail),
        },
      },
    );
  }

  async onCreateDiscussionPost(event: CreateDiscussionPostEvent) {
    if (!this.codelist) return;

    await firstValueFrom(
      this.http.post(
        `resource/Artefact/${this.codelist.Review._id_}/NewDiscussionPost/dpAbout`,
        {
          comment: event.body,
        },
      ),
    );

    await this.ngOnInit();
  }

  async onCreateReply() {
    await this.ngOnInit();
  }
}
