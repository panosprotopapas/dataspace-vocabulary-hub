import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

/**
 * Redirect from _ifcs_ elementId link to message-model-tree/:messageId URL
 */
@Component({
  selector: 'app-treeview-redirect',
  templateUrl: './treeview-redirect.component.html',
  styleUrls: ['./treeview-redirect.component.scss'],
  standalone: true,
})
export class TreeviewRedirectComponent implements OnInit {
  error: '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const elementId = params['elementId'];

      if (elementId) {
        this.router.navigate(['/message-model-tree', elementId], {
          queryParams: { showElems: elementId },
          replaceUrl: true,
        });
      }
    });
  }
}
