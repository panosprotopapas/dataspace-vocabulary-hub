import {
  Component,
  effect,
  ElementRef,
  input,
  output,
  Signal,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  Project,
  Specification,
  SyntaxBinding,
  ValidatorSelection,
  Version,
} from '../validator.model';
import { sortSemanticVersions } from 'src/app/util/sort';
import { EvalidatormessagesInterface } from 'src/app/generated/evalidatormessages/evalidatormessages.interface';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { last } from 'src/app/util/array';
import { ValidatorService } from '../validator.service';

@Component({
  selector: 'app-validator-selector',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './validator-selector.component.html',
  styleUrl: './validator-selector.component.scss',
})
export class ValidatorSelectorComponent {
  syntaxId = input<string>();
  syntaxSelected = output<ValidatorSelection>();

  readonly projects: Signal<EvalidatormessagesInterface>;

  selectedProject?: Project;
  selectedSpec?: Specification;
  selectedVersion?: Version;
  selectedSyntax?: SyntaxBinding;

  @ViewChild('form') form?: ElementRef<HTMLFormElement>;

  constructor(
    public auth: AuthService,
    public validatorService: ValidatorService,
  ) {
    this.projects = this.validatorService.projects;

    effect(() => {
      const syntaxId = this.syntaxId();

      if (syntaxId) {
        const result = this.validatorService.findSyntaxWithId(syntaxId);
        if (result) {
          this.set(result);
          this.onSyntaxSelected();
        } else {
          this.reset();
        }
      }
    });
  }

  reset() {
    console.log(this.form);
    this.form?.nativeElement.reset();
  }

  set(selected: ValidatorSelection) {
    this.selectedProject = selected.project;
    this.selectedSpec = selected.spec;
    this.selectedVersion = selected.version;
    this.selectedSyntax = selected.syntax;
  }

  enabledProjects() {
    return this.projects()
      .filter((project) =>
        project.specifications.some((messageModel) =>
          this.hasEnabledVersion(messageModel),
        ),
      )
      .sort((a, b) => a['seqNr'] - b['seqNr']);
  }

  enabledSpecifications() {
    if (!this.selectedProject) return [];

    return this.selectedProject.specifications
      .filter((spec) => this.hasEnabledVersion(spec))
      .sort((a, b) => a['seqNr'] - b['seqNr']);
  }

  enabledVersions() {
    if (!this.selectedSpec) return [];

    return this.selectedSpec.versions
      .filter((version) => this.hasEnabledSyntaxBinding(version))
      .sort((a, b) => sortSemanticVersions(a.versionId, b.versionId));
  }

  onProjectSelected() {
    // Reset selected spec, version and syntax
    this.set({ project: this.selectedProject });
    this.onSpecificationSelected();
  }

  onSpecificationSelected() {
    // Clear/fill selected version
    this.selectedVersion = this.selectedSpec
      ? last(this.enabledVersions()) // automatically fill selected version with the last item in versions
      : undefined;
    this.onVersionSelected();
  }

  onVersionSelected() {
    // Clear/fill selected syntax
    this.selectedSyntax = this.selectedVersion
      ? last(
          // Automatically fill selected syntax with the last item in syntaxBindings
          this.selectedVersion.syntaxBindings.filter(
            (syntax) => syntax.enabled,
          ) ?? [],
        )
      : undefined;
    this.onSyntaxSelected();
  }

  onSyntaxSelected() {
    this.syntaxSelected.emit({
      project: this.selectedProject,
      spec: this.selectedSpec,
      version: this.selectedVersion,
      syntax: this.selectedSyntax,
    });
  }

  private hasEnabledVersion(spec: Specification) {
    return spec.versions.some((version) =>
      this.hasEnabledSyntaxBinding(version),
    );
  }

  private hasEnabledSyntaxBinding(version: Version) {
    return version.syntaxBindings.some((syntax) => syntax.enabled);
  }
}
