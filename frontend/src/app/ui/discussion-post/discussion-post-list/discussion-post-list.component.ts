import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { ElementInterface } from 'src/app/generated/element/element.interface';
import {
  CreateDiscussionPostEvent,
  DiscussionPostFormComponent,
} from '../discussion-post-form/discussion-post-form.component';
import { ButtonModule } from 'primeng/button';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-discussion-post-list',
  standalone: true,
  imports: [
    IfcsDropdownComponent,
    MarkdownDirective,
    DiscussionPostFormComponent,
    ButtonModule,
  ],
  templateUrl: './discussion-post-list.component.html',
  styleUrl: './discussion-post-list.component.scss',
})
export class DiscussionPostListComponent {
  @Input() posts: ElementInterface['review']['posts'];
  @Output() createPost = new EventEmitter<CreateDiscussionPostEvent>();
  @Output() createReply = new EventEmitter<CreateDiscussionReplyEvent>();

  newDiscussionPost = false;
  submittingDiscussionPost = false;

  newReplyOn: string | undefined;
  submittingReply = false;

  constructor(private http: HttpClient) {}

  async onCreateDiscussionPost(event: CreateDiscussionPostEvent) {
    if (this.submittingDiscussionPost) return;

    this.submittingDiscussionPost = true;

    await this.createPost.emit(event);

    this.submittingDiscussionPost = false;
    this.newDiscussionPost = false;
  }

  async onCreateReply(event: CreateDiscussionReplyEvent) {
    if (this.submittingReply) return;

    this.submittingReply = true;

    await firstValueFrom(
      this.http.post(
        `resource/DiscussionPost/${event.parentDiscussionPostId}/Review_32_comment/newReply`,
        {
          comment: event.body,
        },
      ),
    );

    await this.createReply.emit(event);

    this.newReplyOn = undefined;
    this.submittingReply = false;
  }
}

export interface CreateDiscussionReplyEvent {
  parentDiscussionPostId: string;
  body: string;
}
