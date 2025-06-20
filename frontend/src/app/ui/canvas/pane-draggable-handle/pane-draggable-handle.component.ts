import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-pane-draggable-handle',
  standalone: true,
  imports: [ButtonModule],
  templateUrl: './pane-draggable-handle.component.html',
  styleUrl: './pane-draggable-handle.component.scss',
})
export class PaneDraggableHandleComponent {
  paneMakeDraggable(e: PointerEvent) {
    e.target?.dispatchEvent(
      new Event('st_pane_make_draggable', { bubbles: true }),
    );
  }

  paneClearDraggable(e: PointerEvent) {
    e.target?.dispatchEvent(
      new Event('st_pane_clear_draggable', { bubbles: true }),
    );
  }
}
