import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { isEllipsisActive } from 'src/app/util/dom';
import { Concept } from '../concept.class';
import { ConceptTreeOptions } from '../concept-tree/concept-tree.component';
import { TooltipModule } from 'primeng/tooltip';
import { NgClass } from '@angular/common';

/**
 * View for a single concept in concept-tree, and its children (recursive)
 */
@Component({
  selector: 'app-concept-leaf',
  templateUrl: './concept-leaf.component.html',
  styleUrls: ['./concept-leaf.component.scss'],
  standalone: true,
  imports: [NgClass, TooltipModule],
})
export class ConceptLeafComponent implements OnInit {
  @Input() concept: Concept;
  @Input() options: ConceptTreeOptions;
  @ViewChild('label') label: ElementRef<HTMLDivElement>;
  @Output() selectConcept = new EventEmitter<SelectConceptEvent>();

  tooltipDisabled = true;

  constructor() {}

  ngOnInit(): void {}

  get collapsed() {
    return this.concept.collapsed;
  }

  toggle(event: MouseEvent) {
    if (event.ctrlKey) {
      // Control-click: expand/collapse all children recursively
      this.concept.setCollapsedRecursive(!this.concept.collapsed);
    } else {
      this.concept.collapsed = !this.concept.collapsed;
    }
  }

  onSelect(event: MouseEvent) {
    // Auto expand on select
    this.concept.collapsed = false;

    this.selectConcept.emit({
      path: [this.concept],
      ctrlKey: event.ctrlKey,
    });
  }

  onChildSelect(event: SelectConceptEvent) {
    this.selectConcept.emit({
      path: [this.concept, ...event.path],
      ctrlKey: event.ctrlKey,
    });
  }

  get isSelected(): boolean {
    return this.options.selectedConceptIds.includes(this.concept.id);
  }

  mouseEnterLabel() {
    this.tooltipDisabled = !isEllipsisActive(this.label.nativeElement);
  }
}

export interface SelectConceptEvent {
  path: Concept[];
  ctrlKey: boolean;
}
