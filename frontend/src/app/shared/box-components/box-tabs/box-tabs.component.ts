import {
  Component,
  ContentChildren,
  Input,
  OnInit,
  QueryList,
} from '@angular/core';
import { ObjectBase } from '../../objectBase.interface';
import { BaseBoxComponent } from '../BaseBoxComponent.class';
import { BoxTabsDirective as BoxTabsDirective } from './box-tabs.directive';
import { ReactiveFormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { NgTemplateOutlet, AsyncPipe } from '@angular/common';
import { TabViewModule } from 'primeng/tabview';
import { TooltipModule } from 'primeng/tooltip';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-box-tabs',
  templateUrl: './box-tabs.component.html',
  styleUrls: ['./box-tabs.component.scss'],
  standalone: true,
  imports: [
    ButtonModule,
    TooltipModule,
    TabViewModule,
    NgTemplateOutlet,
    DropdownModule,
    ReactiveFormsModule,
    AsyncPipe,
  ],
})
export class BoxTabsComponent<
    TItem extends ObjectBase,
    I extends ObjectBase | ObjectBase[],
  >
  extends BaseBoxComponent<TItem, I>
  implements OnInit
{
  @ContentChildren(BoxTabsDirective) tabs!: QueryList<BoxTabsDirective>;

  @Input() rememberActiveTab?: string;

  activeIndex = 0;

  override ngOnInit(): void {
    super.ngOnInit();

    if (
      this.rememberActiveTab &&
      sessionStorage.getItem(this.activeTabStorageKey)
    ) {
      this.activeIndex = parseInt(
        sessionStorage.getItem(this.activeTabStorageKey)!,
      );
    }
  }

  activeIndexChange(i: number) {
    if (this.rememberActiveTab) {
      sessionStorage.setItem(this.activeTabStorageKey, i + '');
    }
  }

  get activeTabStorageKey() {
    if (!this.rememberActiveTab) {
      throw `this.rememberActiveTab is not set, cannot get sessionStorage key`;
    }

    return `app-box-tab_active_${this.rememberActiveTab}`;
  }
}
