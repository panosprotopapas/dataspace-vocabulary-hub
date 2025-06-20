import { Component, input } from '@angular/core';
import { IssueView } from 'src/app/generated/project.views';
import { RouterLink } from '@angular/router';
import { Object } from 'src/app/generated/project.concepts';

/**
 * A small issue link, with #31 number as text, and title on mouse hover.
 */
@Component({
  selector: 'app-issue-link',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './issue-link.component.html',
  styleUrl: './issue-link.component.scss',
})
export class IssueLinkComponent {
  issue = input.required<{
    _id_: string;
    iid: number;
    title: string;
    isOpen: boolean;
  }>();
}
