import { inject, Injectable } from '@angular/core';

import { Confirmation, ConfirmationService, Message } from 'primeng/api';

/**
 * Add some convenience methods to primeng confirmation service
 */
@Injectable({
  providedIn: 'root',
})
export class MyConfirmationService {
  private confirmationService = inject(ConfirmationService);

  /**
   * Return a Promise so you can `await` it instead of using callbacks
   */
  promise(confirmation: Confirmation): Promise<void> {
    return new Promise((resolve, reject) => {
      confirmation.accept = () => resolve();
      confirmation.reject = () => reject('User rejected confirmation dialog');
      this.confirmationService.confirm(confirmation);
    });
  }

  confirm(confirmation: Confirmation) {
    return this.confirmationService.confirm(confirmation);
  }
  close() {
    return this.confirmationService.close();
  }
  onAccept() {
    return this.confirmationService.onAccept();
  }
}
