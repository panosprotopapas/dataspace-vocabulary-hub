import { Component, Input } from '@angular/core';
import { ConceptviewInterface } from 'src/app/generated/conceptview/conceptview.interface';
import { ElementInterface } from 'src/app/generated/element/element.interface';
import { IssuesService } from 'src/app/ui/issue/issues.service';
import { RouterLink } from '@angular/router';

type Issues =
  | ElementInterface['artefact']['issues']
  | ConceptviewInterface['artefact']['issues'];
type Issue = Issues[0];

/**
 * Small clickable list of issues for use on element/concept details
 */
@Component({
  selector: 'app-issues-small-list',
  templateUrl: './issues-small-list.component.html',
  styleUrls: ['./issues-small-list.component.scss'],
  standalone: true,
  imports: [RouterLink],
})
export class IssuesSmallListComponent {
  @Input() issues: Issues;

  constructor(public issueHelper: IssuesService) {}

  /**
   * We need this extra return type because typescript gets confused otherwise.
   */
  getIssues(): Issue[] {
    return this.issues;
  }
}
