import {
  Component,
  EventEmitter,
  Input,
  Output,
  viewChild,
} from '@angular/core';
import { ProjectModule } from '../../../../generated/project.module';
import { ButtonModule } from 'primeng/button';
import { EditElementComponent } from 'src/app/generated/edit-element/edit-element.component';

@Component({
  selector: 'app-my-element-editor',
  standalone: true,
  imports: [ProjectModule, ButtonModule],
  templateUrl: './my-element-editor.component.html',
  styleUrl: './my-element-editor.component.scss',
})
export class MyElementEditorComponent {
  @Input({ required: true }) elementId: string;
  @Output() patched = new EventEmitter<void>();
  @Output() closeClicked = new EventEmitter();

  editElement = viewChild.required<EditElementComponent>('editElement');

  refresh() {
    this.editElement().refresh();
  }
}
