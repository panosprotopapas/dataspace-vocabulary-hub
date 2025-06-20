import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { BackendService } from 'src/app/generated/backend.service';
import { CodelistInterface } from 'src/app/generated/codelist/codelist.interface';
import { CodelistEntriesComponent } from '../codelist-entries/codelist-entries.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-codelist-expandable',
  templateUrl: './codelist-expandable.component.html',
  styleUrls: ['./codelist-expandable.component.scss'],
  standalone: true,
  imports: [RouterLink, CodelistEntriesComponent],
})
export class CodelistExpandableComponent implements OnChanges {
  @Input() id: string;

  codelist?: CodelistInterface;
  expanded = false;

  constructor(private backend: BackendService) {}

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.id != this.codelist?._id_) {
      this.backend.getCodelist(this.id).subscribe((codelist) => {
        this.codelist = codelist;
      });
    }
  }

  toggle() {
    this.expanded = !this.expanded;
  }
}
