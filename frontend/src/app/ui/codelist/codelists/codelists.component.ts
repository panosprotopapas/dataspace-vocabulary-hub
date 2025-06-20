import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { BackendService } from 'src/app/generated/backend.service';
import { CodelistsInterface } from 'src/app/generated/codelists/codelists.interface';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { ButtonModule } from 'primeng/button';
import { SearchInputComponent } from '../../general/search-input/search-input.component';
import { SharedModule } from 'primeng/api';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-codelists',
  templateUrl: './codelists.component.html',
  styleUrls: ['./codelists.component.scss'],
  standalone: true,
  imports: [
    TableModule,
    SharedModule,
    SearchInputComponent,
    ButtonModule,
    TypedTableRowDirective,
    RouterLink,
    OverlayPanelModule,
  ],
})
export class CodelistsComponent implements OnInit {
  codelists: CodelistsInterface;
  searchQuery = '';

  constructor(
    private backend: BackendService,
    private backendExtra: BackendExtraService,
    private router: Router,
    public auth: AuthService,
  ) {}

  ngOnInit() {
    this.backend.getCodelists().subscribe((data) => (this.codelists = data));
  }

  viewCodelist(codelist: CodelistsInterface[0]) {
    this.router.navigate(['codelist', codelist._id_]);
  }

  openCodelist(codelist: CodelistsInterface[0]) {
    this.router.navigate(['edit-codelist', codelist._id_]);
  }

  deleteCodelist(codelist: CodelistsInterface[0]) {
    // todo deletion
    this.router.navigate(['codelist', codelist._id_]);
  }

  filteredLists() {
    if (!this.codelists) return [];
    if (!this.searchQuery) return this.codelists;

    return this.codelists.filter((cl) =>
      cl._label_
        .toLocaleLowerCase()
        .includes(this.searchQuery.toLocaleLowerCase()),
    );
  }

  addCodelist() {
    this.backendExtra.createResource('Codelist', 'New_47_edit_32_codelist');
  }
}
