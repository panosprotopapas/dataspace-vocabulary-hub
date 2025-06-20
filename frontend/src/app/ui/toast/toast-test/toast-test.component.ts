import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-toast-test',
  templateUrl: './toast-test.component.html',
  styleUrls: ['./toast-test.component.scss'],
  standalone: true,
  imports: [ButtonModule],
})
export class ToastTestComponent {
  constructor(private messageService: MessageService) {}

  success() {
    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Message Content',
    });
  }
  info() {
    this.messageService.add({
      severity: 'info',
      summary: 'Info',
      detail: 'Message Content',
    });
  }
  warn() {
    this.messageService.add({
      severity: 'warn',
      summary: 'Warn',
      detail: 'Message Content',
    });
  }
  error() {
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Message Content',
    });
  }

  successLongTimeout() {
    this.messageService.add({
      severity: 'success',
      summary: 'Long timeout',
      detail: '10 seconds',
      life: 10 * 1000,
    });
  }

  successSticky() {
    this.messageService.add({
      severity: 'warn',
      summary: 'Sticky',
      detail: 'Must click cross to close',
      sticky: true,
    });
  }
}
