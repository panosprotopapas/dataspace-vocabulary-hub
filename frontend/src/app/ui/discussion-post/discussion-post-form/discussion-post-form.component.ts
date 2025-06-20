import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CkeditorComponent } from '../../general/ckeditor/ckeditor.component';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-discussion-post-form',
  templateUrl: './discussion-post-form.component.html',
  styleUrls: ['./discussion-post-form.component.scss'],
  standalone: true,
  imports: [CkeditorComponent, ButtonModule],
})
export class DiscussionPostFormComponent {
  @Input() loading = false;
  @Input() title = true;
  @Output() createPost = new EventEmitter<CreateDiscussionPostEvent>();

  body = '';

  async submitIssue() {
    if (this.loading) return;
    this.loading = true;

    this.createPost.emit({ body: this.body });
  }
}

export interface CreateDiscussionPostEvent {
  body: string;
}
