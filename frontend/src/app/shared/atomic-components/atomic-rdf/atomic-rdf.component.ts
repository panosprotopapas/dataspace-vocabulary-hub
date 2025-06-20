import { Component, OnInit } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { ButtonModule } from 'primeng/button';
import { CodeExampleComponent } from '../../../ui/general/code-example/code-example.component';
import { TooltipModule } from 'primeng/tooltip';
import { AceEditorComponent } from '../../../ui/general/ace-editor/ace-editor.component';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-atomic-rdf',
  templateUrl: './atomic-rdf.component.html',
  styleUrls: ['./atomic-rdf.component.scss'],
  standalone: true,
  imports: [
    NgTemplateOutlet,
    AceEditorComponent,
    TooltipModule,
    CodeExampleComponent,
    ButtonModule,
  ],
})
export class AtomicRdfComponent<I extends ObjectBase | ObjectBase[]>
  extends BaseAtomicComponent<string, I>
  implements OnInit
{
  override newValue = '';
}
