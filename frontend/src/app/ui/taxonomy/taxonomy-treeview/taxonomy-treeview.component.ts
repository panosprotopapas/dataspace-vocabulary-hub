import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConceptTreeComponent } from '../concept-tree/concept-tree.component';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { TaxonomytreeInterface } from 'src/app/ui/taxonomy/taxonomy.model';
import { ConceptDetailsComponent } from '../concept-details/concept-details.component';
import { CanvasComponent } from '../../canvas/canvas/canvas.component';

/**
 * Page showing canvas with taxonomy treeview
 */
@Component({
  selector: 'app-taxonomy-treeview',
  templateUrl: './taxonomy-treeview.component.html',
  styleUrls: ['./taxonomy-treeview.component.scss'],
  standalone: true,
  imports: [ConceptTreeComponent, ConceptDetailsComponent, CanvasComponent],
})
export class TaxonomyTreeviewComponent implements OnInit {
  @ViewChild('primaryTree') primaryTree: ConceptTreeComponent;

  taxonomyVersionId?: string;

  constructor(
    private route: ActivatedRoute,
    private recentlyViewed: RecentlyViewedService,
  ) {}

  ngOnInit(): void {
    /* Subscribe to changes in route (url) */
    this.route.params.subscribe((params) => {
      const taxonomyVersionId = params['taxonomyVersionId'];

      if (!taxonomyVersionId) return;

      this.taxonomyVersionId = taxonomyVersionId;
    });
  }

  onTaxonomyLoaded(taxonomyTree: TaxonomytreeInterface) {
    this.recentlyViewed.add({
      type: $localize`Taxonomy treeview`,
      label: taxonomyTree.taxonomy.name + ' v' + taxonomyTree.versionId,
      url: `/taxonomy/treeview/${this.taxonomyVersionId}`,
    });
  }
}
