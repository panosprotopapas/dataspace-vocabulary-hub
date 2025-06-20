import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-wizard-bar',
  templateUrl: './wizard-bar.component.html',
  styleUrls: ['./wizard-bar.component.scss'],
  standalone: true,
  imports: [RouterLink],
})
export class WizardBarComponent implements OnChanges {
  @Input() activeStep = 1;
  @Input() messageId?: string;

  steps = this.createSteps();

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['messageId'].currentValue != changes['messageId'].previousValue
    ) {
      this.steps = this.createSteps();
    }
  }

  createSteps() {
    return [
      {
        number: 1,
        title: this.messageId
          ? 'Edit message model version'
          : 'Create message model',
        routerLink: () => {
          if (!this.messageId) return null;
          return ['/message-model/wizard/step-1', this.messageId];
        },
      },
      {
        number: 2,
        title: 'Message specification',
        routerLink: () => {
          if (!this.messageId) return null;
          return ['/message-model/wizard/step-2', this.messageId];
        },
      },
      {
        number: 3,
        title: 'Export',
        routerLink: () => {
          if (!this.messageId) return null;
          return ['/message-model/wizard/step-3', this.messageId];
        },
      },
    ];
  }
}
