import { Component, ElementRef, ViewChild } from '@angular/core';
import { pipe } from '../../../util/pipe';

/**
 * Horizontal list of elements, that slides with buttons via javascript
 */
@Component({
  selector: 'app-h-slider',
  templateUrl: './h-slider.component.html',
  styleUrls: ['./h-slider.component.scss'],
  standalone: true,
})
export class HSliderComponent {
  @ViewChild('slider') slider: ElementRef<HTMLElement>;

  leftGradientVisible = false;
  rightGradientVisible = true;
  x = 0;

  constructor() {}

  move(right: boolean) {
    const host = this.slider.nativeElement;

    const style = getComputedStyle(host);
    const gap = parseInt(style.gap) || 0;
    const itemWidth = host.children[0]?.clientWidth ?? 0;
    const containerWidth = host.parentElement?.clientWidth ?? 0;
    const numItemsInContainer = pipe(
      containerWidth / (itemWidth + gap),
      Math.floor,
      (n) => Math.max(1, n),
    );

    let x = this.x;
    x += (right ? 1 : -1) * numItemsInContainer * (itemWidth + gap);

    x = Math.max(x, 0);
    this.x = x;

    this.displayNewX(this.x);
  }

  displayNewX(x: number) {
    this.leftGradientVisible = x !== 0;
    const host = this.slider.nativeElement;

    // Desktop, CSS "scrolling" using `translateX`
    const contentWidth = host.scrollWidth;
    const containerWidth = host.parentElement?.clientWidth ?? 0;
    const maxX = contentWidth - containerWidth;
    x = Math.min(maxX, x);
    x = Math.max(x, 0);

    this.rightGradientVisible = x < maxX;

    host.style.transform = `translateX(${-x}px)`;
  }
}
