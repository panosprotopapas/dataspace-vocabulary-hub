import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BackendService } from 'src/app/generated/backend.service';
import { GroupInterface } from 'src/app/generated/group/group.interface';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { FileObjectViewComponent } from '../../general/file-object-view/file-object-view.component';
import { ButtonModule } from 'primeng/button';
import { TabViewModule } from 'primeng/tabview';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { SharedModule } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { IssueLinkComponent } from '../../issue/issue-link/issue-link.component';

@Component({
  selector: 'app-group',
  templateUrl: './group.component.html',
  styleUrls: ['./group.component.scss'],
  providers: [],
  standalone: true,
  imports: [
    IfcsDropdownComponent,
    TableModule,
    SharedModule,
    TypedTableRowDirective,
    TabViewModule,
    ButtonModule,
    RouterLink,
    FileObjectViewComponent,
    IssueLinkComponent,
  ],
})
export class GroupComponent implements OnInit {
  constructor(
    private backend: BackendService,
    private route: ActivatedRoute,
    private recentlyViewed: RecentlyViewedService,
    public auth: AuthService,
  ) {}

  showAddMeeting = false;
  group?: GroupInterface;
  searchQuery = '';
  searchUsedByQuery = '';

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.backend.getGroup(params['id']).subscribe((data) => {
        this.group = data;

        this.recentlyViewed.add({
          type: $localize`Group`,
          label: this.group._label_,
          url: `/group/${this.group!._id_}`,
        });
      });
    });

    this.auth.refreshDone$.subscribe(() => {
      this.showAddMeeting = this.auth.isAccessible('Edit_32_group');
    });
  }

  isUpcoming(date: string): boolean {
    return new Date(date) > new Date();
  }
}
