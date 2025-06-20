import { Component, OnInit } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-atomic-hugealphanumeric',
  templateUrl: './atomic-hugealphanumeric.component.html',
  styleUrls: ['./atomic-hugealphanumeric.component.css'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    ReactiveFormsModule,
    InputTextareaModule,
    FormsModule,
    TooltipModule,
    ButtonModule,
  ],
})
export class AtomicHugealphanumericComponent<
    I extends ObjectBase | ObjectBase[],
  >
  extends BaseAtomicComponent<string, I>
  implements OnInit {}
