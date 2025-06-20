import {
  Directive,
  EventEmitter,
  HostBinding,
  HostListener,
  Output,
} from '@angular/core';
import { Input } from '@angular/core';

/**
 * Directive to allow canvas panes to be re-ordered via drag and drop.
 *
 * You must include a <app-pane-draggable-handle /> in the pane to start the drag.
 */
@Directive({
  standalone: true,
  selector: '[appDraggablePane]',
})
export class DraggablePaneDirective {
  @Input({ required: true }) paneIndex = -1;

  @Output() dragPaneOver = new EventEmitter();
  @Output() dropPane = new EventEmitter<number>();
  @Output() dragPaneEnd = new EventEmitter();

  /**
   * Must use a global because dragEvent.dataTransfer only available during drop
   * https://stackoverflow.com/questions/28487352
   */
  static draggingPaneGlobal = false;

  /**
   * Only make the full element draggable when the "handle" is clicked.
   * Communicate this from component to this directive via native JS events,
   * because angular doesn't have an easy way to do so.
   */
  @HostBinding('draggable') draggable = false;

  @HostListener('st_pane_make_draggable', ['$event']) makeDraggable() {
    this.draggable = true;
  }

  @HostListener('st_pane_clear_draggable', ['$event']) clearDraggable() {
    this.draggable = false;
  }

  @HostListener('dragstart', ['$event']) onDragStart(e: DragEvent) {
    if (!this.draggable) return;

    e.dataTransfer?.setData('st_type', 'drag_pane');
    e.dataTransfer?.setData('pane_index', `${this.paneIndex}`);

    DraggablePaneDirective.draggingPaneGlobal = true;
  }

  @HostListener('dragover', ['$event']) onDragOver(e: DragEvent) {
    if (DraggablePaneDirective.draggingPaneGlobal) {
      this.dragPaneOver.emit();
    }

    /**
     * https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/drop_event
     * you should always include a preventDefault() call in the part of your code which handles the dragover event
     */
    e.preventDefault();
  }

  @HostListener('drop', ['$event']) onDrop(e: DragEvent) {
    if (e.dataTransfer?.getData('st_type') == 'drag_pane') {
      this.dropPane.emit(parseInt(e.dataTransfer?.getData('pane_index')));
    }
  }

  @HostListener('dragend', ['$event']) onDragEnd() {
    if (!this.draggable) return;
    if (DraggablePaneDirective.draggingPaneGlobal) {
      this.draggable = false;
      DraggablePaneDirective.draggingPaneGlobal = false;
      this.dragPaneEnd.emit();
    }
  }
}
