import { Component, computed, input, output } from '@angular/core';
import { ElementTreeOptions } from '../../message-model/element-tree/element-tree-options.class';
import {
  PropertyWrap,
  TargetSubClass,
} from 'src/app/ui/message-model/wizard.model';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { SelectPropertyEvent } from '../SelectPropertyEvent.type';

type TargetSubClassWithChildren = TargetSubClass & {
  children?: TargetSubClassWithChildren[];
};

@Component({
  selector: 'app-property-tree-item',
  templateUrl: './property-tree-item.component.html',
  styleUrls: ['./property-tree-item.component.scss'],
  standalone: true,
  imports: [NgClass, NgTemplateOutlet],
})
export class PropertyTreeItemComponent {
  options = input.required<ElementTreeOptions>();
  prop = input.required<PropertyWrap>();
  mode = input<'add' | 'explore'>('add');

  /**
   * Sort list so that children are nested inside their parents, if they are
   * also in this list
   *
   * https://ci.tno.nl/gitlab/T4SMM/T4SMM/-/issues/1168#note_743813
   */
  targetSubClasses = computed(() => {
    let list: TargetSubClassWithChildren[] = this.prop().targetSubClasses;
    for (const parent of list) {
      list = this.findChildren(list, parent);
    }
    return list;
  });

  private findChildren(
    list: TargetSubClassWithChildren[],
    parent: TargetSubClassWithChildren,
  ) {
    if (!parent.children) parent.children = [];
    parent.children.push(
      ...list.filter((child) => child.superClasses.includes(parent.uri)),
    );

    // Remove children from top-level list
    list = list.filter((child) => !parent.children?.includes(child));

    for (let child of parent.children) {
      list = this.findChildren(list, child);
    }

    return list;
  }

  selectPropertyEmitter = output<SelectPropertyEvent>();

  showTargetSubClasses: boolean = false;

  ngOnInit() {
    console.log('Target subclasses:', this.targetSubClasses());
  }

  getLabel(): string {
    return this.options().showName
      ? this.prop().property.name
      : this.prop().property.label;
  }
}
