import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CanvasComponent } from '../../canvas/canvas/canvas.component';
import { WizardBarComponent } from '../wizard-bar/wizard-bar.component';

/**
 * Step 2 in the message model wizard, add elements based on ontology, then edit their
 * details.
 */
@Component({
  selector: 'app-wizard-message-treeview',
  templateUrl: './wizard-message-treeview.component.html',
  styleUrls: ['./wizard-message-treeview.component.scss'],
  standalone: true,
  imports: [WizardBarComponent, CanvasComponent],
})
export class WizardMessageTreeviewComponent implements OnInit {
  messageId = signal<string | undefined>(undefined);

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    /* Subscribe to changes in route (url) */
    this.route.params.subscribe((params) => {
      const messageId: string | undefined = params['messageId'];

      if (!messageId) return;

      this.messageId.set(messageId);
    });
  }
}
