/*
 * Generated code by Ampersand compiler
 * File:        project.module.ts
 * Template:    project.module.ts.txt
 * Context:     SemanticTreehouse
 */

// Imports
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { BackendService } from './backend.service';
// import { AppLayoutComponent } from '../layout/app.layout.component';
import { SharedModule } from '../shared/shared.module';
import { InterfaceRouteMap, INTERFACE_ROUTE_MAPPING_TOKEN } from '../config';
import { TabViewModule } from 'primeng/tabview';
import { TableModule } from 'primeng/table';
import { SpecOverviewLinkDirective } from '../ui/specification/spec-overview-link.directive';
import { OntologyClassPickerComponent } from '../shared/atomic-components/ontology-class-picker/ontology-class-picker.component';

import { AccountsComponent } from './accounts/accounts.component';
import { BrCategoryComponent } from './br-category/br-category.component';
import { BrusedbyComponent } from './brusedby/brusedby.component';
import { BusinessRuleComponent } from './business-rule/business-rule.component';
import { BusinessRulesComponent } from './business-rules/business-rules.component';
import { CodelistComponent } from './codelist/codelist.component';
import { CodelistsComponent } from './codelists/codelists.component';
import { CommunityPortalComponent } from './community-portal/community-portal.component';
import { ConceptviewComponent } from './conceptview/conceptview.component';
import { EditBrComponent } from './edit-br/edit-br.component';
import { EditConceptComponent } from './edit-concept/edit-concept.component';
import { EditJsonSchemaSpecificationComponent } from './edit-json-schema-specification/edit-json-schema-specification.component';
import { EditJsonSchemaSpecificationVersionComponent } from './edit-json-schema-specification-version/edit-json-schema-specification-version.component';
import { EditTaxonomyComponent } from './edit-taxonomy/edit-taxonomy.component';
import { EditCodelistEntryComponent } from './edit-codelist-entry/edit-codelist-entry.component';
import { EditCommunityComponent } from './edit-community/edit-community.component';
import { EditElementComponent } from './edit-element/edit-element.component';
import { EditExternalSpecVersionComponent } from './edit-external-spec-version/edit-external-spec-version.component';
import { EditExternalSpecificationComponent } from './edit-external-specification/edit-external-specification.component';
import { EditGroupComponent } from './edit-group/edit-group.component';
import { EditInterfaceComponent } from './edit-interface/edit-interface.component';
import { EditIssueComponent } from './edit-issue/edit-issue.component';
import { EditMeetingComponent } from './edit-meeting/edit-meeting.component';
import { EditMenuItemComponent } from './edit-menu-item/edit-menu-item.component';
import { EditMessageModelComponent } from './edit-message-model/edit-message-model.component';
import { EditMessageModelVersionComponent } from './edit-message-model-version/edit-message-model-version.component';
import { EditNavigationMenuComponent } from './edit-navigation-menu/edit-navigation-menu.component';
import { EditOntologyModelComponent } from './edit-ontology-model/edit-ontology-model.component';
import { EditOntologyVersionComponent } from './edit-ontology-version/edit-ontology-version.component';
import { EditProjectComponent } from './edit-project/edit-project.component';
import { EditReviewCommentComponent } from './edit-review-comment/edit-review-comment.component';
import { EditSubscriptionTypeComponent } from './edit-subscription-type/edit-subscription-type.component';
import { EditSyntaxBindingComponent } from './edit-syntax-binding/edit-syntax-binding.component';
import { EditTaxonomyVersionComponent } from './edit-taxonomy-version/edit-taxonomy-version.component';
import { EditTechnicalStandardComponent } from './edit-technical-standard/edit-technical-standard.component';
import { EditTechnicalStandardVersionComponent } from './edit-technical-standard-version/edit-technical-standard-version.component';
import { EditUploadComponent } from './edit-upload/edit-upload.component';
import { ExternalSpecificationComponent } from './external-specification/external-specification.component';
import { GroupComponent } from './group/group.component';
import { GroupsComponent } from './groups/groups.component';
import { JsonSchemaSpecificationComponent } from './json-schema-specification/json-schema-specification.component';
import { JsonSchemaSpecificationVersionComponent } from './json-schema-specification-version/json-schema-specification-version.component';
import { ListAllCommunitiesComponent } from './list-all-communities/list-all-communities.component';
import { ListAllInterfacesComponent } from './list-all-interfaces/list-all-interfaces.component';
import { ListAllMessageMappingsComponent } from './list-all-message-mappings/list-all-message-mappings.component';
import { ListAllProjectsComponent } from './list-all-projects/list-all-projects.component';
import { ListAllRolesComponent } from './list-all-roles/list-all-roles.component';
import { ListAllSpecificationsComponent } from './list-all-specifications/list-all-specifications.component';
import { ListAllUploadsComponent } from './list-all-uploads/list-all-uploads.component';
import { LoginHistoryComponent } from './login-history/login-history.component';
import { MessageMappingComponent } from './message-mapping/message-mapping.component';
import { MessageModelComponent } from './message-model/message-model.component';
import { MyAccountComponent } from './my-account/my-account.component';
import { NewEditAccountComponent } from './new-edit-account/new-edit-account.component';
import { NewEditCodelistComponent } from './new-edit-codelist/new-edit-codelist.component';
import { NewEditOrganizationComponent } from './new-edit-organization/new-edit-organization.component';
import { NewEditPersonComponent } from './new-edit-person/new-edit-person.component';
import { OntologyModelComponent } from './ontology-model/ontology-model.component';
import { OrganizationsComponent } from './organizations/organizations.component';
import { PeopleComponent } from './people/people.component';
import { ProjectsComponent } from './projects/projects.component';
import { RoleComponent } from './role/role.component';
import { TaxonomyComponent } from './taxonomy/taxonomy.component';
import { TechnicalStandardComponent } from './technical-standard/technical-standard.component';
import { TreeviewComponent } from './treeview/treeview.component';
import { ViewAccountComponent } from './view-account/view-account.component';
import { ViewOrganizationComponent } from './view-organization/view-organization.component';
import { ViewReviewCommentsComponent } from './view-review-comments/view-review-comments.component';
import { SettingsComponent } from './settings/settings.component';

// Routes
export const routes: Routes = [
  {
    path: 'accounts',
    component: AccountsComponent,
    title: 'Accounts',
  },
  {
    path: 'br-category/:id',
    component: BrCategoryComponent,
    title: 'BR Category',
  },
  {
    path: 'brusedby/:id',
    component: BrusedbyComponent,
    title: 'BrUsedBy',
  },
  {
    path: 'business-rule/:id',
    component: BusinessRuleComponent,
    title: 'Business rule',
  },
  {
    path: 'business-rules',
    component: BusinessRulesComponent,
    title: 'Business rules',
  },
  {
    path: 'codelist/:id',
    component: CodelistComponent,
    title: 'Codelist',
  },
  {
    path: 'codelists',
    component: CodelistsComponent,
    title: 'Codelists',
  },
  {
    path: 'community-portal',
    component: CommunityPortalComponent,
    title: 'Community portal',
  },
  {
    path: 'conceptview/:id',
    component: ConceptviewComponent,
    title: 'ConceptView',
  },
  {
    path: 'edit-br/:id',
    component: EditBrComponent,
    title: 'Edit BR',
  },
  {
    path: 'edit-concept/:id',
    component: EditConceptComponent,
    title: 'Edit Concept',
  },
  {
    path: 'edit-json-schema-specification/:id',
    component: EditJsonSchemaSpecificationComponent,
    title: 'Edit Json Schema Specification',
  },
  {
    path: 'edit-json-schema-specification-version/:id',
    component: EditJsonSchemaSpecificationVersionComponent,
    title: 'Edit Json Schema Specification version',
  },
  {
    path: 'edit-taxonomy/:id',
    component: EditTaxonomyComponent,
    title: 'Edit Taxonomy',
  },
  {
    path: 'edit-codelist-entry/:id',
    component: EditCodelistEntryComponent,
    title: 'Edit codelist entry',
  },
  {
    path: 'edit-community/:id',
    component: EditCommunityComponent,
    title: 'Edit community',
  },
  {
    path: 'edit-element/:id',
    component: EditElementComponent,
    title: 'Edit element',
  },
  {
    path: 'edit-external-spec-version/:id',
    component: EditExternalSpecVersionComponent,
    title: 'Edit external spec version',
  },
  {
    path: 'edit-external-specification/:id',
    component: EditExternalSpecificationComponent,
    title: 'Edit external specification',
  },
  {
    path: 'edit-group/:id',
    component: EditGroupComponent,
    title: 'Edit group',
  },
  {
    path: 'edit-interface/:id',
    component: EditInterfaceComponent,
    title: 'Edit interface',
  },
  {
    path: 'edit-issue/:id',
    component: EditIssueComponent,
    title: 'Edit issue',
  },
  {
    path: 'edit-meeting/:id',
    component: EditMeetingComponent,
    title: 'Edit meeting',
  },
  {
    path: 'edit-menu-item/:id',
    component: EditMenuItemComponent,
    title: 'Edit menu item',
  },
  {
    path: 'edit-message-model/:id',
    component: EditMessageModelComponent,
    title: 'Edit message model',
  },
  {
    path: 'edit-message-model-version/:id',
    component: EditMessageModelVersionComponent,
    title: 'Edit message model version',
  },
  {
    path: 'edit-navigation-menu',
    component: EditNavigationMenuComponent,
    title: 'Edit navigation menu',
  },
  {
    path: 'edit-ontology-model/:id',
    component: EditOntologyModelComponent,
    title: 'Edit ontology model',
  },
  {
    path: 'edit-ontology-version/:id',
    component: EditOntologyVersionComponent,
    title: 'Edit ontology version',
  },
  {
    path: 'edit-project/:id',
    component: EditProjectComponent,
    title: 'Edit project',
  },
  {
    path: 'edit-review-comment/:id',
    component: EditReviewCommentComponent,
    title: 'Edit review comment',
  },
  {
    path: 'edit-subscription-type/:id',
    component: EditSubscriptionTypeComponent,
    title: 'Edit subscription type',
  },
  {
    path: 'edit-syntax-binding/:id',
    component: EditSyntaxBindingComponent,
    title: 'Edit syntax binding',
  },
  {
    path: 'edit-taxonomy-version/:id',
    component: EditTaxonomyVersionComponent,
    title: 'Edit taxonomy version',
  },
  {
    path: 'edit-technical-standard/:id',
    component: EditTechnicalStandardComponent,
    title: 'Edit technical standard',
  },
  {
    path: 'edit-technical-standard-version/:id',
    component: EditTechnicalStandardVersionComponent,
    title: 'Edit technical standard version',
  },
  {
    path: 'edit-upload/:id',
    component: EditUploadComponent,
    title: 'Edit upload',
  },
  {
    path: 'external-specification/:id',
    component: ExternalSpecificationComponent,
    title: 'External specification',
  },
  {
    path: 'group/:id',
    component: GroupComponent,
    title: 'Group',
  },
  {
    path: 'groups',
    component: GroupsComponent,
    title: 'Groups',
  },
  {
    path: 'json-schema-specification/:id',
    component: JsonSchemaSpecificationComponent,
    title: 'Json Schema Specification',
  },
  {
    path: 'json-schema-specification-version/:id',
    component: JsonSchemaSpecificationVersionComponent,
    title: 'Json Schema Specification version',
  },
  {
    path: 'list-all-communities',
    component: ListAllCommunitiesComponent,
    title: 'List all communities',
  },
  {
    path: 'list-all-interfaces',
    component: ListAllInterfacesComponent,
    title: 'List all interfaces',
  },
  {
    path: 'list-all-message-mappings',
    component: ListAllMessageMappingsComponent,
    title: 'List all message mappings',
  },
  {
    path: 'list-all-projects',
    component: ListAllProjectsComponent,
    title: 'List all projects',
  },
  {
    path: 'list-all-roles',
    component: ListAllRolesComponent,
    title: 'List all roles',
  },
  {
    path: 'list-all-specifications',
    component: ListAllSpecificationsComponent,
    title: 'List all specifications',
  },
  {
    path: 'list-all-uploads',
    component: ListAllUploadsComponent,
    title: 'List all uploads',
  },
  {
    path: 'login-history/:id',
    component: LoginHistoryComponent,
    title: 'Login history',
  },
  {
    path: 'message-mapping/:id',
    component: MessageMappingComponent,
    title: 'Message mapping',
  },
  {
    path: 'message-model/:id',
    component: MessageModelComponent,
    title: 'Message model',
  },
  {
    path: 'my-account',
    component: MyAccountComponent,
    title: 'My account',
  },
  {
    path: 'new-edit-account/:id',
    component: NewEditAccountComponent,
    title: 'New/edit account',
  },
  {
    path: 'new-edit-codelist/:id',
    component: NewEditCodelistComponent,
    title: 'New/edit codelist',
  },
  {
    path: 'new-edit-organization/:id',
    component: NewEditOrganizationComponent,
    title: 'New/edit organization',
  },
  {
    path: 'new-edit-person/:id',
    component: NewEditPersonComponent,
    title: 'New/edit person',
  },
  {
    path: 'ontology-model/:id',
    component: OntologyModelComponent,
    title: 'Ontology model',
  },
  {
    path: 'organizations',
    component: OrganizationsComponent,
    title: 'Organizations',
  },
  {
    path: 'people',
    component: PeopleComponent,
    title: 'People',
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    title: 'Projects',
  },
  {
    path: 'role/:id',
    component: RoleComponent,
    title: 'Role',
  },
  {
    path: 'taxonomy/:id',
    component: TaxonomyComponent,
    title: 'Taxonomy',
  },
  {
    path: 'technical-standard/:id',
    component: TechnicalStandardComponent,
    title: 'Technical standard',
  },
  {
    path: 'treeview/:id',
    component: TreeviewComponent,
    title: 'TreeView',
  },
  {
    path: 'view-account/:id',
    component: ViewAccountComponent,
    title: 'View account',
  },
  {
    path: 'view-organization/:id',
    component: ViewOrganizationComponent,
    title: 'View organization',
  },
  {
    path: 'view-review-comments/:id',
    component: ViewReviewCommentsComponent,
    title: 'View review comments',
  },
  {
    path: 'settings',
    component: SettingsComponent,
    title: 'settings',
  },
  
];

// Menu
export const menuItems: MenuItem[] = [
  {
    label: 'Project',
    items: [
      {
        label: 'Accounts',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/accounts'],
      },
      {
        label: 'Business rules',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/business-rules'],
      },
      {
        label: 'Codelists',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/codelists'],
      },
      {
        label: 'Community portal',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/community-portal'],
      },
      {
        label: 'Edit navigation menu',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/edit-navigation-menu'],
      },
      {
        label: 'Groups',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/groups'],
      },
      {
        label: 'List all communities',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/list-all-communities'],
      },
      {
        label: 'List all interfaces',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/list-all-interfaces'],
      },
      {
        label: 'List all message mappings',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/list-all-message-mappings'],
      },
      {
        label: 'List all projects',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/list-all-projects'],
      },
      {
        label: 'List all roles',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/list-all-roles'],
      },
      {
        label: 'List all specifications',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/list-all-specifications'],
      },
      {
        label: 'List all uploads',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/list-all-uploads'],
      },
      {
        label: 'My account',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/my-account'],
      },
      {
        label: 'Organizations',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/organizations'],
      },
      {
        label: 'People',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/people'],
      },
      {
        label: 'Projects',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/projects'],
      },
      {
        label: 'settings',
        icon: 'pi pi-fw pi-bars',
        routerLink: ['/settings'],
      },
    ],
  },
];

// Interface to route mapping
const INTERFACE_ROUTE_MAP: InterfaceRouteMap = {
  Accounts: '/accounts',
  BR_32_Category: '/br-category',
  BrUsedBy: '/brusedby',
  Business_32_rule: '/business-rule',
  Business_32_rules: '/business-rules',
  Codelist: '/codelist',
  Codelists: '/codelists',
  Community_32_portal: '/community-portal',
  ConceptView: '/conceptview',
  Edit_32_BR: '/edit-br',
  Edit_32_Concept: '/edit-concept',
  Edit_32_Json_32_Schema_32_Specification: '/edit-json-schema-specification',
  Edit_32_Json_32_Schema_32_Specification_32_version: '/edit-json-schema-specification-version',
  Edit_32_Taxonomy: '/edit-taxonomy',
  Edit_32_codelist_32_entry: '/edit-codelist-entry',
  Edit_32_community: '/edit-community',
  Edit_32_element: '/edit-element',
  Edit_32_external_32_spec_32_version: '/edit-external-spec-version',
  Edit_32_external_32_specification: '/edit-external-specification',
  Edit_32_group: '/edit-group',
  Edit_32_interface: '/edit-interface',
  Edit_32_issue: '/edit-issue',
  Edit_32_meeting: '/edit-meeting',
  Edit_32_menu_32_item: '/edit-menu-item',
  Edit_32_message_32_model: '/edit-message-model',
  Edit_32_message_32_model_32_version: '/edit-message-model-version',
  Edit_32_navigation_32_menu: '/edit-navigation-menu',
  Edit_32_ontology_32_model: '/edit-ontology-model',
  Edit_32_ontology_32_version: '/edit-ontology-version',
  Edit_32_project: '/edit-project',
  Edit_32_review_32_comment: '/edit-review-comment',
  Edit_32_subscription_32_type: '/edit-subscription-type',
  Edit_32_syntax_32_binding: '/edit-syntax-binding',
  Edit_32_taxonomy_32_version: '/edit-taxonomy-version',
  Edit_32_technical_32_standard: '/edit-technical-standard',
  Edit_32_technical_32_standard_32_version: '/edit-technical-standard-version',
  Edit_32_upload: '/edit-upload',
  External_32_specification: '/external-specification',
  Group: '/group',
  Groups: '/groups',
  Json_32_Schema_32_Specification: '/json-schema-specification',
  Json_32_Schema_32_Specification_32_version: '/json-schema-specification-version',
  List_32_all_32_communities: '/list-all-communities',
  List_32_all_32_interfaces: '/list-all-interfaces',
  List_32_all_32_message_32_mappings: '/list-all-message-mappings',
  List_32_all_32_projects: '/list-all-projects',
  List_32_all_32_roles: '/list-all-roles',
  List_32_all_32_specifications: '/list-all-specifications',
  List_32_all_32_uploads: '/list-all-uploads',
  Login_32_history: '/login-history',
  Message_32_mapping: '/message-mapping',
  Message_32_model: '/message-model',
  My_32_account: '/my-account',
  New_47_edit_32_account: '/new-edit-account',
  New_47_edit_32_codelist: '/new-edit-codelist',
  New_47_edit_32_organization: '/new-edit-organization',
  New_47_edit_32_person: '/new-edit-person',
  Ontology_32_model: '/ontology-model',
  Organizations: '/organizations',
  People: '/people',
  Projects: '/projects',
  Role: '/role',
  Taxonomy: '/taxonomy',
  Technical_32_standard: '/technical-standard',
  TreeView: '/treeview',
  View_32_account: '/view-account',
  View_32_organization: '/view-organization',
  View_32_review_32_comments: '/view-review-comments',
  settings: '/settings',
};

// Module
@NgModule({
  declarations: [
    AccountsComponent,
    BrCategoryComponent,
    BrusedbyComponent,
    BusinessRuleComponent,
    BusinessRulesComponent,
    CodelistComponent,
    CodelistsComponent,
    CommunityPortalComponent,
    ConceptviewComponent,
    EditBrComponent,
    EditConceptComponent,
    EditJsonSchemaSpecificationComponent,
    EditJsonSchemaSpecificationVersionComponent,
    EditTaxonomyComponent,
    EditCodelistEntryComponent,
    EditCommunityComponent,
    EditElementComponent,
    EditExternalSpecVersionComponent,
    EditExternalSpecificationComponent,
    EditGroupComponent,
    EditInterfaceComponent,
    EditIssueComponent,
    EditMeetingComponent,
    EditMenuItemComponent,
    EditMessageModelComponent,
    EditMessageModelVersionComponent,
    EditNavigationMenuComponent,
    EditOntologyModelComponent,
    EditOntologyVersionComponent,
    EditProjectComponent,
    EditReviewCommentComponent,
    EditSubscriptionTypeComponent,
    EditSyntaxBindingComponent,
    EditTaxonomyVersionComponent,
    EditTechnicalStandardComponent,
    EditTechnicalStandardVersionComponent,
    EditUploadComponent,
    ExternalSpecificationComponent,
    GroupComponent,
    GroupsComponent,
    JsonSchemaSpecificationComponent,
    JsonSchemaSpecificationVersionComponent,
    ListAllCommunitiesComponent,
    ListAllInterfacesComponent,
    ListAllMessageMappingsComponent,
    ListAllProjectsComponent,
    ListAllRolesComponent,
    ListAllSpecificationsComponent,
    ListAllUploadsComponent,
    LoginHistoryComponent,
    MessageMappingComponent,
    MessageModelComponent,
    MyAccountComponent,
    NewEditAccountComponent,
    NewEditCodelistComponent,
    NewEditOrganizationComponent,
    NewEditPersonComponent,
    OntologyModelComponent,
    OrganizationsComponent,
    PeopleComponent,
    ProjectsComponent,
    RoleComponent,
    TaxonomyComponent,
    TechnicalStandardComponent,
    TreeviewComponent,
    ViewAccountComponent,
    ViewOrganizationComponent,
    ViewReviewCommentsComponent,
    SettingsComponent,
  ],
  exports: [
    AccountsComponent,
    BrCategoryComponent,
    BrusedbyComponent,
    BusinessRuleComponent,
    BusinessRulesComponent,
    CodelistComponent,
    CodelistsComponent,
    CommunityPortalComponent,
    ConceptviewComponent,
    EditBrComponent,
    EditConceptComponent,
    EditJsonSchemaSpecificationComponent,
    EditJsonSchemaSpecificationVersionComponent,
    EditTaxonomyComponent,
    EditCodelistEntryComponent,
    EditCommunityComponent,
    EditElementComponent,
    EditExternalSpecVersionComponent,
    EditExternalSpecificationComponent,
    EditGroupComponent,
    EditInterfaceComponent,
    EditIssueComponent,
    EditMeetingComponent,
    EditMenuItemComponent,
    EditMessageModelComponent,
    EditMessageModelVersionComponent,
    EditNavigationMenuComponent,
    EditOntologyModelComponent,
    EditOntologyVersionComponent,
    EditProjectComponent,
    EditReviewCommentComponent,
    EditSubscriptionTypeComponent,
    EditSyntaxBindingComponent,
    EditTaxonomyVersionComponent,
    EditTechnicalStandardComponent,
    EditTechnicalStandardVersionComponent,
    EditUploadComponent,
    ExternalSpecificationComponent,
    GroupComponent,
    GroupsComponent,
    JsonSchemaSpecificationComponent,
    JsonSchemaSpecificationVersionComponent,
    ListAllCommunitiesComponent,
    ListAllInterfacesComponent,
    ListAllMessageMappingsComponent,
    ListAllProjectsComponent,
    ListAllRolesComponent,
    ListAllSpecificationsComponent,
    ListAllUploadsComponent,
    LoginHistoryComponent,
    MessageMappingComponent,
    MessageModelComponent,
    MyAccountComponent,
    NewEditAccountComponent,
    NewEditCodelistComponent,
    NewEditOrganizationComponent,
    NewEditPersonComponent,
    OntologyModelComponent,
    OrganizationsComponent,
    PeopleComponent,
    ProjectsComponent,
    RoleComponent,
    TaxonomyComponent,
    TechnicalStandardComponent,
    TreeviewComponent,
    ViewAccountComponent,
    ViewOrganizationComponent,
    ViewReviewCommentsComponent,
    SettingsComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule,
    TabViewModule,
    TableModule,
    SpecOverviewLinkDirective,
    OntologyClassPickerComponent,
  ],
  providers: [
    { provide: BackendService, useClass: BackendService },
    { provide: INTERFACE_ROUTE_MAPPING_TOKEN, useValue: INTERFACE_ROUTE_MAP },
  ],
})
export class ProjectModule {}