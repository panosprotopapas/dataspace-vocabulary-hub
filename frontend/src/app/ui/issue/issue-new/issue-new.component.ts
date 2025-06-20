import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import {
  CreateIssueEvent,
  IssueFormComponent,
} from '../issue-form/issue-form.component';
import { IssuesInterface } from 'src/app/generated/issues/issues.interface';

type NewIssueBody = IssuesInterface['Create_32_new'][0];

@Component({
  selector: 'app-issue-new',
  templateUrl: './issue-new.component.html',
  styleUrls: ['./issue-new.component.scss'],
  standalone: true,
  imports: [IssueFormComponent],
})
export class IssueNewComponent {
  submitting = false;

  constructor(
    private auth: AuthService,
    private http: HttpClient,
    private router: Router,
  ) {}

  async onCreateIssue(event: CreateIssueEvent) {
    if (this.submitting) return;
    this.submitting = true;

    await firstValueFrom(
      this.http.post(
        `resource/SESSION/1/Issues/${this.auth.session().id}/Create_32_new`,
        <NewIssueBody>{
          title: event.title,
          request: event.body,
        },
      ),
    );

    this.submitting = false;

    this.router.navigate(['/issues']);
  }
}
