import { Component, Input, OnInit } from '@angular/core';
import { BaseAtomicComponent } from '../BaseAtomicComponent.class';
import { ObjectBase } from '../../objectBase.interface';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { IfcsDropdownComponent } from '../../../ui/general/ifcs-dropdown/ifcs-dropdown.component';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-atomic-object',
  templateUrl: './atomic-object.component.html',
  styleUrls: ['./atomic-object.component.scss'],
  standalone: true,
  imports: [
    TooltipModule,
    IfcsDropdownComponent,
    DropdownModule,
    ReactiveFormsModule,
    FormsModule,
  ],
})
export class AtomicObjectComponent<I extends ObjectBase | ObjectBase[]>
  extends BaseAtomicComponent<ObjectBase, I>
  implements OnInit
{
  public dropdownMenuObjects: ObjectBase[] | undefined;
  public filteredMenuObjects: ObjectBase[] | undefined;
  @Input() public placeholder!: string;
  @Input() tgtResourceType!: string;

  override ngOnInit(): void {
    super.ngOnInit();

    if (this.canUpdate()) {
      // Find which entities are able to be added to the dropdown menu
      this.interfaceComponent
        .fetchDropdownMenuData(`resource/${this.tgtResourceType}`)
        .subscribe((objects) => {
          this.dropdownMenuObjects = objects;
          this.applyFilter();
        });
    }
  }

  public deleteItem(index: number) {
    if (!confirm('Delete?')) return;

    this.interfaceComponent
      .delete(
        `${this.resource._path_}/${this.propertyName}/${this.data[index]._id_}`,
      )
      .subscribe();
  }

  /**
   * Exclude current values from dropdown menu
   */
  applyFilter() {
    const ids = this.requireArray(this.resource[this.propertyName]).map(
      (d) => d._id_,
    );
    this.filteredMenuObjects =
      this.dropdownMenuObjects?.filter((o) => !ids.includes(o._id_)) ?? [];
  }

  public isDropdownHidden() {
    return this.isUni && this.data.length > 0;
  }
}
