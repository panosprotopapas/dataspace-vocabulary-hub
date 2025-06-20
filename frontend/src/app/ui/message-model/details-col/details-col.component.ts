import { Component, HostBinding, Input, OnInit } from '@angular/core';
import { HDragBtnComponent } from '../../general/h-drag-btn/h-drag-btn.component';

const defaultWidth = 550;

/**
 * Column of element details / element editors.
 * Can be resized with the mouse.
 */
@Component({
  selector: 'app-details-col',
  standalone: true,
  imports: [HDragBtnComponent],
  templateUrl: './details-col.component.html',
  styleUrl: './details-col.component.scss',
})
export class DetailsColComponent implements OnInit {
  /** Set a localStorage key to remember width across pages */
  @Input() rememberWidthKey: string;

  @HostBinding('style.width.px') width = defaultWidth;

  ngOnInit(): void {
    this.width = this.loadWidth();
  }

  onDragChange(deltaX: number) {
    this.width += deltaX;
    this.width = Math.max(150, this.width);

    this.saveWidth();
  }

  loadWidth() {
    if (!this.rememberWidthKey) return defaultWidth;

    return parseInt(
      localStorage.getItem(this.localStorageKey) ?? `${defaultWidth}`,
    );
  }

  saveWidth() {
    if (this.rememberWidthKey) {
      localStorage.setItem(this.localStorageKey, `${this.width}`);
    }
  }

  private get localStorageKey() {
    return `details-col-width-${this.rememberWidthKey}`;
  }
}
