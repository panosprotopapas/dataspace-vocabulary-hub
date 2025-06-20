import { Component, Input } from '@angular/core';
import { FileObject } from 'src/app/generated/project.concepts';
import { serviceOrigin } from 'src/app/shared_sth/globals';
import { FlexRowComponent } from '../flex-row/flex-row.component';
import { IfcsDropdownComponent } from '../ifcs-dropdown/ifcs-dropdown.component';

/**
 * Download link for an FileObject from the api.
 */
@Component({
  selector: 'app-file-object-view',
  templateUrl: './file-object-view.component.html',
  styleUrls: ['./file-object-view.component.scss'],
  standalone: true,
  imports: [FlexRowComponent, IfcsDropdownComponent],
})
export class FileObjectViewComponent {
  @Input() fileObject: FileObject & {
    _view_?: {
      apiPath: string;
      fileName: string;
    };
  };
  @Input() icon = '';
  @Input() label = '';

  serviceOrigin = serviceOrigin;
}
