import { Component, EventEmitter, HostListener, Output } from '@angular/core';

/**
 * Area that allows horizontal mouse dragging, and sends all drag changes up
 * the tree via `dragChange` events.
 */
@Component({
  selector: 'app-h-drag-btn',
  templateUrl: './h-drag-btn.component.html',
  styleUrls: ['./h-drag-btn.component.scss'],
  standalone: true,
  imports: [],
})
export class HDragBtnComponent {
  @Output() dragChange = new EventEmitter<number>();

  dragging = false;

  @HostListener('pointerdown', ['$event']) onPointerDown(event: PointerEvent) {
    // Don't support resizing on touch screens
    if (event.pointerType == 'touch') return;

    if (event.target instanceof HTMLElement) {
      // Capture pointer so that all further "move" events land on this element always
      event.target.setPointerCapture(event.pointerId);
      this.dragging = true;
    }
  }

  @HostListener('pointermove', ['$event']) onPointerMove(event: PointerEvent) {
    if (this.dragging) {
      this.dragChange.emit(event.movementX);
    }
  }

  @HostListener('pointerup', ['$event']) onPointerUp(_event: PointerEvent) {
    this.dragging = false;
  }
}
