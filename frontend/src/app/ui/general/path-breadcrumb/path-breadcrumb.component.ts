import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { copyToClipboard } from 'src/app/util/clipboard';

/**
 * Display a path like "Root / Folder / Subfolder" as a breadcrumb with ">" separators.
 * Optional clickable last element.
 */
@Component({
  selector: 'app-path-breadcrumb',
  templateUrl: './path-breadcrumb.component.html',
  styleUrls: ['./path-breadcrumb.component.scss'],
  standalone: true,
  imports: [ButtonModule],
})
export class PathBreadcrumbComponent implements OnInit, OnChanges {
  @Input({ required: true }) path: string | undefined;
  @Input() lastClickable: boolean;
  @Input() hasCopyButton = false;
  @Output() lastClicked = new EventEmitter<void>();

  parts: string[];

  constructor(private messageService: MessageService) {}

  ngOnInit(): void {}

  ngOnChanges(_changes: SimpleChanges): void {
    this.parts = this.path?.split('/') ?? [];
  }

  copyPathToClipboard() {
    if (!this.path) return;

    copyToClipboard(this.path);

    this.messageService.add({
      severity: 'success',
      detail: 'Copied to clipboard',
      closable: false,
      life: 2 * 1000,
    });
  }
}
