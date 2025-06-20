import { Component } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TooltipModule } from 'primeng/tooltip';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-atomic-url',
  templateUrl: './atomic-url.component.html',
  styleUrls: ['./atomic-url.component.css'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    ReactiveFormsModule,
    FormsModule,
    TooltipModule,
    InputTextModule,
    ButtonModule,
  ],
})
export class AtomicUrlComponent<
  I extends ObjectBase | ObjectBase[],
> extends BaseAtomicComponent<string, I> {}
