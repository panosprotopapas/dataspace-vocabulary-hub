import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import {
  Component,
  ElementRef,
  HostBinding,
  HostListener,
} from '@angular/core';

/**
 * Small white popup that can be used to show dropdowns, for example when
 * clicking account in sidebar.
 */
@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
  animations: [
    trigger('openClose', [
      state(
        'open',
        style({
          opacity: 1,
          transform: '',
        }),
      ),
      state(
        'closed',
        style({
          opacity: 0,
          transform: 'translateY(-10px)',
          'pointer-events': 'none',
        }),
      ),
      transition('closed => open', [animate('0.1s')]),
      transition('open => closed', [animate('0.1s')]),
    ]),
  ],
  standalone: true,
})
export class DropdownComponent {
  open = false;
  openedForEvent?: Event;

  @HostBinding('@openClose') get getOpenClose() {
    return this.open ? 'open' : 'closed';
  }

  constructor(private elem: ElementRef) {}

  @HostListener('document:click', ['$event'])
  clickOutside(event: MouseEvent) {
    if (this.openedForEvent === event) return;

    if (!this.elem.nativeElement.contains(event.target)) {
      this.open = false;
    }
  }

  toggle(event: Event) {
    this.open = !this.open;

    this.openedForEvent = event;
  }
}
