import { Component } from '@angular/core';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-box-tabs-loading',
  templateUrl: './box-tabs-loading.component.html',
  styleUrls: ['./box-tabs-loading.component.scss'],
  standalone: true,
  imports: [SkeletonModule],
})
export class BoxTabsLoadingComponent {}
