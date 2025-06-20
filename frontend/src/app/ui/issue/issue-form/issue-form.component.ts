import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CkeditorComponent } from '../../general/ckeditor/ckeditor.component';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-issue-form',
  templateUrl: './issue-form.component.html',
  styleUrls: ['./issue-form.component.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    FormsModule,
    CkeditorComponent,
    ButtonModule,
  ],
})
export class IssueFormComponent {
  @Input() loading = false;
  @Output() createIssue = new EventEmitter<CreateIssueEvent>();

  title = '';
  titleError = '';
  body = '';
  bodyError = '';

  async submitIssue() {
    this.titleError = this.title ? '' : 'Title is required';
    this.bodyError = this.body ? '' : 'Body is required';
    if (this.titleError || this.bodyError) return;

    if (this.loading) return;
    this.loading = true;

    this.createIssue.emit({ title: this.title, body: this.body });
  }
}

export interface CreateIssueEvent {
  title: string;
  body: string;
}
