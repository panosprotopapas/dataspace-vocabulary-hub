import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SortEvent, SharedModule } from 'primeng/api';
import { BackendService } from 'src/app/generated/backend.service';
import { MessageModelInterface } from 'src/app/generated/message-model/message-model.interface';
import { SpecificationService } from 'src/app/ui/specification/specification.service';
import { serviceOrigin } from 'src/app/shared_sth/globals';
import { RecentlyViewedService } from 'src/app/ui/homepage/recently-viewed.service';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { sortSemanticVersions } from 'src/app/util/sort';
import { SpecAcknowledgementsComponent } from '../../specification/spec-acknowledgements/spec-acknowledgements.component';
import { MarkdownDirective } from '../../../shared_sth/directives/markdown.directive';
import { AccordionModule } from 'primeng/accordion';
import { SpecRelatedDocumentsComponent } from '../../specification/spec-related-documents/spec-related-documents.component';
import { TabViewModule } from 'primeng/tabview';
import { SpecOverviewLinkDirective } from '../../specification/spec-overview-link.directive';
import { FileObjectViewComponent } from '../../general/file-object-view/file-object-view.component';
import { TypedTableRowDirective } from '../../../shared_sth/directives/typed-table-row.directive';
import { TableModule } from 'primeng/table';
import { IfcsDropdownComponent } from '../../general/ifcs-dropdown/ifcs-dropdown.component';
import { SpecHeaderComponent } from '../../specification/spec-header/spec-header.component';

/**
 * Overview page for messagemodel spec, show description, all versions etc.
 */
@Component({
  selector: 'app-message-model',
  templateUrl: './message-model.component.html',
  styleUrls: ['./message-model.component.scss'],
  standalone: true,
  imports: [
    SpecHeaderComponent,
    IfcsDropdownComponent,
    TableModule,
    SharedModule,
    TypedTableRowDirective,
    RouterLink,
    FileObjectViewComponent,
    SpecOverviewLinkDirective,
    TabViewModule,
    SpecRelatedDocumentsComponent,
    AccordionModule,
    MarkdownDirective,
    SpecAcknowledgementsComponent,
  ],
})
export class MessageModelComponent implements OnInit {
  messageModel?: MessageModelInterface;
  serviceOrigin = serviceOrigin;

  constructor(
    private route: ActivatedRoute,
    private backend: BackendService,
    public specHelper: SpecificationService,
    public auth: AuthService,
    public recentlyViewed: RecentlyViewedService,
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const messageModelId = params['id'];

      if (this.messageModel?._id_ != messageModelId) {
        this.backend
          .getMessageModel(messageModelId)
          .subscribe((messageModel) => {
            this.messageModel = messageModel;

            this.recentlyViewed.add({
              type: $localize`Message model`,
              label: this.messageModel._label_,
            });
          });
      }
    });
  }

  getVersions(messageModel: MessageModelInterface) {
    if (
      this.auth.isAccessible('Edit_32_message_32_model') ||
      this.auth.hasActiveRoleReviewer()
    ) {
      return messageModel.Versions;
    }

    return messageModel.Versions.filter((version) => version.Published);
  }

  releaseNotes(version: MessageModelInterface['Versions'][number]) {
    // Fix: sometimes backend returs release notes as object
    return (
      (version.Release_32_notes as any)?._label_ ?? version.Release_32_notes
    );
  }

  sortTable(e: SortEvent) {
    if (!e.data) return;

    if (e.field == 'Version._label_') {
      const items: MessageModelInterface['Versions'][number][] = e.data;
      items.sort((a, b) => {
        let result = sortSemanticVersions(a.Version._label_, b.Version._label_);

        if (e.order) result = e.order * result;

        return result;
      });
    } else {
      console.error('sorting other fields not implemented');
    }
  }
}
