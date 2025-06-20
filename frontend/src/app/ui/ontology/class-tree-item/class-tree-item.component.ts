import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output, input } from '@angular/core';
import {
  FitWizardElement,
  PropertyWrap,
} from 'src/app/ui/message-model/wizard.model';
import { ElementTreeOptions } from 'src/app/ui/message-model/element-tree/element-tree-options.class';
import { SelectPropertyEvent } from '../SelectPropertyEvent.type';
import { PropertyTreeItemComponent } from '../property-tree-item/property-tree-item.component';
import { ConfirmationService } from 'primeng/api';

@Component({
  selector: 'app-class-tree-item',
  standalone: true,
  templateUrl: './class-tree-item.component.html',
  styleUrl: './class-tree-item.component.scss',
  imports: [NgClass, PropertyTreeItemComponent],
})
export class ClassTreeItemComponent {
  @Input() showList: boolean = false;
  classDTO = input.required<FitWizardElement>();
  @Input({ required: true }) options: ElementTreeOptions;
  @Input() filterPropertyUris: Array<string> = [];
  @Input() mode: 'add' | 'explore' = 'add';
  @Output() selectPropertyEmitter = new EventEmitter<SelectPropertyEvent>();

  constructor(private confirmationService: ConfirmationService) {}

  getPropertyList(): PropertyWrap[] {
    const list = this.options.showUsedProperties
      ? this.classDTO()['properties-out']
      : this.classDTO()['properties-out'].filter(
          (prop) => !this.filterPropertyUris.includes(prop.property.uri),
        );

    return this.sortPropertyList(list);
  }

  flattenPossibleSubelements = (data: FitWizardElement): PropertyWrap[] => [
    ...data['properties-out'],
    ...data.subClassOf.flatMap(this.flattenPossibleSubelements),
  ];

  protected selectAll() {
    this.confirmationService.confirm({
      header: $localize`Confirmation`,
      message: $localize`Add all properties?`,
      icon: 'pi pi-question-circle',
      accept: () => {
        const properties = this.getPropertyList();

        this.selectPropertyEmitter.emit(
          properties.map((p) => {
            return { property: p, targetUri: p.targetClass };
          }),
        );
      },
    });
  }

  protected sortPropertyList(list: PropertyWrap[]): PropertyWrap[] {
    const propertyTypeMap: Record<PropertyWrap['propertyType'], number> = {
      'owl:ObjectProperty': 1,
      'rdf:Property': 2,
      'owl:DatatypeProperty': 3,
    };

    return list.sort((a, b) => {
      // First sort by property types
      // owl:ObjectProperty first, rdf:Property second, owl:DatatypeProperty last
      if (a.propertyType !== b.propertyType) {
        return (
          propertyTypeMap[a.propertyType] - propertyTypeMap[b.propertyType]
        );
      }

      // Then sort by prio
      return a.prio - b.prio;
    });
  }
}
