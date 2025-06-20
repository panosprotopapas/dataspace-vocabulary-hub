import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import type ace from 'ace-builds';

/**
 * Integrate Ace code editor.
 */
@Component({
  selector: 'app-ace-editor',
  templateUrl: './ace-editor.component.html',
  styleUrls: ['./ace-editor.component.scss'],
  standalone: true,
})
export class AceEditorComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();
  @Output() myBlur = new EventEmitter<void>();
  @ViewChild('editor') private editor: ElementRef<HTMLElement>;

  aceEditor: ace.Ace.Editor | undefined;

  ngOnChanges(_changes: SimpleChanges): void {
    if (!this.aceEditor) return;

    if (this.aceEditor.session.getValue() != this.value) {
      this.aceEditor.session.setValue(this.value);
    }
  }

  ngAfterViewInit(): void {
    // Use dynamic import() to reduce main bundle size
    import('./ace-editor.import').then(({ initAce }) => {
      this.aceEditor = initAce(this.editor.nativeElement);
      this.aceEditor.session.setValue(this.value);
      this.aceEditor.on('change', this.onChange.bind(this));
      this.aceEditor.on('blur', this.onBlur.bind(this));
    });
  }

  onChange() {
    this.valueChange.emit(this.aceEditor?.getValue());
  }

  onBlur() {
    this.myBlur.emit();
  }

  ngOnDestroy(): void {
    this.aceEditor?.off('change', this.onChange.bind(this));
  }
}
