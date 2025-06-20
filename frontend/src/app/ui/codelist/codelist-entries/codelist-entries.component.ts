import { Component, Input } from '@angular/core';
import { CodelistInterface } from 'src/app/generated/codelist/codelist.interface';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { NgClass } from '@angular/common';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { SharedModule } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { SearchInputComponent } from '../../general/search-input/search-input.component';

type Codelist = CodelistInterface['Codelist']['List'];
type CodelistEntry = Codelist[number];

@Component({
  /* eslint-disable @angular-eslint/component-selector */
  selector: 'app-codelist-entries',
  templateUrl: './codelist-entries.component.html',
  styleUrls: ['./codelist-entries.component.scss'],
  standalone: true,
  imports: [
    SearchInputComponent,
    TableModule,
    SharedModule,
    TypedTableRowDirective,
    NgClass,
    IfcsDropdownComponent,
  ],
})
export class CodelistEntriesComponent {
  @Input() list: Codelist;
  @Input() listStyle: 'small' | 'extended' = 'extended';

  searchQuery = '';

  entryIsRemoved(entry: CodelistEntry) {
    return entry.Removed || entry.Status?._label_ == 'DEPRECATED';
  }

  filteredEntries() {
    if (!this.list) return [];

    if (!this.searchQuery) return this.list;

    return this.list.filter(
      (entry) =>
        entry.Code?.toLocaleLowerCase().includes(
          this.searchQuery.toLocaleLowerCase(),
        ) ||
        entry.Description?.toLocaleLowerCase().includes(
          this.searchQuery.toLocaleLowerCase(),
        ),
    );
  }

  styleIsExtended() {
    return this.listStyle === 'extended';
  }
}
