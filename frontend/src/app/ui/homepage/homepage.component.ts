import { Component, OnInit } from '@angular/core';
import { BackendService } from 'src/app/generated/backend.service';
import { ProjectsInterface } from 'src/app/generated/projects/projects.interface';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { environment } from 'src/environments/environment';
import { RouterLink } from '@angular/router';
import { SpecificationCardSkeletonComponent } from '../specification/specification-card-skeleton/specification-card-skeleton.component';
import { SpecificationCardComponent } from '../specification/specification-card/specification-card.component';
import { HSliderComponent } from '../general/h-slider/h-slider.component';
import { MarkdownDirective } from '../../shared_sth/directives/markdown.directive';

const NUM_SPECS = 9; // Show this many specs on homepage

type Specifications = ProjectsInterface[0]['specifications'];
type Specification = Specifications[0];

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.scss'],
  standalone: true,
  imports: [
    MarkdownDirective,
    HSliderComponent,
    SpecificationCardComponent,
    SpecificationCardSkeletonComponent,
    RouterLink,
  ],
})
export class HomepageComponent implements OnInit {
  specs: Specifications = [];
  content: string = environment.variables.introText;

  constructor(
    private backend: BackendService,
    public recentlyViewed: RecentlyViewedService,
  ) {}

  ngOnInit(): void {
    this.backend.getProjects().subscribe((projects) => {
      this.specs = projects

        .map((project) =>
          project.specifications.map((spec) => ({ spec, project })),
        )
        .flat()
        .sort((a, b) => {
          // Sort by highlighted first
          if (a.spec.isHighlighted != b.spec.isHighlighted) {
            return Number(b.spec.isHighlighted) - Number(a.spec.isHighlighted);
          }
          // Spec seqNr second
          else if (a.spec.seqNr != b.spec.seqNr) {
            if (a.spec.seqNr === null) return 1;
            if (b.spec.seqNr === null) return -1;
            return a.spec.seqNr - b.spec.seqNr;
          }
          // Project seqNr third
          else if (a.project.seqNr != b.project.seqNr) {
            if (a.project.seqNr === null) return 1;
            if (b.project.seqNr === null) return -1;
            return a.project.seqNr - b.project.seqNr;
          }
          // Fall back to last publication date
          else {
            return this.lastPublicationDate(a.spec) >
              this.lastPublicationDate(b.spec)
              ? -1
              : 1;
          }
        })
        .map((a) => a.spec)
        .slice(0, NUM_SPECS);
    });
  }

  /**
   * Returns the last publication date of a published version of a specifications
   */
  lastPublicationDate(s: Specification): Date {
    const dates = s.versions
      .filter((v) => v.isPublished)
      .map((v) => new Date(v.publicationDate));

    return dates.reduce(
      (prev, cur, _index, _arr) => (prev > cur ? prev : cur),
      new Date(0),
    );
  }
}
