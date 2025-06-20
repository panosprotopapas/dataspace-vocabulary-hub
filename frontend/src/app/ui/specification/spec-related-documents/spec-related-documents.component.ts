import { Component, Input } from '@angular/core';
import {
  SpecificationService,
  Specification,
} from 'src/app/ui/specification/specification.service';
import { serviceOrigin } from 'src/app/shared_sth/globals';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { SharedModule } from 'primeng/api';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-spec-related-documents',
  templateUrl: './spec-related-documents.component.html',
  styleUrls: ['./spec-related-documents.component.scss'],
  standalone: true,
  imports: [
    TableModule,
    TypedTableRowDirective,
    SharedModule,
    IfcsDropdownComponent,
  ],
})
export class SpecRelatedDocumentsComponent {
  @Input() spec: Specification;

  serviceOrigin = serviceOrigin;

  constructor(public specHelper: SpecificationService) {}
}
