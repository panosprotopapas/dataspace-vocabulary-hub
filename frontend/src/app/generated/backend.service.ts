/*
 * Generated code by Ampersand compiler
 * File:        backend.service.ts
 * Template:    backend.service.ts.txt
 * Context:     SemanticTreehouse
 */

import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpContext,
  HttpHeaders,
  HttpParams,
} from '@angular/common/http';
import { Observable } from 'rxjs';

type Options = {
  headers?:
    | HttpHeaders
    | {
        [header: string]: string | string[];
      };
  context?: HttpContext;
  observe?: 'body';
  params?:
    | HttpParams
    | {
        [param: string]:
          | string
          | number
          | boolean
          | ReadonlyArray<string | number | boolean>;
      };
  reportProgress?: boolean;
  responseType?: 'json';
  withCredentials?: boolean;
  transferCache?:
    | {
        includeHeaders?: string[];
      }
    | boolean;
};

import * as cpt from './project.concepts';

import { AccessibleinterfacesInterface } from './accessibleinterfaces/accessibleinterfaces.interface';
import { AccountforuseridInterface } from './accountforuserid/accountforuserid.interface';
import { AccountsInterface } from './accounts/accounts.interface';
import { AllspecificationsInterface } from './allspecifications/allspecifications.interface';
import { BrCategoryInterface } from './br-category/br-category.interface';
import { BrusedbyInterface } from './brusedby/brusedby.interface';
import { BusinessRuleInterface } from './business-rule/business-rule.interface';
import { BusinessRulesInterface } from './business-rules/business-rules.interface';
import { CodelistInterface } from './codelist/codelist.interface';
import { CodelistdataInterface } from './codelistdata/codelistdata.interface';
import { CodelistsInterface } from './codelists/codelists.interface';
import { CommunityPortalInterface } from './community-portal/community-portal.interface';
import { ConceptviewInterface } from './conceptview/conceptview.interface';
import { DomainorgsInterface } from './domainorgs/domainorgs.interface';
import { EvalidatormessagesInterface } from './evalidatormessages/evalidatormessages.interface';
import { EvalidatorprojectInterface } from './evalidatorproject/evalidatorproject.interface';
import { EvalidatorprojectsInterface } from './evalidatorprojects/evalidatorprojects.interface';
import { EditBrInterface } from './edit-br/edit-br.interface';
import { EditConceptInterface } from './edit-concept/edit-concept.interface';
import { EditJsonSchemaSpecificationInterface } from './edit-json-schema-specification/edit-json-schema-specification.interface';
import { EditJsonSchemaSpecificationVersionInterface } from './edit-json-schema-specification-version/edit-json-schema-specification-version.interface';
import { EditTaxonomyInterface } from './edit-taxonomy/edit-taxonomy.interface';
import { EditArtefactInterface } from './edit-artefact/edit-artefact.interface';
import { EditCodelistEntryInterface } from './edit-codelist-entry/edit-codelist-entry.interface';
import { EditCommunityInterface } from './edit-community/edit-community.interface';
import { EditElementInterface } from './edit-element/edit-element.interface';
import { EditExternalSpecVersionInterface } from './edit-external-spec-version/edit-external-spec-version.interface';
import { EditExternalSpecificationInterface } from './edit-external-specification/edit-external-specification.interface';
import { EditGroupInterface } from './edit-group/edit-group.interface';
import { EditInterfaceInterface } from './edit-interface/edit-interface.interface';
import { EditIssueInterface } from './edit-issue/edit-issue.interface';
import { EditMeetingInterface } from './edit-meeting/edit-meeting.interface';
import { EditMenuItemInterface } from './edit-menu-item/edit-menu-item.interface';
import { EditMessageModelInterface } from './edit-message-model/edit-message-model.interface';
import { EditMessageModelVersionInterface } from './edit-message-model-version/edit-message-model-version.interface';
import { EditNavigationMenuInterface } from './edit-navigation-menu/edit-navigation-menu.interface';
import { EditOntologyModelInterface } from './edit-ontology-model/edit-ontology-model.interface';
import { EditOntologyVersionInterface } from './edit-ontology-version/edit-ontology-version.interface';
import { EditProjectInterface } from './edit-project/edit-project.interface';
import { EditReviewCommentInterface } from './edit-review-comment/edit-review-comment.interface';
import { EditSubscriptionTypeInterface } from './edit-subscription-type/edit-subscription-type.interface';
import { EditSyntaxBindingInterface } from './edit-syntax-binding/edit-syntax-binding.interface';
import { EditTaxonomyVersionInterface } from './edit-taxonomy-version/edit-taxonomy-version.interface';
import { EditTechnicalStandardInterface } from './edit-technical-standard/edit-technical-standard.interface';
import { EditTechnicalStandardVersionInterface } from './edit-technical-standard-version/edit-technical-standard-version.interface';
import { EditUploadInterface } from './edit-upload/edit-upload.interface';
import { EditspecversioninfoInterface } from './editspecversioninfo/editspecversioninfo.interface';
import { ElementInterface } from './element/element.interface';
import { EvalidatorinfoInterface } from './evalidatorinfo/evalidatorinfo.interface';
import { ExampleobjectInterface } from './exampleobject/exampleobject.interface';
import { ExternalSpecificationInterface } from './external-specification/external-specification.interface';
import { GroupInterface } from './group/group.interface';
import { GroupsInterface } from './groups/groups.interface';
import { IssueInterface } from './issue/issue.interface';
import { IssuesInterface } from './issues/issues.interface';
import { JsonSchemaSpecificationInterface } from './json-schema-specification/json-schema-specification.interface';
import { JsonSchemaSpecificationVersionInterface } from './json-schema-specification-version/json-schema-specification-version.interface';
import { ListAllCommunitiesInterface } from './list-all-communities/list-all-communities.interface';
import { ListAllInterfacesInterface } from './list-all-interfaces/list-all-interfaces.interface';
import { ListAllMessageMappingsInterface } from './list-all-message-mappings/list-all-message-mappings.interface';
import { ListAllProjectsInterface } from './list-all-projects/list-all-projects.interface';
import { ListAllRolesInterface } from './list-all-roles/list-all-roles.interface';
import { ListAllSpecificationsInterface } from './list-all-specifications/list-all-specifications.interface';
import { ListAllUploadsInterface } from './list-all-uploads/list-all-uploads.interface';
import { LoginHistoryInterface } from './login-history/login-history.interface';
import { MessageMappingInterface } from './message-mapping/message-mapping.interface';
import { MessageModelInterface } from './message-model/message-model.interface';
import { MessagemappinginfoInterface } from './messagemappinginfo/messagemappinginfo.interface';
import { MessagespecificationdataInterface } from './messagespecificationdata/messagespecificationdata.interface';
import { MoveelementInterface } from './moveelement/moveelement.interface';
import { MyAccountInterface } from './my-account/my-account.interface';
import { NewEditAccountInterface } from './new-edit-account/new-edit-account.interface';
import { NewEditCodelistInterface } from './new-edit-codelist/new-edit-codelist.interface';
import { NewEditOrganizationInterface } from './new-edit-organization/new-edit-organization.interface';
import { NewEditPersonInterface } from './new-edit-person/new-edit-person.interface';
import { NewdiscussionpostInterface } from './newdiscussionpost/newdiscussionpost.interface';
import { NewissueInterface } from './newissue/newissue.interface';
import { OntologyModelInterface } from './ontology-model/ontology-model.interface';
import { OrganizationsInterface } from './organizations/organizations.interface';
import { PfAllrolesInterface } from './pf-allroles/pf-allroles.interface';
import { PfMenuitemsInterface } from './pf-menuitems/pf-menuitems.interface';
import { PeopleInterface } from './people/people.interface';
import { ProjectInterface } from './project/project.interface';
import { ProjectsInterface } from './projects/projects.interface';
import { ProjectscatalogInterface } from './projectscatalog/projectscatalog.interface';
import { ReleasenotesInterface } from './releasenotes/releasenotes.interface';
import { ReviewCommentInterface } from './review-comment/review-comment.interface';
import { RoleInterface } from './role/role.interface';
import { SessionvarsInterface } from './sessionvars/sessionvars.interface';
import { TaxonomyInterface } from './taxonomy/taxonomy.interface';
import { TaxonomydataInterface } from './taxonomydata/taxonomydata.interface';
import { TaxonomytreeInterface } from './taxonomytree/taxonomytree.interface';
import { TechnicalStandardInterface } from './technical-standard/technical-standard.interface';
import { TreeviewInterface } from './treeview/treeview.interface';
import { TreeviewtreeInterface } from './treeviewtree/treeviewtree.interface';
import { UpdatetreeInterface } from './updatetree/updatetree.interface';
import { ViewAccountInterface } from './view-account/view-account.interface';
import { ViewOrganizationInterface } from './view-organization/view-organization.interface';
import { ViewReviewCommentsInterface } from './view-review-comments/view-review-comments.interface';
import { OntologyversionInterface } from './ontologyversion/ontologyversion.interface';
import { SettingsInterface } from './settings/settings.interface';

@Injectable()
export class BackendService {
  apiDefaultOptions = { params: { metaData: false, navIfc: false } };

  constructor(private http: HttpClient) {}
  
  /********************************************************
   * API calls for components that have a UI component
   ********************************************************/
  public getAccounts(): Observable<AccountsInterface> {
    return this.http.get<AccountsInterface>(
      `resource/SESSION/1/Accounts`,
    );
  }

  public getBrCategory(id: string): Observable<BrCategoryInterface> {
    return this.http.get<BrCategoryInterface>(
      `resource/BRCategory/${id}/BR_32_Category`,
    );
  }

  public getBrusedby(id: string): Observable<BrusedbyInterface> {
    return this.http.get<BrusedbyInterface>(
      `resource/BusinessRule/${id}/BrUsedBy`,
    );
  }

  public getBusinessRule(id: string): Observable<BusinessRuleInterface> {
    return this.http.get<BusinessRuleInterface>(
      `resource/BusinessRule/${id}/Business_32_rule`,
    );
  }

  public getBusinessRules(): Observable<BusinessRulesInterface> {
    return this.http.get<BusinessRulesInterface>(
      `resource/SESSION/1/Business_32_rules`,
    );
  }

  public getCodelist(id: string): Observable<CodelistInterface> {
    return this.http.get<CodelistInterface>(
      `resource/Codelist/${id}/Codelist`,
    );
  }

  public getCodelists(): Observable<CodelistsInterface> {
    return this.http.get<CodelistsInterface>(
      `resource/SESSION/1/Codelists`,
    );
  }

  public getCommunityPortal(): Observable<CommunityPortalInterface> {
    return this.http.get<CommunityPortalInterface>(
      `resource/SESSION/1/Community_32_portal`,
    );
  }

  public getConceptview(id: string): Observable<ConceptviewInterface> {
    return this.http.get<ConceptviewInterface>(
      `resource/SkosConcept/${id}/ConceptView`,
    );
  }

  public getEditBr(id: string): Observable<EditBrInterface> {
    return this.http.get<EditBrInterface>(
      `resource/BusinessRule/${id}/Edit_32_BR`,
    );
  }

  public getEditConcept(id: string): Observable<EditConceptInterface> {
    return this.http.get<EditConceptInterface>(
      `resource/SkosConcept/${id}/Edit_32_Concept`,
    );
  }

  public getEditJsonSchemaSpecification(id: string): Observable<EditJsonSchemaSpecificationInterface> {
    return this.http.get<EditJsonSchemaSpecificationInterface>(
      `resource/JsonSchemaSpecification/${id}/Edit_32_Json_32_Schema_32_Specification`,
    );
  }

  public getEditJsonSchemaSpecificationVersion(id: string): Observable<EditJsonSchemaSpecificationVersionInterface> {
    return this.http.get<EditJsonSchemaSpecificationVersionInterface>(
      `resource/JsonSchemaSpecVersion/${id}/Edit_32_Json_32_Schema_32_Specification_32_version`,
    );
  }

  public getEditTaxonomy(id: string): Observable<EditTaxonomyInterface> {
    return this.http.get<EditTaxonomyInterface>(
      `resource/Taxonomy/${id}/Edit_32_Taxonomy`,
    );
  }

  public getEditCodelistEntry(id: string): Observable<EditCodelistEntryInterface> {
    return this.http.get<EditCodelistEntryInterface>(
      `resource/CodelistEntry/${id}/Edit_32_codelist_32_entry`,
    );
  }

  public getEditCommunity(id: string): Observable<EditCommunityInterface> {
    return this.http.get<EditCommunityInterface>(
      `resource/Community/${id}/Edit_32_community`,
    );
  }

  public getEditElement(id: string): Observable<EditElementInterface> {
    return this.http.get<EditElementInterface>(
      `resource/Element/${id}/Edit_32_element`,
    );
  }

  public getEditExternalSpecVersion(id: string): Observable<EditExternalSpecVersionInterface> {
    return this.http.get<EditExternalSpecVersionInterface>(
      `resource/ExternalSpecificationVersion/${id}/Edit_32_external_32_spec_32_version`,
    );
  }

  public getEditExternalSpecification(id: string): Observable<EditExternalSpecificationInterface> {
    return this.http.get<EditExternalSpecificationInterface>(
      `resource/ExternalSpecification/${id}/Edit_32_external_32_specification`,
    );
  }

  public getEditGroup(id: string): Observable<EditGroupInterface> {
    return this.http.get<EditGroupInterface>(
      `resource/Group/${id}/Edit_32_group`,
    );
  }

  public getEditInterface(id: string): Observable<EditInterfaceInterface> {
    return this.http.get<EditInterfaceInterface>(
      `resource/PF__Interface/${id}/Edit_32_interface`,
    );
  }

  public getEditIssue(id: string): Observable<EditIssueInterface> {
    return this.http.get<EditIssueInterface>(
      `resource/Issue/${id}/Edit_32_issue`,
    );
  }

  public getEditMeeting(id: string): Observable<EditMeetingInterface> {
    return this.http.get<EditMeetingInterface>(
      `resource/Meeting/${id}/Edit_32_meeting`,
    );
  }

  public getEditMenuItem(id: string): Observable<EditMenuItemInterface> {
    return this.http.get<EditMenuItemInterface>(
      `resource/PF__NavMenuItem/${id}/Edit_32_menu_32_item`,
    );
  }

  public getEditMessageModel(id: string): Observable<EditMessageModelInterface> {
    return this.http.get<EditMessageModelInterface>(
      `resource/MessageModel/${id}/Edit_32_message_32_model`,
    );
  }

  public getEditMessageModelVersion(id: string): Observable<EditMessageModelVersionInterface> {
    return this.http.get<EditMessageModelVersionInterface>(
      `resource/MessageModelVersion/${id}/Edit_32_message_32_model_32_version`,
    );
  }

  public getEditNavigationMenu(): Observable<EditNavigationMenuInterface> {
    return this.http.get<EditNavigationMenuInterface>(
      `resource/SESSION/1/Edit_32_navigation_32_menu`,
    );
  }

  public getEditOntologyModel(id: string): Observable<EditOntologyModelInterface> {
    return this.http.get<EditOntologyModelInterface>(
      `resource/Ontology/${id}/Edit_32_ontology_32_model`,
    );
  }

  public getEditOntologyVersion(id: string): Observable<EditOntologyVersionInterface> {
    return this.http.get<EditOntologyVersionInterface>(
      `resource/OntologyVersion/${id}/Edit_32_ontology_32_version`,
    );
  }

  public getEditProject(id: string): Observable<EditProjectInterface> {
    return this.http.get<EditProjectInterface>(
      `resource/Project/${id}/Edit_32_project`,
    );
  }

  public getEditReviewComment(id: string): Observable<EditReviewCommentInterface> {
    return this.http.get<EditReviewCommentInterface>(
      `resource/DiscussionPost/${id}/Edit_32_review_32_comment`,
    );
  }

  public getEditSubscriptionType(id: string): Observable<EditSubscriptionTypeInterface> {
    return this.http.get<EditSubscriptionTypeInterface>(
      `resource/SubscriptionType/${id}/Edit_32_subscription_32_type`,
    );
  }

  public getEditSyntaxBinding(id: string): Observable<EditSyntaxBindingInterface> {
    return this.http.get<EditSyntaxBindingInterface>(
      `resource/SyntaxBinding/${id}/Edit_32_syntax_32_binding`,
    );
  }

  public getEditTaxonomyVersion(id: string): Observable<EditTaxonomyVersionInterface> {
    return this.http.get<EditTaxonomyVersionInterface>(
      `resource/TaxonomyVersion/${id}/Edit_32_taxonomy_32_version`,
    );
  }

  public getEditTechnicalStandard(id: string): Observable<EditTechnicalStandardInterface> {
    return this.http.get<EditTechnicalStandardInterface>(
      `resource/TechnicalStandard/${id}/Edit_32_technical_32_standard`,
    );
  }

  public getEditTechnicalStandardVersion(id: string): Observable<EditTechnicalStandardVersionInterface> {
    return this.http.get<EditTechnicalStandardVersionInterface>(
      `resource/TechStandardVersion/${id}/Edit_32_technical_32_standard_32_version`,
    );
  }

  public getEditUpload(id: string): Observable<EditUploadInterface> {
    return this.http.get<EditUploadInterface>(
      `resource/FileObject/${id}/Edit_32_upload`,
    );
  }

  public getExternalSpecification(id: string): Observable<ExternalSpecificationInterface> {
    return this.http.get<ExternalSpecificationInterface>(
      `resource/ExternalSpecification/${id}/External_32_specification`,
    );
  }

  public getGroup(id: string): Observable<GroupInterface> {
    return this.http.get<GroupInterface>(
      `resource/Group/${id}/Group`,
    );
  }

  public getGroups(): Observable<GroupsInterface> {
    return this.http.get<GroupsInterface>(
      `resource/SESSION/1/Groups`,
    );
  }

  public getJsonSchemaSpecification(id: string): Observable<JsonSchemaSpecificationInterface> {
    return this.http.get<JsonSchemaSpecificationInterface>(
      `resource/JsonSchemaSpecification/${id}/Json_32_Schema_32_Specification`,
    );
  }

  public getJsonSchemaSpecificationVersion(id: string): Observable<JsonSchemaSpecificationVersionInterface> {
    return this.http.get<JsonSchemaSpecificationVersionInterface>(
      `resource/JsonSchemaSpecVersion/${id}/Json_32_Schema_32_Specification_32_version`,
    );
  }

  public getListAllCommunities(): Observable<ListAllCommunitiesInterface> {
    return this.http.get<ListAllCommunitiesInterface>(
      `resource/SESSION/1/List_32_all_32_communities`,
    );
  }

  public getListAllInterfaces(): Observable<ListAllInterfacesInterface> {
    return this.http.get<ListAllInterfacesInterface>(
      `resource/SESSION/1/List_32_all_32_interfaces`,
    );
  }

  public getListAllMessageMappings(): Observable<ListAllMessageMappingsInterface> {
    return this.http.get<ListAllMessageMappingsInterface>(
      `resource/SESSION/1/List_32_all_32_message_32_mappings`,
    );
  }

  public getListAllProjects(): Observable<ListAllProjectsInterface> {
    return this.http.get<ListAllProjectsInterface>(
      `resource/SESSION/1/List_32_all_32_projects`,
    );
  }

  public getListAllRoles(): Observable<ListAllRolesInterface> {
    return this.http.get<ListAllRolesInterface>(
      `resource/SESSION/1/List_32_all_32_roles`,
    );
  }

  public getListAllSpecifications(): Observable<ListAllSpecificationsInterface> {
    return this.http.get<ListAllSpecificationsInterface>(
      `resource/SESSION/1/List_32_all_32_specifications`,
    );
  }

  public getListAllUploads(): Observable<ListAllUploadsInterface> {
    return this.http.get<ListAllUploadsInterface>(
      `resource/SESSION/1/List_32_all_32_uploads`,
    );
  }

  public getLoginHistory(id: string): Observable<LoginHistoryInterface> {
    return this.http.get<LoginHistoryInterface>(
      `resource/Account/${id}/Login_32_history`,
    );
  }

  public getMessageMapping(id: string): Observable<MessageMappingInterface> {
    return this.http.get<MessageMappingInterface>(
      `resource/MessageMapping/${id}/Message_32_mapping`,
    );
  }

  public getMessageModel(id: string): Observable<MessageModelInterface> {
    return this.http.get<MessageModelInterface>(
      `resource/MessageModel/${id}/Message_32_model`,
    );
  }

  public getMyAccount(): Observable<MyAccountInterface> {
    return this.http.get<MyAccountInterface>(
      `resource/SESSION/1/My_32_account`,
    );
  }

  public getNewEditAccount(id: string): Observable<NewEditAccountInterface> {
    return this.http.get<NewEditAccountInterface>(
      `resource/Account/${id}/New_47_edit_32_account`,
    );
  }

  public getNewEditCodelist(id: string): Observable<NewEditCodelistInterface> {
    return this.http.get<NewEditCodelistInterface>(
      `resource/Codelist/${id}/New_47_edit_32_codelist`,
    );
  }

  public getNewEditOrganization(id: string): Observable<NewEditOrganizationInterface> {
    return this.http.get<NewEditOrganizationInterface>(
      `resource/Organization/${id}/New_47_edit_32_organization`,
    );
  }

  public getNewEditPerson(id: string): Observable<NewEditPersonInterface> {
    return this.http.get<NewEditPersonInterface>(
      `resource/Person/${id}/New_47_edit_32_person`,
    );
  }

  public getOntologyModel(id: string): Observable<OntologyModelInterface> {
    return this.http.get<OntologyModelInterface>(
      `resource/Ontology/${id}/Ontology_32_model`,
    );
  }

  public getOrganizations(): Observable<OrganizationsInterface> {
    return this.http.get<OrganizationsInterface>(
      `resource/SESSION/1/Organizations`,
    );
  }

  public getPeople(): Observable<PeopleInterface> {
    return this.http.get<PeopleInterface>(
      `resource/SESSION/1/People`,
    );
  }

  public getProjects(): Observable<ProjectsInterface> {
    return this.http.get<ProjectsInterface>(
      `resource/SESSION/1/Projects`,
    );
  }

  public getRole(id: string): Observable<RoleInterface> {
    return this.http.get<RoleInterface>(
      `resource/Role/${id}/Role`,
    );
  }

  public getTaxonomy(id: string): Observable<TaxonomyInterface> {
    return this.http.get<TaxonomyInterface>(
      `resource/Taxonomy/${id}/Taxonomy`,
    );
  }

  public getTechnicalStandard(id: string): Observable<TechnicalStandardInterface> {
    return this.http.get<TechnicalStandardInterface>(
      `resource/TechnicalStandard/${id}/Technical_32_standard`,
    );
  }

  public getTreeview(id: string): Observable<TreeviewInterface> {
    return this.http.get<TreeviewInterface>(
      `resource/Element/${id}/TreeView`,
    );
  }

  public getViewAccount(id: string): Observable<ViewAccountInterface> {
    return this.http.get<ViewAccountInterface>(
      `resource/Account/${id}/View_32_account`,
    );
  }

  public getViewOrganization(id: string): Observable<ViewOrganizationInterface> {
    return this.http.get<ViewOrganizationInterface>(
      `resource/Organization/${id}/View_32_organization`,
    );
  }

  public getViewReviewComments(id: string): Observable<ViewReviewCommentsInterface> {
    return this.http.get<ViewReviewCommentsInterface>(
      `resource/Project/${id}/View_32_review_32_comments`,
    );
  }

  public getSettings(): Observable<SettingsInterface> {
    return this.http.get<SettingsInterface>(
      `resource/SESSION/1/settings`,
    );
  }

  /********************************************************
   * API calls for components that DON'T have a UI component
   ********************************************************/
  public getAccessibleinterfaces(options?: Options): Observable<AccessibleinterfacesInterface> {
    return this.http.get<AccessibleinterfacesInterface>(
      `resource/SESSION/1/AccessibleInterfaces`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getAccountforuserid(id: string, options?: Options): Observable<AccountforuseridInterface> {
    return this.http.get<AccountforuseridInterface>(
      `resource/UserID/${id}/AccountForUserid`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getAllspecifications(options?: Options): Observable<AllspecificationsInterface> {
    return this.http.get<AllspecificationsInterface>(
      `resource/SESSION/1/AllSpecifications`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getCodelistdata(id: string, options?: Options): Observable<CodelistdataInterface> {
    return this.http.get<CodelistdataInterface>(
      `resource/Codelist/${id}/CodelistData`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getDomainorgs(id: string, options?: Options): Observable<DomainorgsInterface> {
    return this.http.get<DomainorgsInterface>(
      `resource/Domain/${id}/DomainOrgs`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getEvalidatormessages(options?: Options): Observable<EvalidatormessagesInterface> {
    return this.http.get<EvalidatormessagesInterface>(
      `resource/SESSION/1/EValidatorMessages`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getEvalidatorproject(id: string, options?: Options): Observable<EvalidatorprojectInterface> {
    return this.http.get<EvalidatorprojectInterface>(
      `resource/Project/${id}/EValidatorProject`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getEvalidatorprojects(options?: Options): Observable<EvalidatorprojectsInterface> {
    return this.http.get<EvalidatorprojectsInterface>(
      `resource/SESSION/1/EValidatorProjects`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getEditArtefact(id: string, options?: Options): Observable<EditArtefactInterface> {
    return this.http.get<EditArtefactInterface>(
      `resource/Artefact/${id}/Edit_32_artefact`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getEditspecversioninfo(id: string, options?: Options): Observable<EditspecversioninfoInterface> {
    return this.http.get<EditspecversioninfoInterface>(
      `resource/SpecVersion/${id}/EditSpecVersionInfo`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getElement(id: string, options?: Options): Observable<ElementInterface> {
    return this.http.get<ElementInterface>(
      `resource/Element/${id}/Element`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getEvalidatorinfo(id: string, options?: Options): Observable<EvalidatorinfoInterface> {
    return this.http.get<EvalidatorinfoInterface>(
      `resource/SyntaxBinding/${id}/EvalidatorInfo`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getExampleobject(id: string, options?: Options): Observable<ExampleobjectInterface> {
    return this.http.get<ExampleobjectInterface>(
      `resource/SyntaxBinding/${id}/ExampleObject`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getIssue(id: string, options?: Options): Observable<IssueInterface> {
    return this.http.get<IssueInterface>(
      `resource/Issue/${id}/Issue`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getIssues(options?: Options): Observable<IssuesInterface> {
    return this.http.get<IssuesInterface>(
      `resource/SESSION/1/Issues`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getMessagemappinginfo(id: string, options?: Options): Observable<MessagemappinginfoInterface> {
    return this.http.get<MessagemappinginfoInterface>(
      `resource/MessageMapping/${id}/MessageMappingInfo`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getMessagespecificationdata(id: string, options?: Options): Observable<MessagespecificationdataInterface> {
    return this.http.get<MessagespecificationdataInterface>(
      `resource/Element/${id}/MessageSpecificationData`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getMoveelement(id: string, options?: Options): Observable<MoveelementInterface> {
    return this.http.get<MoveelementInterface>(
      `resource/Element/${id}/MoveElement`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getNewdiscussionpost(id: string, options?: Options): Observable<NewdiscussionpostInterface> {
    return this.http.get<NewdiscussionpostInterface>(
      `resource/Artefact/${id}/NewDiscussionPost`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getNewissue(id: string, options?: Options): Observable<NewissueInterface> {
    return this.http.get<NewissueInterface>(
      `resource/Artefact/${id}/NewIssue`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getPfAllroles(id: string, options?: Options): Observable<PfAllrolesInterface> {
    return this.http.get<PfAllrolesInterface>(
      `resource/ONE/${id}/PF__AllRoles`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getPfMenuitems(options?: Options): Observable<PfMenuitemsInterface> {
    return this.http.get<PfMenuitemsInterface>(
      `resource/SESSION/1/PF__MenuItems`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getProject(id: string, options?: Options): Observable<ProjectInterface> {
    return this.http.get<ProjectInterface>(
      `resource/Project/${id}/Project`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getProjectscatalog(options?: Options): Observable<ProjectscatalogInterface> {
    return this.http.get<ProjectscatalogInterface>(
      `resource/SESSION/1/ProjectsCatalog`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getReleasenotes(id: string, options?: Options): Observable<ReleasenotesInterface> {
    return this.http.get<ReleasenotesInterface>(
      `resource/Specification/${id}/ReleaseNotes`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getReviewComment(id: string, options?: Options): Observable<ReviewCommentInterface> {
    return this.http.get<ReviewCommentInterface>(
      `resource/DiscussionPost/${id}/Review_32_comment`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getSessionvars(options?: Options): Observable<SessionvarsInterface> {
    return this.http.get<SessionvarsInterface>(
      `resource/SESSION/1/SessionVars`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getTaxonomydata(id: string, options?: Options): Observable<TaxonomydataInterface> {
    return this.http.get<TaxonomydataInterface>(
      `resource/TaxonomyVersion/${id}/TaxonomyData`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getTaxonomytree(id: string, options?: Options): Observable<TaxonomytreeInterface> {
    return this.http.get<TaxonomytreeInterface>(
      `resource/TaxonomyVersion/${id}/TaxonomyTree`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getTreeviewtree(id: string, options?: Options): Observable<TreeviewtreeInterface> {
    return this.http.get<TreeviewtreeInterface>(
      `resource/Element/${id}/TreeViewTree`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getUpdatetree(id: string, options?: Options): Observable<UpdatetreeInterface> {
    return this.http.get<UpdatetreeInterface>(
      `resource/Element/${id}/UpdateTree`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  public getOntologyversion(id: string, options?: Options): Observable<OntologyversionInterface> {
    return this.http.get<OntologyversionInterface>(
      `resource/OntologyVersion/${id}/ontologyVersion`, {
        ...this.apiDefaultOptions,
        ...options, 
      },
    );
  }

  /********************************************************
   * API calls for resources
   ********************************************************/
  public getAccountResources<View>() {
    return this.http.get<cpt.WithView<cpt.Account, View>[]>(`resource/Account`);
  }

  public getActionPointResources<View>() {
    return this.http.get<cpt.WithView<cpt.ActionPoint, View>[]>(`resource/ActionPoint`);
  }

  public getArtefactResources<View>() {
    return this.http.get<cpt.WithView<cpt.Artefact, View>[]>(`resource/Artefact`);
  }

  public getBRCategoryResources<View>() {
    return this.http.get<cpt.WithView<cpt.BRCategory, View>[]>(`resource/BRCategory`);
  }

  public getBRFlagResources<View>() {
    return this.http.get<cpt.WithView<cpt.BRFlag, View>[]>(`resource/BRFlag`);
  }

  public getBRIDResources<View>() {
    return this.http.get<cpt.WithView<cpt.BRID, View>[]>(`resource/BRID`);
  }

  public getBusinessRuleResources<View>() {
    return this.http.get<cpt.WithView<cpt.BusinessRule, View>[]>(`resource/BusinessRule`);
  }

  public getCLEStatusResources<View>() {
    return this.http.get<cpt.WithView<cpt.CLEStatus, View>[]>(`resource/CLEStatus`);
  }

  public getCLNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.CLName, View>[]>(`resource/CLName`);
  }

  public getCRPostResources<View>() {
    return this.http.get<cpt.WithView<cpt.CRPost, View>[]>(`resource/CRPost`);
  }

  public getCodeResources<View>() {
    return this.http.get<cpt.WithView<cpt.Code, View>[]>(`resource/Code`);
  }

  public getCodeBlockResources<View>() {
    return this.http.get<cpt.WithView<cpt.CodeBlock, View>[]>(`resource/CodeBlock`);
  }

  public getCodelistResources<View>() {
    return this.http.get<cpt.WithView<cpt.Codelist, View>[]>(`resource/Codelist`);
  }

  public getCodelistEntryResources<View>() {
    return this.http.get<cpt.WithView<cpt.CodelistEntry, View>[]>(`resource/CodelistEntry`);
  }

  public getColorResources<View>() {
    return this.http.get<cpt.WithView<cpt.Color, View>[]>(`resource/Color`);
  }

  public getCommunityResources<View>() {
    return this.http.get<cpt.WithView<cpt.Community, View>[]>(`resource/Community`);
  }

  public getContentResources<View>() {
    return this.http.get<cpt.WithView<cpt.Content, View>[]>(`resource/Content`);
  }

  public getDPID__AIResources<View>() {
    return this.http.get<cpt.WithView<cpt.DPID__AI, View>[]>(`resource/DPID__AI`);
  }

  public getDateResources<View>() {
    return this.http.get<cpt.WithView<cpt.Date, View>[]>(`resource/Date`);
  }

  public getDateTimeResources<View>() {
    return this.http.get<cpt.WithView<cpt.DateTime, View>[]>(`resource/DateTime`);
  }

  public getDefinitionResources<View>() {
    return this.http.get<cpt.WithView<cpt.Definition, View>[]>(`resource/Definition`);
  }

  public getDescriptionResources<View>() {
    return this.http.get<cpt.WithView<cpt.Description, View>[]>(`resource/Description`);
  }

  public getDigestTypeResources<View>() {
    return this.http.get<cpt.WithView<cpt.DigestType, View>[]>(`resource/DigestType`);
  }

  public getDiscussionPostResources<View>() {
    return this.http.get<cpt.WithView<cpt.DiscussionPost, View>[]>(`resource/DiscussionPost`);
  }

  public getDomainResources<View>() {
    return this.http.get<cpt.WithView<cpt.Domain, View>[]>(`resource/Domain`);
  }

  public getElementResources<View>() {
    return this.http.get<cpt.WithView<cpt.Element, View>[]>(`resource/Element`);
  }

  public getElementMappingResources<View>() {
    return this.http.get<cpt.WithView<cpt.ElementMapping, View>[]>(`resource/ElementMapping`);
  }

  public getEmailaddressResources<View>() {
    return this.http.get<cpt.WithView<cpt.Emailaddress, View>[]>(`resource/Emailaddress`);
  }

  public getEventTypeResources<View>() {
    return this.http.get<cpt.WithView<cpt.EventType, View>[]>(`resource/EventType`);
  }

  public getExampleObjectResources<View>() {
    return this.http.get<cpt.WithView<cpt.ExampleObject, View>[]>(`resource/ExampleObject`);
  }

  public getExternalSpecificationResources<View>() {
    return this.http.get<cpt.WithView<cpt.ExternalSpecification, View>[]>(`resource/ExternalSpecification`);
  }

  public getExternalSpecificationVersionResources<View>() {
    return this.http.get<cpt.WithView<cpt.ExternalSpecificationVersion, View>[]>(`resource/ExternalSpecificationVersion`);
  }

  public getFileNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.FileName, View>[]>(`resource/FileName`);
  }

  public getFileObjectResources<View>() {
    return this.http.get<cpt.WithView<cpt.FileObject, View>[]>(`resource/FileObject`);
  }

  public getFilePathResources<View>() {
    return this.http.get<cpt.WithView<cpt.FilePath, View>[]>(`resource/FilePath`);
  }

  public getFirstNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.FirstName, View>[]>(`resource/FirstName`);
  }

  public getFloatResources<View>() {
    return this.http.get<cpt.WithView<cpt.Float, View>[]>(`resource/Float`);
  }

  public getFunctionTitleResources<View>() {
    return this.http.get<cpt.WithView<cpt.FunctionTitle, View>[]>(`resource/FunctionTitle`);
  }

  public getGroupResources<View>() {
    return this.http.get<cpt.WithView<cpt.Group, View>[]>(`resource/Group`);
  }

  public getGroupMembershipResources<View>() {
    return this.http.get<cpt.WithView<cpt.GroupMembership, View>[]>(`resource/GroupMembership`);
  }

  public getGroupNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.GroupName, View>[]>(`resource/GroupName`);
  }

  public getHugeContentResources<View>() {
    return this.http.get<cpt.WithView<cpt.HugeContent, View>[]>(`resource/HugeContent`);
  }

  public getIdentifierResources<View>() {
    return this.http.get<cpt.WithView<cpt.Identifier, View>[]>(`resource/Identifier`);
  }

  public getInitialsResources<View>() {
    return this.http.get<cpt.WithView<cpt.Initials, View>[]>(`resource/Initials`);
  }

  public getIntegerResources<View>() {
    return this.http.get<cpt.WithView<cpt.Integer, View>[]>(`resource/Integer`);
  }

  public getIssueResources<View>() {
    return this.http.get<cpt.WithView<cpt.Issue, View>[]>(`resource/Issue`);
  }

  public getIssueIID__AIResources<View>() {
    return this.http.get<cpt.WithView<cpt.IssueIID__AI, View>[]>(`resource/IssueIID__AI`);
  }

  public getJsonSchemaSpecVersionResources<View>() {
    return this.http.get<cpt.WithView<cpt.JsonSchemaSpecVersion, View>[]>(`resource/JsonSchemaSpecVersion`);
  }

  public getJsonSchemaSpecificationResources<View>() {
    return this.http.get<cpt.WithView<cpt.JsonSchemaSpecification, View>[]>(`resource/JsonSchemaSpecification`);
  }

  public getLabelResources<View>() {
    return this.http.get<cpt.WithView<cpt.Label, View>[]>(`resource/Label`);
  }

  public getLabelObjectResources<View>() {
    return this.http.get<cpt.WithView<cpt.LabelObject, View>[]>(`resource/LabelObject`);
  }

  public getLanguageResources<View>() {
    return this.http.get<cpt.WithView<cpt.Language, View>[]>(`resource/Language`);
  }

  public getLastNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.LastName, View>[]>(`resource/LastName`);
  }

  public getLinkObjectResources<View>() {
    return this.http.get<cpt.WithView<cpt.LinkObject, View>[]>(`resource/LinkObject`);
  }

  public getLocationResources<View>() {
    return this.http.get<cpt.WithView<cpt.Location, View>[]>(`resource/Location`);
  }

  public getMappingAnnotationResources<View>() {
    return this.http.get<cpt.WithView<cpt.MappingAnnotation, View>[]>(`resource/MappingAnnotation`);
  }

  public getMeetingResources<View>() {
    return this.http.get<cpt.WithView<cpt.Meeting, View>[]>(`resource/Meeting`);
  }

  public getMeetingMemberResources<View>() {
    return this.http.get<cpt.WithView<cpt.MeetingMember, View>[]>(`resource/MeetingMember`);
  }

  public getMessageResources<View>() {
    return this.http.get<cpt.WithView<cpt.Message, View>[]>(`resource/Message`);
  }

  public getMessageMappingResources<View>() {
    return this.http.get<cpt.WithView<cpt.MessageMapping, View>[]>(`resource/MessageMapping`);
  }

  public getMessageModelResources<View>() {
    return this.http.get<cpt.WithView<cpt.MessageModel, View>[]>(`resource/MessageModel`);
  }

  public getMessageModelVersionResources<View>() {
    return this.http.get<cpt.WithView<cpt.MessageModelVersion, View>[]>(`resource/MessageModelVersion`);
  }

  public getMessageNSResources<View>() {
    return this.http.get<cpt.WithView<cpt.MessageNS, View>[]>(`resource/MessageNS`);
  }

  public getMetaKeyResources<View>() {
    return this.http.get<cpt.WithView<cpt.MetaKey, View>[]>(`resource/MetaKey`);
  }

  public getMetaValueResources<View>() {
    return this.http.get<cpt.WithView<cpt.MetaValue, View>[]>(`resource/MetaValue`);
  }

  public getMetadataResources<View>() {
    return this.http.get<cpt.WithView<cpt.Metadata, View>[]>(`resource/Metadata`);
  }

  public getMetadataTypeResources<View>() {
    return this.http.get<cpt.WithView<cpt.MetadataType, View>[]>(`resource/MetadataType`);
  }

  public getMultiplicityResources<View>() {
    return this.http.get<cpt.WithView<cpt.Multiplicity, View>[]>(`resource/Multiplicity`);
  }

  public getNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.Name, View>[]>(`resource/Name`);
  }

  public getNamespaceResources<View>() {
    return this.http.get<cpt.WithView<cpt.Namespace, View>[]>(`resource/Namespace`);
  }

  public getNoteResources<View>() {
    return this.http.get<cpt.WithView<cpt.Note, View>[]>(`resource/Note`);
  }

  public getNotificationChannelResources<View>() {
    return this.http.get<cpt.WithView<cpt.NotificationChannel, View>[]>(`resource/NotificationChannel`);
  }

  public getNotificationChannelTypeResources<View>() {
    return this.http.get<cpt.WithView<cpt.NotificationChannelType, View>[]>(`resource/NotificationChannelType`);
  }

  public getNotificationConfigResources<View>() {
    return this.http.get<cpt.WithView<cpt.NotificationConfig, View>[]>(`resource/NotificationConfig`);
  }

  public getNotificationLevelPresetResources<View>() {
    return this.http.get<cpt.WithView<cpt.NotificationLevelPreset, View>[]>(`resource/NotificationLevelPreset`);
  }

  public getNsAbbrResources<View>() {
    return this.http.get<cpt.WithView<cpt.NsAbbr, View>[]>(`resource/NsAbbr`);
  }

  public getOntologyResources<View>() {
    return this.http.get<cpt.WithView<cpt.Ontology, View>[]>(`resource/Ontology`);
  }

  public getOntologyVersionResources<View>() {
    return this.http.get<cpt.WithView<cpt.OntologyVersion, View>[]>(`resource/OntologyVersion`);
  }

  public getOrgAbbrNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.OrgAbbrName, View>[]>(`resource/OrgAbbrName`);
  }

  public getOrgFullNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.OrgFullName, View>[]>(`resource/OrgFullName`);
  }

  public getOrganizationResources<View>() {
    return this.http.get<cpt.WithView<cpt.Organization, View>[]>(`resource/Organization`);
  }

  public getPF__InterfaceResources<View>() {
    return this.http.get<cpt.WithView<cpt.PF__Interface, View>[]>(`resource/PF__Interface`);
  }

  public getPF__LabelResources<View>() {
    return this.http.get<cpt.WithView<cpt.PF__Label, View>[]>(`resource/PF__Label`);
  }

  public getPF__NavMenuResources<View>() {
    return this.http.get<cpt.WithView<cpt.PF__NavMenu, View>[]>(`resource/PF__NavMenu`);
  }

  public getPF__NavMenuItemResources<View>() {
    return this.http.get<cpt.WithView<cpt.PF__NavMenuItem, View>[]>(`resource/PF__NavMenuItem`);
  }

  public getPF__SeqNrResources<View>() {
    return this.http.get<cpt.WithView<cpt.PF__SeqNr, View>[]>(`resource/PF__SeqNr`);
  }

  public getPF__URLResources<View>() {
    return this.http.get<cpt.WithView<cpt.PF__URL, View>[]>(`resource/PF__URL`);
  }

  public getPartyResources<View>() {
    return this.http.get<cpt.WithView<cpt.Party, View>[]>(`resource/Party`);
  }

  public getPasswordResources<View>() {
    return this.http.get<cpt.WithView<cpt.Password, View>[]>(`resource/Password`);
  }

  public getPathResources<View>() {
    return this.http.get<cpt.WithView<cpt.Path, View>[]>(`resource/Path`);
  }

  public getPersonResources<View>() {
    return this.http.get<cpt.WithView<cpt.Person, View>[]>(`resource/Person`);
  }

  public getPhoneNumberResources<View>() {
    return this.http.get<cpt.WithView<cpt.PhoneNumber, View>[]>(`resource/PhoneNumber`);
  }

  public getPostResources<View>() {
    return this.http.get<cpt.WithView<cpt.Post, View>[]>(`resource/Post`);
  }

  public getProjectResources<View>() {
    return this.http.get<cpt.WithView<cpt.Project, View>[]>(`resource/Project`);
  }

  public getProjectMembershipResources<View>() {
    return this.http.get<cpt.WithView<cpt.ProjectMembership, View>[]>(`resource/ProjectMembership`);
  }

  public getProjectNameResources<View>() {
    return this.http.get<cpt.WithView<cpt.ProjectName, View>[]>(`resource/ProjectName`);
  }

  public getRegexResources<View>() {
    return this.http.get<cpt.WithView<cpt.Regex, View>[]>(`resource/Regex`);
  }

  public getRepresentativeResources<View>() {
    return this.http.get<cpt.WithView<cpt.Representative, View>[]>(`resource/Representative`);
  }

  public getRequestResources<View>() {
    return this.http.get<cpt.WithView<cpt.Request, View>[]>(`resource/Request`);
  }

  public getRestrictionResources<View>() {
    return this.http.get<cpt.WithView<cpt.Restriction, View>[]>(`resource/Restriction`);
  }

  public getRoleResources<View>() {
    return this.http.get<cpt.WithView<cpt.Role, View>[]>(`resource/Role`);
  }

  public getSESSIONResources<View>() {
    return this.http.get<cpt.WithView<cpt.SESSION, View>[]>(`resource/SESSION`);
  }

  public getSchematronAssertResources<View>() {
    return this.http.get<cpt.WithView<cpt.SchematronAssert, View>[]>(`resource/SchematronAssert`);
  }

  public getSchematronObjectResources<View>() {
    return this.http.get<cpt.WithView<cpt.SchematronObject, View>[]>(`resource/SchematronObject`);
  }

  public getSchematronRuleResources<View>() {
    return this.http.get<cpt.WithView<cpt.SchematronRule, View>[]>(`resource/SchematronRule`);
  }

  public getSeqNrResources<View>() {
    return this.http.get<cpt.WithView<cpt.SeqNr, View>[]>(`resource/SeqNr`);
  }

  public getSkosConceptResources<View>() {
    return this.http.get<cpt.WithView<cpt.SkosConcept, View>[]>(`resource/SkosConcept`);
  }

  public getSolutionResources<View>() {
    return this.http.get<cpt.WithView<cpt.Solution, View>[]>(`resource/Solution`);
  }

  public getSpecVersionResources<View>() {
    return this.http.get<cpt.WithView<cpt.SpecVersion, View>[]>(`resource/SpecVersion`);
  }

  public getSpecificationResources<View>() {
    return this.http.get<cpt.WithView<cpt.Specification, View>[]>(`resource/Specification`);
  }

  public getSubscriptionResources<View>() {
    return this.http.get<cpt.WithView<cpt.Subscription, View>[]>(`resource/Subscription`);
  }

  public getSubscriptionTypeResources<View>() {
    return this.http.get<cpt.WithView<cpt.SubscriptionType, View>[]>(`resource/SubscriptionType`);
  }

  public getSyntaxBindingResources<View>() {
    return this.http.get<cpt.WithView<cpt.SyntaxBinding, View>[]>(`resource/SyntaxBinding`);
  }

  public getSyntaxTypeResources<View>() {
    return this.http.get<cpt.WithView<cpt.SyntaxType, View>[]>(`resource/SyntaxType`);
  }

  public getTaxonomyResources<View>() {
    return this.http.get<cpt.WithView<cpt.Taxonomy, View>[]>(`resource/Taxonomy`);
  }

  public getTaxonomyVersionResources<View>() {
    return this.http.get<cpt.WithView<cpt.TaxonomyVersion, View>[]>(`resource/TaxonomyVersion`);
  }

  public getTechStandardVersionResources<View>() {
    return this.http.get<cpt.WithView<cpt.TechStandardVersion, View>[]>(`resource/TechStandardVersion`);
  }

  public getTechnicalStandardResources<View>() {
    return this.http.get<cpt.WithView<cpt.TechnicalStandard, View>[]>(`resource/TechnicalStandard`);
  }

  public getTitleResources<View>() {
    return this.http.get<cpt.WithView<cpt.Title, View>[]>(`resource/Title`);
  }

  public getURIResources<View>() {
    return this.http.get<cpt.WithView<cpt.URI, View>[]>(`resource/URI`);
  }

  public getURLResources<View>() {
    return this.http.get<cpt.WithView<cpt.URL, View>[]>(`resource/URL`);
  }

  public getUserIDResources<View>() {
    return this.http.get<cpt.WithView<cpt.UserID, View>[]>(`resource/UserID`);
  }

  public getValueResources<View>() {
    return this.http.get<cpt.WithView<cpt.Value, View>[]>(`resource/Value`);
  }

  public getVersionIdResources<View>() {
    return this.http.get<cpt.WithView<cpt.VersionId, View>[]>(`resource/VersionId`);
  }

  public getVersionStatusResources<View>() {
    return this.http.get<cpt.WithView<cpt.VersionStatus, View>[]>(`resource/VersionStatus`);
  }

  public getXMLPathResources<View>() {
    return this.http.get<cpt.WithView<cpt.XMLPath, View>[]>(`resource/XMLPath`);
  }

  public getXSDFileResources<View>() {
    return this.http.get<cpt.WithView<cpt.XSDFile, View>[]>(`resource/XSDFile`);
  }

  public getXSLTPatternResources<View>() {
    return this.http.get<cpt.WithView<cpt.XSLTPattern, View>[]>(`resource/XSLTPattern`);
  }

  public getONEResources<View>() {
    return this.http.get<cpt.WithView<cpt.ONE, View>[]>(`resource/ONE`);
  }
}
