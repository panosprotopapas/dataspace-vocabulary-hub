import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { TooltipModule } from 'primeng/tooltip';
import { PasswordModule } from 'primeng/password';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-atomic-password',
  templateUrl: './atomic-password.component.html',
  styleUrls: ['./atomic-password.component.css'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    PasswordModule,
    TooltipModule,
    ReactiveFormsModule,
  ],
})
export class AtomicPasswordComponent<I extends ObjectBase | ObjectBase[]>
  extends BaseAtomicComponent<string, I>
  implements OnInit
{
  public formControl!: FormControl<string>;

  override ngOnInit(): void {
    super.ngOnInit();

    // univalent
    if (this.isUni && this.canUpdate()) {
      this.initFormControl();
    }
  }

  private initFormControl(): void {
    this.formControl = new FormControl<string>(this.data[0], {
      nonNullable: true,
    });
  }

  // TODO: show notification when it is successful
  public patchPassword(): void {
    const password: string = this.formControl.value;

    this.interfaceComponent
      .patch(this.resource._path_, [
        {
          op: 'replace',
          path: this.propertyName,
          value: password === '' ? null : password,
        },
      ])
      .subscribe();
  }
}
