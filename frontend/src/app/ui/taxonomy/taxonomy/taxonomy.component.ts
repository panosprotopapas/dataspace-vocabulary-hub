import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BackendService } from 'src/app/generated/backend.service';
import { TaxonomyInterface } from 'src/app/generated/taxonomy/taxonomy.interface';
import { SpecificationService } from 'src/app/ui/specification/specification.service';
import { serviceOrigin } from 'src/app/shared_sth/globals';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { SpecAcknowledgementsComponent } from '../../specification/spec-acknowledgements/spec-acknowledgements.component';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { AccordionModule } from 'primeng/accordion';
import { SpecRelatedDocumentsComponent } from '../../specification/spec-related-documents/spec-related-documents.component';
import { TabViewModule } from 'primeng/tabview';
import { SpecOverviewLinkDirective } from '../../specification/spec-overview-link.directive';
import { FileObjectViewComponent } from '../../general/file-object-view/file-object-view.component';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { SharedModule } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { SpecHeaderComponent } from '../../specification/spec-header/spec-header.component';

@Component({
  selector: 'app-taxonomy',
  templateUrl: './taxonomy.component.html',
  styleUrls: ['./taxonomy.component.scss'],
  standalone: true,
  imports: [
    SpecHeaderComponent,
    IfcsDropdownComponent,
    TableModule,
    SharedModule,
    TypedTableRowDirective,
    RouterLink,
    FileObjectViewComponent,
    SpecOverviewLinkDirective,
    TabViewModule,
    SpecRelatedDocumentsComponent,
    AccordionModule,
    MarkdownDirective,
    SpecAcknowledgementsComponent,
  ],
})
export class TaxonomyComponent implements OnInit {
  serviceOrigin = serviceOrigin;
  taxonomy?: TaxonomyInterface;

  constructor(
    private route: ActivatedRoute,
    private backend: BackendService,
    public specHelper: SpecificationService,
    public auth: AuthService,
    public recentlyViewed: RecentlyViewedService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const id = params['id'];

      if (this.taxonomy?._id_ != id) {
        this.backend.getTaxonomy(id).subscribe((taxonomy) => {
          this.taxonomy = taxonomy;

          this.recentlyViewed.add({
            type: $localize`Taxonomy`,
            label: this.taxonomy._label_,
          });
        });
      }
    });
  }

  getVersions(spec: TaxonomyInterface) {
    if (
      this.auth.isAccessible('Edit_32_Taxonomy') ||
      this.auth.hasActiveRoleReviewer()
    ) {
      return spec.Versions;
    }

    return spec.Versions.filter((version) => version.Published);
  }
}
