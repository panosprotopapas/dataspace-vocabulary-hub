import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BackendService } from 'src/app/generated/backend.service';
import { OntologyModelInterface } from 'src/app/generated/ontology-model/ontology-model.interface';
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
import { ButtonModule } from 'primeng/button';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { SharedModule } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { SpecHeaderComponent } from '../../specification/spec-header/spec-header.component';

@Component({
  selector: 'app-ontology',
  templateUrl: './ontology.component.html',
  styleUrls: ['./ontology.component.scss'],
  standalone: true,
  imports: [
    SpecHeaderComponent,
    IfcsDropdownComponent,
    TableModule,
    SharedModule,
    TypedTableRowDirective,
    ButtonModule,
    FileObjectViewComponent,
    SpecOverviewLinkDirective,
    TabViewModule,
    SpecRelatedDocumentsComponent,
    AccordionModule,
    MarkdownDirective,
    RouterLink,
    SpecAcknowledgementsComponent,
  ],
})
export class OntologyComponent implements OnInit {
  serviceOrigin = serviceOrigin;
  ontology?: OntologyModelInterface;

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

      if (this.ontology?._id_ != id) {
        this.backend.getOntologyModel(id).subscribe((ontology) => {
          this.ontology = ontology;

          this.recentlyViewed.add({
            type: $localize`Ontology`,
            label: this.ontology._label_,
          });
        });
      }
    });
  }

  getVersions(spec: OntologyModelInterface) {
    if (
      this.auth.isAccessible('Edit_32_ontology_32_model') ||
      this.auth.hasActiveRoleReviewer()
    ) {
      return spec.Versions;
    }

    return spec.Versions.filter((version) => version.Published);
  }
}
