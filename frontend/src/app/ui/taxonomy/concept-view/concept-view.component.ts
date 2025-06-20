import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConceptDetailsComponent } from '../concept-details/concept-details.component';

@Component({
  selector: 'app-concept-view',
  templateUrl: './concept-view.component.html',
  styleUrls: ['./concept-view.component.scss'],
  standalone: true,
  imports: [ConceptDetailsComponent],
})
export class ConceptViewComponent implements OnInit {
  constructor(private route: ActivatedRoute) {}

  conceptId?: string;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.conceptId = params['id'];
    });
  }
}
