import { inject, Injectable } from '@angular/core';

import { MessageService, Message } from 'primeng/api';

/**
 * Add some convenience methods to primeng message service
 */
@Injectable({
  providedIn: 'root',
})
export class MyMessageService {
  private messageService = inject(MessageService);

  error(detail: string) {
    this.messageService.add({
      severity: 'error',
      detail,
      closable: false,
      life: 5 * 1000,
    });
  }

  /**
   * Inserts single message.
   * @param {Message} message - Message to be added.
   * @group Method
   */
  add(message: Message): void {
    this.messageService.add(message);
  }

  /**
   * Inserts new messages.
   * @param {Message[]} messages - Messages to be added.
   * @group Method
   */
  addAll(messages: Message[]): void {
    this.messageService.addAll(messages);
  }

  /**
   * Clears the message with the given key.
   * @param {string} key - Key of the message to be cleared.
   * @group Method
   */
  clear(key?: string): void {
    this.messageService.clear(key);
  }
}
