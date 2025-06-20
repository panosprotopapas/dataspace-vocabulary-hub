import { Component, OnInit, signal, viewChild } from '@angular/core';
import { ProjectModule } from '../../../generated/project.module';
import { ActivatedRoute } from '@angular/router';
import { EditJsonSchemaSpecificationComponent } from 'src/app/generated/edit-json-schema-specification/edit-json-schema-specification.component';
import { SpecificationType } from 'src/app/ui/specification/specification.service';

/**
 * A wrapper that sets the project that was passed in the URL,
 * for several generated interfaces.
 */
@Component({
  selector: 'app-set-project-wrapper',
  standalone: true,
  imports: [ProjectModule],
  templateUrl: './set-project-wrapper.component.html',
  styleUrl: './set-project-wrapper.component.scss',
})
export class SetProjectWrapperComponent implements OnInit {
  specType = signal<SpecificationType | undefined>(undefined);
  SpecificationType = SpecificationType;
  generatedComponent =
    viewChild<EditJsonSchemaSpecificationComponent>('generatedComponent');

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.specType.set(this.route.snapshot.data['specType']);
    if (!this.specType()) {
      console.error(
        'Please pass a specType to CreateSpecSetProjectComponent using `data: { specType: SpecificationType.XXXX }` in the route',
      );
    }
  }

  onResourceLoaded() {
    /* Set project by calling patch() on generated interface */
    const projectId = this.route.snapshot.queryParamMap.get('projectId');

    if (projectId) {
      this.generatedComponent()
        ?.patch(
          this.generatedComponent()!.resource.data._path_,
          [{ op: 'add', path: 'Project', value: projectId }],
          { showNotifications: false },
        )
        .subscribe();
    }
  }
}
