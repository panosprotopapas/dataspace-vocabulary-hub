import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

/**
 * An input field with a clear button and typical search styling: rounded corners
 */
@Component({
  selector: 'app-search-input',
  templateUrl: './search-input.component.html',
  styleUrls: ['./search-input.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, InputTextModule, FormsModule],
})
export class SearchInputComponent implements OnInit {
  @Input() query!: string;
  @Input() placeholder: string = '';
  @Output() queryChange = new EventEmitter<string>();
  @ViewChild('search') search!: ElementRef<HTMLInputElement>;

  constructor() {}

  ngOnInit(): void {}

  setQuery(query: string) {
    this.queryChange.emit(query);
  }

  @HostListener('document:keydown.control.k', ['$event'])
  focusSearchField(e: KeyboardEvent) {
    e.preventDefault();
    this.search.nativeElement.focus();
  }
}
