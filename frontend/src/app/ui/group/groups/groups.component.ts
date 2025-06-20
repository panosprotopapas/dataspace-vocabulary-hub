import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { BackendService } from 'src/app/generated/backend.service';
import { GroupsInterface } from 'src/app/generated/groups/groups.interface';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { ButtonModule } from 'primeng/button';
import { SearchInputComponent } from '../../general/search-input/search-input.component';

type Group = GroupsInterface['My_32_groups'][number];

@Component({
  selector: 'app-groups',
  templateUrl: './groups.component.html',
  styleUrls: ['./groups.component.scss'],
  standalone: true,
  imports: [
    SearchInputComponent,
    ButtonModule,
    RouterLink,
    IfcsDropdownComponent,
  ],
})
export class GroupsComponent implements OnInit {
  groups: GroupsInterface;
  activeGroups: Group[] = [];
  archivedGroups: Group[] = [];
  searchQuery = '';

  constructor(
    private backend: BackendService,
    public backendExtra: BackendExtraService,
    private router: Router,
    public auth: AuthService,
  ) {}

  ngOnInit() {
    this.backend.getGroups().subscribe((data) => {
      this.groups = data;
      this.activeGroups = this.groups.My_32_groups.filter((g) => g.Active);
      this.archivedGroups = this.groups.My_32_groups.filter((g) => !g.Active);
    });
  }

  viewGroup(group: Group) {
    this.router.navigate(['group', group._id_]);
  }

  openGroup(group: Group) {
    this.router.navigate(['edit-group', group._id_]);
  }

  deleteGroup(group: Group) {
    // todo deletion
    this.router.navigate(['group', group._id_]);
  }

  getUpcomingMeetings(group: Group): Group['Meetings'] {
    return group.Meetings?.filter((m) => new Date(m.Date) > new Date()) ?? [];
  }

  get filteredActiveGroups() {
    return this.activeGroups.filter((g) =>
      g._label_.toLowerCase().includes(this.searchQuery.toLowerCase()),
    );
  }

  get filteredArchivedGroups() {
    return this.archivedGroups.filter((g) =>
      g._label_.toLowerCase().includes(this.searchQuery.toLowerCase()),
    );
  }
}
