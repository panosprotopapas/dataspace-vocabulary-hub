import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, Params, RouterLink } from '@angular/router';
import { Paginator, PaginatorState, PaginatorModule } from 'primeng/paginator';
import { BackendService } from 'src/app/generated/backend.service';
import { IssuesInterface } from 'src/app/generated/issues/issues.interface';
import { ListIssue, IssuesService } from 'src/app/ui/issue/issues.service';
import { escapeHtmlChars } from 'src/app/util/html';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { assertUnreachable } from 'src/app/util/typescript-utility-types';
import { ButtonModule } from 'primeng/button';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { SearchInputComponent } from '../../general/search-input/search-input.component';
import { LabelPillComponent } from '../../label/label-pill/label-pill.component';

/**
 * Issues overview page
 */
@Component({
  selector: 'app-issues',
  templateUrl: './issues.component.html',
  styleUrls: ['./issues.component.scss'],
  standalone: true,
  imports: [
    SearchInputComponent,
    DropdownModule,
    ReactiveFormsModule,
    FormsModule,
    ButtonModule,
    RouterLink,
    PaginatorModule,
    LabelPillComponent,
  ],
})
export class IssuesComponent implements OnInit {
  @ViewChild('paginator') paginator: Paginator;

  searchQuery = '';

  filters = [
    { code: 'all', name: $localize`All` },

    { code: 'open', name: $localize`Open issues` },

    { code: 'my', name: $localize`My issues` },

    { code: 'my_org', name: $localize`My organisation's issues` },
  ] as const;
  filter: (typeof this.filters)[number] = this.filters[1];

  // This options property is here because of this issue: https://github.com/primefaces/primeng/issues/14407
  options: Array<(typeof this.filters)[number]>;

  sorts = [
    { code: 'created', name: $localize`Date created` },
    { code: 'last_comment', name: $localize`Last comment` },
  ];
  sort: (typeof this.sorts)[number] = this.sorts[0];

  issues?: IssuesInterface;

  rowsPerPage = 50;
  page = 0;

  constructor(
    private backend: BackendService,
    private route: ActivatedRoute,
    private router: Router,
    public issueHelper: IssuesService,
    public auth: AuthService,
  ) {}

  ngOnInit(): void {
    this.backend.getIssues().subscribe((issues) => {
      this.issues = issues;
    });

    this.route.queryParams.subscribe((params) => {
      this.searchQuery = params['searchQuery'] ?? '';

      this.filter =
        this.filters.find((f) => f.code == params['filter']) ?? this.filters[1];

      this.sort =
        this.sorts.find((f) => f.code == params['sort']) ?? this.sorts[0];

      if (params['page']) {
        this.page = parseInt(params['page']);
      }
    });

    // Initialized here because of this issue: https://github.com/primefaces/primeng/issues/14407
    this.options = this.filters.slice();
  }

  get filteredIssues(): ListIssue[] {
    if (!this.issues) return [];

    let issues: ListIssue[] = [];

    // Filter
    if (this.filter.code == 'open') {
      issues = this.issues.all.filter((issue) => issue.Is_32_open);
    } else if (this.filter.code == 'my_org') {
      issues = this.issues.myOrg;
    } else if (this.filter.code == 'my') {
      issues = this.issues.all.filter(
        // We use conversion to unknown to string here, because the generated type for Submitter is wrong
        // The API returns a string
        (i) => (i.Submitter as unknown as string) === this.auth.account().id,
      );
    } else if (this.filter.code == 'all') {
      issues = this.issues.all;
    } else {
      return assertUnreachable(this.filter);
    }

    // Prevent modifying original
    issues = issues.slice();

    // Search
    if (this.searchQuery) {
      issues = issues.filter((issue) => {
        /**
         * Every part of searchQuery must be present somewhere in issue
         */
        return (
          this.searchQuery
            .toLocaleLowerCase()
            .split(' ')
            .map(
              (part) =>
                ('#' + issue.IID).includes(part) ||
                issue.Title.toLocaleLowerCase().includes(part) ||
                issue.SubmitterLabel?.toLocaleLowerCase().includes(part) ||
                issue.ProjectLabel?.toLocaleLowerCase().includes(part) ||
                issue.Labels.some((label) =>
                  label.Label.toLocaleLowerCase().includes(part),
                ) ||
                (part.startsWith('assigned_to:') &&
                  issue.AssignedToLabel?.toLocaleLowerCase().includes(
                    part.slice('assigned_to:'.length),
                  )),
            )
            .filter((included) => !included).length === 0
        );
      });
    }

    // Sort
    if (this.sort.code == 'created') {
      issues = issues.sort(
        (a, b) =>
          new Date(b.Submitted).getTime() - new Date(a.Submitted).getTime(),
      );
    } else {
      issues = issues.sort(
        (a, b) =>
          new Date(this.issueHelper.lastChange(b)).getTime() -
          new Date(this.issueHelper.lastChange(a)).getTime(),
      );
    }

    return issues;
  }

  get paginatedIssues() {
    return this.filteredIssues.slice(
      this.page * this.rowsPerPage,
      (this.page + 1) * this.rowsPerPage,
    );
  }

  // Handle filter/sort/page changes
  queryChange(searchQuery: string) {
    this.navigate({ searchQuery, page: 0 });
  }
  filterChange(event: (typeof this.filters)[number]) {
    this.navigate({ filter: event.code, page: 0 });
  }
  sortChange(event: (typeof this.sorts)[number]) {
    this.navigate({ sort: event.code, page: 0 });
  }
  navigate(queryParams: Params) {
    // Save state in url to allow easy sharing
    this.router.navigate(['/issues'], {
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  onPageChange(event: PaginatorState) {
    this.navigate({ page: event.page });
  }

  /**
   * Mark ocurrence of `query` in `input` with <b> html tags.
   */
  highlight(input: string, query: string) {
    input = escapeHtmlChars(input);
    query = escapeHtmlChars(query);

    if (!query) return input;

    const index = input.toLowerCase().indexOf(query.toLowerCase());
    if (index == -1) return input;

    return `${input.slice(0, index)}<b>${input.slice(
      index,
      index + query.length,
    )}</b>${input.slice(index + query.length)}`;
  }

  clearFilters() {
    this.searchQuery = '';
    this.filter = this.filters[0];
  }
}
