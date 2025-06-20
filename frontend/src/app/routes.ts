import { Routes } from '@angular/router';
import { routes as generatedRoutes } from './generated/project.module';
import { HomepageComponent } from './ui/homepage/homepage.component';
import { CodelistComponent } from './ui/codelist/codelist/codelist.component';
import { CodelistsComponent } from './ui/codelist/codelists/codelists.component';
import { ProjectsComponent } from './ui/project/projects/projects.component';
import { MessageModelTreeviewComponent } from './ui/message-model/message-model-treeview/message-model-treeview.component';
import { MessageModelComponent } from './ui/message-model/message-model/message-model.component';
import { OntologyComponent } from './ui/ontology/ontology/ontology.component';
import { IssuesComponent } from './ui/issue/issues/issues.component';
import { IssueComponent } from './ui/issue/issue/issue.component';
import { TreeviewRedirectComponent } from './ui/message-model/treeview-redirect/treeview-redirect.component';
import { LoginComponent } from './ui/login/login.component';
import { ValidatorComponent } from './ui/validator/validator.component';
import { IssueNewComponent } from './ui/issue/issue-new/issue-new.component';
import { WizardCreateComponent } from './ui/message-model/wizard-create/wizard-create.component';
import { WizardMessageTreeviewComponent } from './ui/message-model/wizard-message-treeview/wizard-message-treeview.component';
import { WizardExportComponent } from './ui/message-model/wizard-export/wizard-export.component';
import { TechnicalStandardComponent } from './ui/technical-standard/technical-standard/technical-standard.component';
import { TaxonomyComponent } from './ui/taxonomy/taxonomy/taxonomy.component';
import { TaxonomyTreeviewComponent } from './ui/taxonomy/taxonomy-treeview/taxonomy-treeview.component';
import { ExternalSpecificationComponent } from './ui/external-specificiation/external-specificiation/external-specificiation.component';
import { GroupsComponent } from './ui/group/groups/groups.component';
import { GroupComponent } from './ui/group/group/group.component';
import { ToastTestComponent } from './ui/toast/toast-test/toast-test.component';
import { ConceptViewComponent } from './ui/taxonomy/concept-view/concept-view.component';
import { JsonSchemaSpecificationComponent } from './ui/json-schema-specification/json-schema-specification/json-schema-specification.component';
import { WizardMessageModelEditComponent } from './ui/message-model/wizard-message-model-edit/wizard-message-model-edit.component';
import { EditUploadExtendedComponent } from './ui/upload/edit-upload-extended/edit-upload-extended.component';
import { SetProjectWrapperComponent } from './ui/specification/set-project-wrapper/set-project-wrapper.component';
import { SpecificationType } from './ui/specification/specification.service';
import { OntologyTreeviewComponent } from './ui/ontology/ontology-treeview/ontology-treeview.component';
import { NotificationSettingsComponent } from './ui/user/notification-settings/notification-settings.component';
import { OrganisationsUiComponent } from './ui/organisation/organisations-ui/organisations-ui.component';

export const routes: Routes = [
  /* Homepage */
  { path: '', component: HomepageComponent, title: '' },

  /* Group */
  {
    path: 'groups',
    component: GroupsComponent,
    title: 'Groups',
  },
  {
    path: 'group/:id',
    component: GroupComponent,
    title: 'Group',
  },

  /* Codelist */
  { path: 'codelists', component: CodelistsComponent, title: 'Codelists' },
  { path: 'codelist', component: CodelistComponent, title: 'Codelist' },
  { path: 'codelist/:id', component: CodelistComponent, title: 'Codelist' },

  /* Project */
  {
    path: 'specifications',
    component: ProjectsComponent,
    title: 'Specifications',
  },

  /* Message model */
  {
    path: 'message-model/:id',
    component: MessageModelComponent,
    title: 'Message model specification',
  },
  {
    path: 'message-model/wizard/new',
    component: WizardCreateComponent,
    title: 'Create message model',
  },
  {
    path: 'message-model/wizard/step-1/:messageId',
    component: WizardMessageModelEditComponent,
    title: 'Edit message model',
  },
  {
    // Override generated interface url, to point to wizard step 1 edit
    path: 'edit-message-model-version/:messageModelVersionId',
    component: WizardMessageModelEditComponent,
    title: 'Edit message model',
  },
  {
    path: 'message-model/wizard/step-2/:messageId',
    component: WizardMessageTreeviewComponent,
    title: 'Message specification',
    data: { showFooter: false, contentPadding: 'small' },
  },
  {
    path: 'message-model/wizard/step-3/:messageId',
    component: WizardExportComponent,
    title: 'Export message',
  },
  {
    path: 'message-model-tree/:messageId',
    component: MessageModelTreeviewComponent,
    title: 'Specification',
    data: { showFooter: false, contentPadding: 'small' },
  },
  {
    // Redirect from _ifcs_ generated link to message-model/:messageId
    // We use a seperate redirect component instead of Angular's route 'redirectTo' functionality
    // because we need to set additional query params
    path: 'treeview/:elementId',
    component: TreeviewRedirectComponent,
    title: 'Redirecting',
  },

  /* Ontology */
  {
    path: 'edit-ontology-model/:id',
    component: SetProjectWrapperComponent,
    title: 'Edit ontology model',
    data: { specType: SpecificationType.Ontology },
  },
  {
    path: 'ontology/:id',
    component: OntologyComponent,
    title: 'Ontology',
  },
  {
    path: 'ontology/treeview/:ontologyVersionId',
    component: OntologyTreeviewComponent,
    title: 'Ontology treeview',
    data: { showFooter: false, contentPadding: 'small' },
  },

  /* Organisation */
  {
    // Override generated interface url
    path: 'organizations',
    component: OrganisationsUiComponent,
    title: 'Organizations',
  },

  /* Taxonomy */
  {
    path: 'edit-taxonomy/:id',
    component: SetProjectWrapperComponent,
    title: 'Edit Taxonomy',
    data: { specType: SpecificationType.Taxonomy },
  },
  {
    path: 'taxonomy/:id',
    component: TaxonomyComponent,
    title: 'Taxonomy',
  },
  {
    path: 'taxonomy/treeview/:taxonomyVersionId',
    component: TaxonomyTreeviewComponent,
    title: 'Taxonomy treeview',
    data: { showFooter: false, contentPadding: 'small' },
  },
  {
    path: 'taxonomy/concept/:id',
    component: ConceptViewComponent,
    title: 'Taxonomy concept',
  },
  {
    path: 'conceptview/:id',
    redirectTo: 'taxonomy/concept/:id',
    pathMatch: 'full',
  },

  /* Technical standard */
  {
    path: 'edit-technical-standard/:id',
    component: SetProjectWrapperComponent,
    title: 'Edit technical standard',
    data: { specType: SpecificationType.TechnicalStandard },
  },
  {
    path: 'technical-standard/:id',
    component: TechnicalStandardComponent,
    title: 'Technical standard',
  },

  /* External specification */
  {
    path: 'edit-external-specification/:id',
    component: SetProjectWrapperComponent,
    title: 'Edit external specification',
    data: { specType: SpecificationType.ExternalSpecification },
  },
  {
    path: 'external-specification/:id',
    component: ExternalSpecificationComponent,
    title: 'External specification',
  },

  /* Json schema specification */
  {
    path: 'edit-json-schema-specification/:id',
    component: SetProjectWrapperComponent,
    title: 'Edit Json Schema Specification',
    data: { specType: SpecificationType.JsonSchema },
  },
  {
    path: 'json-schema-specification/:id',
    component: JsonSchemaSpecificationComponent,
    title: 'Json schema specification',
  },

  /* Issue */
  {
    path: 'issues',
    component: IssuesComponent,
    title: 'Issues',
  },
  {
    path: 'issue/new',
    component: IssueNewComponent,
    title: 'New issue',
  },
  {
    path: 'issue/:id',
    component: IssueComponent,
    title: 'Issue',
  },
  {
    // Alternative route for issue. Overwrites the generated interface
    path: 'change-request/:id',
    redirectTo: 'issue/:id',
    pathMatch: 'full',
  },

  /* Validator */
  {
    // This way the component isn't re-rendered when the parameter is added
    // https://stackoverflow.com/a/49159166/146738
    path: 'validator',
    redirectTo: 'validator/',
    pathMatch: 'full',
  },
  {
    path: 'validator/:syntaxId',
    component: ValidatorComponent,
    title: 'Validator',
  },

  /* Security */
  {
    path: 'login',
    component: LoginComponent,
    title: 'Log in',
  },

  /* User */
  {
    path: 'my-settings',
    component: NotificationSettingsComponent,
    title: 'Notification settings',
  },

  /* Upload */
  {
    // Override generated edit-upload to extend it
    path: 'edit-upload/:fileObjectId',
    component: EditUploadExtendedComponent,
    title: 'Edit upload',
  },

  /* Test */
  {
    path: 'toast-test',
    component: ToastTestComponent,
    title: 'Toast test',
  },
  ...generatedRoutes,
];
