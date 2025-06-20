import { Component, Inject, OnInit, effect, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import {
  INTERFACE_ROUTE_MAPPING_TOKEN,
  InterfaceRouteMap,
} from 'src/app/config';
import { BackendService } from 'src/app/generated/backend.service';
import { ProjectsInterface } from 'src/app/generated/projects/projects.interface';
import { SpecificationService } from 'src/app/ui/specification/specification.service';
import { sortNullLast } from 'src/app/util/sort';
import {
  ExternalLink,
  IfcsDropdownComponent,
} from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { SortEvent, SharedModule } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { SpecificationCardSkeletonComponent } from '../../specification/specification-card-skeleton/specification-card-skeleton.component';
import { SkeletonModule } from 'primeng/skeleton';
import { SpecificationCardComponent } from '../../specification/specification-card/specification-card.component';
import { RouterLink } from '@angular/router';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { SearchInputComponent } from '../../general/search-input/search-input.component';
import { ButtonModule } from 'primeng/button';
import { MoreDropdownComponent } from '../../general/more-dropdown/more-dropdown.component';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  standalone: true,
  imports: [
    MoreDropdownComponent,
    ButtonModule,
    SearchInputComponent,
    OverlayPanelModule,
    SharedModule,
    RouterLink,
    IfcsDropdownComponent,
    SpecificationCardComponent,
    SkeletonModule,
    SpecificationCardSkeletonComponent,
    TableModule,
  ],
})
export class ProjectsComponent implements OnInit {
  projects?: ProjectsInterface;
  searchQuery = '';
  displayMode: DisplayMode =
    localStorage['sth_projects_display_mode'] ?? 'cards';
  addSpecQueryParams = signal<RouterLink['queryParams'] | null>(null);
  collapsedProjectIds = signal<string[]>([]);

  constructor(
    private backend: BackendService,
    private backendExtra: BackendExtraService,
    private specHelper: SpecificationService,
    public auth: AuthService,
    @Inject(INTERFACE_ROUTE_MAPPING_TOKEN) public routeMap: InterfaceRouteMap,
  ) {
    this.collapsedProjectIds.set(
      JSON.parse(localStorage.getItem('st_collapsedProjectIds') ?? '[]'),
    );

    /* Auto persist collapsedProjectIds to localStorage */
    effect(() => {
      localStorage.setItem(
        'st_collapsedProjectIds',
        JSON.stringify(this.collapsedProjectIds()),
      );
    });
  }

  async ngOnInit() {
    this.projects = await firstValueFrom(this.backend.getProjects());

    // Sort projects
    this.projects.sort((a, b) => sortNullLast(a.seqNr, b.seqNr));

    // Sort specs
    for (const project of this.projects) {
      project.specifications.sort((a, b) => sortNullLast(a.seqNr, b.seqNr));
    }
  }

  setDisplayMode(mode: DisplayMode) {
    this.displayMode = mode;
    localStorage['sth_projects_display_mode'] = mode;
  }

  /**
   * Return specifications from project that match searchQuery.
   */
  filteredSpecs(project: ProjectsInterface[0]) {
    return project.specifications.filter((s) => {
      if (this.searchQuery) {
        return (
          s._label_?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          this.specHelper
            .getSpecificationType(s)
            .toLowerCase()
            .includes(this.searchQuery.toLowerCase())
        );
      } else {
        return true;
      }
    });
  }

  /**
   * Put highlighted versions before others with the same seqNr, otherwise
   * maintain backend order.
   */
  orderedSpecs(
    specs: ProjectsInterface[number]['specifications'],
  ): ProjectsInterface[number]['specifications'] {
    return specs.sort((a, b) => {
      if (a.isHighlighted != b.isHighlighted && a.seqNr === b.seqNr) {
        return Number(b.isHighlighted) - Number(a.isHighlighted);
      } else {
        return 0;
      }
    });
  }

  uppercaseFirst(string: string): string {
    return string[0].toUpperCase() + string.slice(1);
  }

  createSpec(type: string, interfaceId: string) {
    this.backendExtra.createResource(
      type,
      interfaceId,
      this.addSpecQueryParams(),
    );
  }

  externalLinks(project: ProjectsInterface[0]): ExternalLink[] {
    const links: ExternalLink[] = [];

    if (this.auth.hasActiveRoleUser()) {
      links.push({
        label: 'Export to DCAT',
        url: `/api/v1/projects/${project._id_}?type=dcat&format=ttl`,
        iconClass: 'pi pi-download',
      });
    }

    return links;
  }

  sortTable(e: SortEvent) {
    if (!e.data) return;

    if (e.field == 'type') {
      e.data.sort(
        (a, b) =>
          (e.order ?? 1) *
          this.specHelper
            .getSpecificationType(a)
            .localeCompare(this.specHelper.getSpecificationType(b)),
      );
    } else {
      e.data.sort(
        (a, b) =>
          (e.order ?? 1) * a[e.field ?? ''].localeCompare(b[e.field ?? '']),
      );
    }
  }

  setAddSpecProject(projectId: string | null) {
    this.addSpecQueryParams.set({ projectId: projectId });
  }

  toggleCollapsed(projectId: string) {
    if (this.collapsedProjectIds().includes(projectId)) {
      this.collapsedProjectIds.set(
        this.collapsedProjectIds().filter((id) => id != projectId),
      );
    } else {
      this.collapsedProjectIds.set(
        this.collapsedProjectIds().concat(projectId),
      );
    }
  }

  toggleAllCollapsed() {
    if (this.collapsedProjectIds().length == this.projects?.length) {
      this.collapsedProjectIds.set([]);
    } else {
      this.collapsedProjectIds.set(this.projects?.map((p) => p._id_) ?? []);
    }
  }
}

export type DisplayMode = 'cards' | 'table';
