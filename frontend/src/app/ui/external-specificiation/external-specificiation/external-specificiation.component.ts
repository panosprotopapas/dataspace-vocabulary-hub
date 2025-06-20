import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BackendService } from 'src/app/generated/backend.service';
import { ExternalSpecificationInterface } from 'src/app/generated/external-specification/external-specification.interface';
import { SpecificationService } from 'src/app/ui/specification/specification.service';
import { serviceOrigin } from 'src/app/shared_sth/globals';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { SpecAcknowledgementsComponent } from '../../specification/spec-acknowledgements/spec-acknowledgements.component';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { AccordionModule } from 'primeng/accordion';
import { SpecRelatedDocumentsComponent } from '../../specification/spec-related-documents/spec-related-documents.component';
import { TabViewModule } from 'primeng/tabview';
import { FileObjectViewComponent } from '../../general/file-object-view/file-object-view.component';
import { SpecOverviewLinkDirective } from '../../specification/spec-overview-link.directive';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { SharedModule } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { SpecHeaderComponent } from '../../specification/spec-header/spec-header.component';

@Component({
  selector: 'app-external-specificiation',
  templateUrl: './external-specificiation.component.html',
  styleUrls: ['./external-specificiation.component.scss'],
  standalone: true,
  imports: [
    SpecHeaderComponent,
    IfcsDropdownComponent,
    TableModule,
    SharedModule,
    TypedTableRowDirective,
    SpecOverviewLinkDirective,
    FileObjectViewComponent,
    TabViewModule,
    SpecRelatedDocumentsComponent,
    AccordionModule,
    MarkdownDirective,
    SpecAcknowledgementsComponent,
  ],
})
export class ExternalSpecificationComponent implements OnInit {
  serviceOrigin = serviceOrigin;
  spec?: ExternalSpecificationInterface;

  constructor(
    private route: ActivatedRoute,
    private backend: BackendService,
    public specHelper: SpecificationService,
    private auth: AuthService,
    public recentlyViewed: RecentlyViewedService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const id = params['id'];

      if (this.spec?._id_ != id) {
        this.backend.getExternalSpecification(id).subscribe((standard) => {
          this.spec = standard;

          this.recentlyViewed.add({
            type: $localize`External specification`,
            label: this.spec._label_,
          });
        });
      }
    });
  }

  getVersions(spec: ExternalSpecificationInterface) {
    if (
      this.auth.isAccessible('Edit_32_external_32_specification') ||
      this.auth.hasActiveRoleReviewer()
    ) {
      return spec.Versions;
    }

    return spec.Versions.filter((version) => version.Published);
  }
}
