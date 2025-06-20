import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { BackendExtraService } from 'src/app/shared_sth/services/backend-extra.service';
import { BackendService } from 'src/app/generated/backend.service';
import { last } from 'src/app/util/array';
import { WizardBarComponent } from '../wizard-bar/wizard-bar.component';
import { ProjectModule } from 'src/app/generated/project.module';

/** Wizard step 1, but edit, not new */
@Component({
  selector: 'app-wizard-message-model-edit',
  templateUrl: './wizard-message-model-edit.component.html',
  styleUrls: ['./wizard-message-model-edit.component.scss'],
  standalone: true,
  imports: [WizardBarComponent, ProjectModule],
})
export class WizardMessageModelEditComponent implements OnInit {
  messageModelId?: string;
  messageModelVersionId?: string;
  messageId?: string;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private backend: BackendService,
    private backendExtra: BackendExtraService,
  ) {}

  ngOnInit() {
    /* Subscribe to changes in route (url) */
    this.route.params.subscribe(async (params) => {
      // If messageId is passed in URL, find corresponding messageModelVersionId
      this.messageId = params['messageId'];
      if (this.messageId) {
        const treeData = await firstValueFrom(
          this.backendExtra.getTreeviewTree(this.messageId),
        );
        this.messageModelId = last(treeData)?.msgInfo?.modelId;

        if (this.messageModelId) {
          const messageModel = await firstValueFrom(
            this.backend.getEditMessageModel(this.messageModelId),
          );
          const version = messageModel.Versions.find(
            (v) => v.Message_32_model._id_ == this.messageId,
          );
          this.messageModelVersionId = version?._id_;
        }
      }

      // If version id is passed in URL (when overriding generated interface),
      // find corresponding messageId
      if (params['messageModelVersionId']) {
        this.messageModelVersionId = params['messageModelVersionId'];

        if (this.messageModelVersionId) {
          const version = await firstValueFrom(
            this.backend.getEditMessageModelVersion(this.messageModelVersionId),
          );
          this.messageId = version.Message_32_model.Message_32_definition?._id_;
        }
      }
    });
  }
}
