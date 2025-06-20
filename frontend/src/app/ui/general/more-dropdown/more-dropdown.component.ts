import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { OverlayPanelModule } from 'primeng/overlaypanel';

export type ExternalLink = {
  label: string;
  routerLink: any[] | string | null | undefined;
  iconClass?: string;
  target?: '_self' | '_blank';
};

/**
 * Create a dropdown with vertical ellipsis that lists links
 */
@Component({
  selector: 'app-more-dropdown',
  templateUrl: './more-dropdown.component.html',
  styleUrls: ['./more-dropdown.component.scss'],
  standalone: true,
  imports: [CommonModule, OverlayPanelModule, RouterLink, ButtonModule],
})
export class MoreDropdownComponent {
  @Input() size?: 'small' | 'medium' = 'medium';
  @Input() links: ExternalLink[] = [];

  constructor() {}
}
