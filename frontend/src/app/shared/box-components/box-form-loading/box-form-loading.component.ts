import { Component } from '@angular/core';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-box-form-loading',
  templateUrl: './box-form-loading.component.html',
  styleUrls: ['./box-form-loading.component.scss'],
  standalone: true,
  imports: [SkeletonModule],
})
export class BoxFormLoadingComponent {}
