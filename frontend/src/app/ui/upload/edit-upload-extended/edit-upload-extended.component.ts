import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import {
  FileSelectEvent,
  FileUpload,
  FileUploadModule,
} from 'primeng/fileupload';
import { ProjectModule } from 'src/app/generated/project.module';

/**
 * Extend generated edit-upload with "upload new version" button
 */
@Component({
  selector: 'app-edit-upload-extended',
  templateUrl: './edit-upload-extended.component.html',
  styleUrls: ['./edit-upload-extended.component.scss'],
  standalone: true,
  imports: [ProjectModule, FileUploadModule],
})
export class EditUploadExtendedComponent implements OnInit {
  @ViewChild('fileUpload') fileUpload: FileUpload;

  fileObjectId = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private messageService: MessageService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.fileObjectId = params.get('fileObjectId') ?? '';
    });
  }

  selectedNewVersion(event: FileSelectEvent) {
    const file = event.currentFiles[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    this.http.post(`uploads/${this.fileObjectId}`, formData).subscribe({
      next: (_response) => {
        this.messageService.add({
          severity: 'success',
          detail: $localize`File replaced`,
          closable: false,
          life: 2 * 1000,
        });

        this.fileUpload.clear();
      },
      error: (error) => {
        console.error('There was an error uploading the file:', error);
        alert(error);
      },
    });
  }
}
