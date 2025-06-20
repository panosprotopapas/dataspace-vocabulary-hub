import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { CanvasComponent } from '../../canvas/canvas/canvas.component';
import { OntologyTreeComponent } from '../ontology-tree/ontology-tree.component';
import { OntologyversionInterface } from 'src/app/generated/ontologyversion/ontologyversion.interface';

/**
 * Page showing canvas with ontology treeview
 */
@Component({
  selector: 'app-ontology-treeview',
  templateUrl: './ontology-treeview.component.html',
  styleUrls: ['./ontology-treeview.component.scss'],
  standalone: true,
  imports: [CanvasComponent],
})
export class OntologyTreeviewComponent implements OnInit {
  @ViewChild('primaryTree') primaryTree: OntologyTreeComponent;

  ontologyVersionId?: string;

  constructor(
    private route: ActivatedRoute,
    private recentlyViewed: RecentlyViewedService,
  ) {}

  ngOnInit(): void {
    /* Subscribe to changes in route (url) */
    this.route.params.subscribe((params) => {
      const ontologyVersionId = params['ontologyVersionId'];

      if (!ontologyVersionId) return;

      this.ontologyVersionId = ontologyVersionId;
    });
  }

  onOntologyLoaded(ontologyTree: OntologyversionInterface) {
    this.recentlyViewed.add({
      type: $localize`Ontology treeview`,
      label: ontologyTree._label_,
      url: `/ontology/treeview/${this.ontologyVersionId}`,
    });
  }
}
