import { Component, Input } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { TooltipModule } from 'primeng/tooltip';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { DatePipe, NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-atomic-date',
  templateUrl: './atomic-date.component.html',
  styleUrls: ['./atomic-date.component.css'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    CalendarModule,
    ReactiveFormsModule,
    FormsModule,
    TooltipModule,
    DatePipe,
  ],
})
export class AtomicDateComponent<
  I extends ObjectBase | ObjectBase[],
> extends BaseAtomicComponent<string, I> {
  // Possible formats can be found at https://www.primefaces.org/primeng/calendar.
  // Scroll down to DateFormat for the documentation
  @Input() format: string = 'yy-mm-dd';

  override newValue = '';
}
