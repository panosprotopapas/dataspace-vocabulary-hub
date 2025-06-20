import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'app-flex-row',
  templateUrl: './flex-row.component.html',
  styleUrls: ['./flex-row.component.scss'],
  standalone: true,
})
export class FlexRowComponent {
  @Input() @HostBinding('style.gap') gap: string | number = '10px';

  @Input() centerY: string | true;
  @Input() @HostBinding('style.alignItems') get alignItems() {
    if (this.centerY === '' || this.centerY) {
      return 'center';
    }
    return '';
  }
}
