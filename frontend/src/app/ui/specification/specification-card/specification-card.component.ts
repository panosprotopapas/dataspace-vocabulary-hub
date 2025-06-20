import { Component, HostBinding, Input, OnInit } from '@angular/core';
import { ProjectsInterface } from 'src/app/generated/projects/projects.interface';
import {
  SpecificationService,
  SpecificationType,
} from 'src/app/ui/specification/specification.service';
import { serviceOrigin } from 'src/app/shared_sth/globals';
import { stripMarkdown } from 'src/app/util/string';
import { Observable, map } from 'rxjs';
import { EvalidatorInfo, SyntaxBinding } from '../../validator/validator.model';
import { FileObjectViewComponent } from '../../general/file-object-view/file-object-view.component';
import { SharedModule } from 'primeng/api';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { NgTemplateOutlet, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

type Specification = ProjectsInterface[0]['specifications'][0];
type Version = ProjectsInterface[0]['specifications'][0]['versions'][0];

@Component({
  selector: 'app-specification-card, [app-specification-card]',
  templateUrl: './specification-card.component.html',
  styleUrls: ['./specification-card.component.scss'],
  standalone: true,
  imports: [
    RouterLink,
    NgTemplateOutlet,
    OverlayPanelModule,
    SharedModule,
    FileObjectViewComponent,
    AsyncPipe,
  ],
})
export class SpecificationCardComponent implements OnInit {
  @Input() specification: Specification;
  @Input() displayMode: 'card' | 'table-row' = 'card';

  @HostBinding('class.card-row-mode') cardRowMode: boolean = false;
  @HostBinding('class.table-row-mode') tableRowMode: boolean = false;

  specificationType: SpecificationType;
  highlightedVersion?: Version;
  descriptionOpen = false;
  validatorSyntaxBinding$: Observable<SyntaxBinding | null>;

  constructor(public specHelper: SpecificationService) {}

  ngOnInit(): void {
    this.specificationType = this.specHelper.getSpecificationType(
      this.specification,
    );

    this.highlightedVersion = this.specHelper.pickHighlightedVersion(
      this.specification,
    );

    this.validatorSyntaxBinding$ = this.specHelper.validatorInfoOrNull$.pipe(
      map((x) => {
        if (x) {
          return this.findSyntaxBinding(x, this.highlightedVersion);
        } else {
          return null;
        }
      }),
    );

    this.tableRowMode = this.displayMode == 'table-row';
    this.cardRowMode = this.displayMode == 'card';
  }

  hasIcon(): boolean {
    return (
      this.specification.iconFileObject !== null ||
      this.specification.iconFile !== null
    );
  }

  getIconUrl() {
    if (this.specification.iconFileObject) {
      const iconObject = this.specification.iconFileObject;
      return [
        serviceOrigin,
        iconObject._view_.apiPath,
        iconObject._id_,
        iconObject._view_.fileName,
      ].join('/');
    }

    if (this.specification.iconFile) {
      return [serviceOrigin, this.specification.iconFile].join('/');
    }
    return null;
  }

  isMessageModel() {
    return this.specificationType === SpecificationType.MessageModel;
  }

  isOntology() {
    return this.specificationType === SpecificationType.Ontology;
  }

  findSyntaxBinding(
    info: EvalidatorInfo,
    version?: Version,
  ): SyntaxBinding | null {
    if (version === undefined) {
      return null;
    }

    const allVersions = info.projects.flatMap((x) =>
      x.specifications.flatMap((x) => x.versions),
    );

    const syntaxBindings =
      allVersions.find((v) => v._id_ === version._id_)?.syntaxBindings ?? [];

    return syntaxBindings.filter((s) => s.enabled)[0];
  }

  getDescription() {
    return (
      this.specification.shortDescription ||
      stripMarkdown(this.specification.description)
    );
  }

  getOverviewRouterLink() {
    if (!this.specification) return;

    if (this.specification.messageModel) {
      return ['/message-model', this.specification.messageModel._id_];
    }
    if (this.specification.ontology) {
      return ['/ontology', this.specification.ontology._id_];
    }
    if (this.specification.technicalSpec) {
      return ['/technical-standard', this.specification.technicalSpec._id_];
    }
    if (this.specification.taxonomy) {
      return ['/taxonomy', this.specification.taxonomy._id_];
    }
    if (this.specification.externalSpec) {
      return ['/external-specification', this.specification.externalSpec._id_];
    }
    if (this.specification.jsonSchemaSpec) {
      return [
        '/json-schema-specification',
        this.specification.jsonSchemaSpec._id_,
      ];
    }

    return [];
  }

  handleMissingImage(event: Event) {
    const element = event.target as HTMLImageElement;
    element.src = 'assets/images/image-missing.png';
  }
}
