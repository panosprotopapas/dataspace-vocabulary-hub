import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { HighlightModule } from 'ngx-highlightjs';
import { copyToClipboard } from 'src/app/util/clipboard';

@Component({
  selector: 'app-code-example',
  templateUrl: './code-example.component.html',
  styleUrls: ['./code-example.component.scss'],
  standalone: true,
  imports: [CommonModule, HighlightModule],
})
export class CodeExampleComponent implements OnInit {
  @Input() label: string;
  @Input() code: string;
  @Input() loading = false;
  @Input() maxHeight = '200px';

  expanded = false;
  copyMsg = '';

  constructor() {}

  ngOnInit(): void {}

  copy() {
    copyToClipboard(this.code);

    this.copyMsg = 'Copied';
    setTimeout(() => (this.copyMsg = ''), 500);
  }
}
