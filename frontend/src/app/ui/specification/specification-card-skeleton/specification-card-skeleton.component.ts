import { Component, Input } from '@angular/core';
import { SkeletonModule } from 'primeng/skeleton';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-specification-card-skeleton',
  templateUrl: './specification-card-skeleton.component.html',
  styleUrls: ['../specification-card/specification-card.component.scss'],
  standalone: true,
  imports: [NgClass, SkeletonModule],
})
export class SpecificationCardSkeletonComponent {
  @Input() size: 'small' | 'medium';
}
