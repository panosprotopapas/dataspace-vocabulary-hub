import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { CanvasComponent } from '../../canvas/canvas/canvas.component';

/**
 * Show the treeview for editing a single messageModel specification
 */
@Component({
  selector: 'app-message-model-treeview',
  templateUrl: './message-model-treeview.component.html',
  styleUrls: ['./message-model-treeview.component.scss'],
  standalone: true,
  imports: [CanvasComponent],
})
export class MessageModelTreeviewComponent implements OnInit {
  messageId = signal<string | undefined>(undefined);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recentlyViewed: RecentlyViewedService,
  ) {}

  ngOnInit(): void {
    /* Subscribe to changes in route (url) */

    this.route.params.subscribe((params) => {
      const messageId: string | undefined = params['messageId'];

      if (!messageId) return;

      this.messageId.set(messageId);
    });
  }

  messageModelLoaded(label: string) {
    this.recentlyViewed.add({
      type: $localize`Message treeview`,
      label: label,
      url: `/message-model-tree/${this.messageId()!}`,
    });
  }
}
