import { Component, computed, input } from '@angular/core';
import { IssueInterface } from 'src/app/generated/issue/issue.interface';
import { Issue } from 'src/app/generated/project.concepts';
import { getTextColor } from 'src/app/util/dynamic-text-color';

@Component({
  selector: 'app-label-pill',
  standalone: true,
  imports: [],
  templateUrl: './label-pill.component.html',
  styleUrl: './label-pill.component.scss',
})
export class LabelPillComponent {
  label = input.required<string>();
  color = input<string>();
  description = input<string>();

  defaultLabelColor = '#9e9e9e';
  bgcolor = computed(() => this.color() ?? this.defaultLabelColor);
  textColor = computed(() => getTextColor(this.bgcolor()));
}
