import { Component, Input } from '@angular/core';
import {
  SpecificationService,
  Specification,
} from 'src/app/ui/specification/specification.service';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';

@Component({
  selector: 'app-spec-acknowledgements',
  templateUrl: './spec-acknowledgements.component.html',
  styleUrls: ['./spec-acknowledgements.component.scss'],
  standalone: true,
  imports: [IfcsDropdownComponent],
})
export class SpecAcknowledgementsComponent {
  @Input() spec: Specification;

  constructor(public specHelper: SpecificationService) {}
}
