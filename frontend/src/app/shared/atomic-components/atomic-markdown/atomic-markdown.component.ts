import { Component, OnInit } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { ButtonModule } from 'primeng/button';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { TooltipModule } from 'primeng/tooltip';
import { CkeditorComponent } from '../../../ui/general/ckeditor/ckeditor.component';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-atomic-markdown',
  templateUrl: './atomic-markdown.component.html',
  styleUrls: ['./atomic-markdown.component.css'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    CkeditorComponent,
    TooltipModule,
    MarkdownDirective,
    ButtonModule,
  ],
})
export class AtomicMarkdownComponent<I extends ObjectBase | ObjectBase[]>
  extends BaseAtomicComponent<string, I>
  implements OnInit
{
  override newValue = '';
}
