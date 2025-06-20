import { Component, OnInit } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { InputNumberModule } from 'primeng/inputnumber';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-atomic-float',
  templateUrl: './atomic-float.component.html',
  styleUrls: ['./atomic-float.component.css'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    InputNumberModule,
    ReactiveFormsModule,
    FormsModule,
    TooltipModule,
    ButtonModule,
  ],
})
export class AtomicFloatComponent<I extends ObjectBase | ObjectBase[]>
  extends BaseAtomicComponent<number, I>
  implements OnInit {}
