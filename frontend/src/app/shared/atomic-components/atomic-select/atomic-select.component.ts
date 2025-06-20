import { Component, OnInit } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { IfcsDropdownComponent } from '../../../ui/general/ifcs-dropdown/ifcs-dropdown.component';
import { TooltipModule } from 'primeng/tooltip';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-atomic-select',
  templateUrl: './atomic-select.component.html',
  styleUrls: ['./atomic-select.component.scss'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    DropdownModule,
    ReactiveFormsModule,
    FormsModule,
    TooltipModule,
    IfcsDropdownComponent,
  ],
})
export class AtomicSelectComponent<I extends ObjectBase | ObjectBase[]>
  extends BaseAtomicComponent<ObjectBase, I>
  implements OnInit
{
  /**
   * Because we don't get correct isUni from template just check if prop is array
   * to see if multiple or single value.
   */
  get propertyIsArray() {
    return Array.isArray(this.resource[this.propertyName]);
  }

  override ngOnInit() {}

  get selectFrom() {
    return this.resource.selectFrom ?? [];
  }
}
