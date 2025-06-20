/*
 * Generated code by Ampersand compiler
 * File:        projectscatalog/projectscatalog.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ProjectscatalogInterface = Array<
  concepts.Project & {
    _view_: views.ProjectnameView;
    seqNr: concepts.SeqNr;
    id: concepts.Project & {
      _view_: views.ProjectnameView;
    };
    name: concepts.ProjectName;
    accountName: concepts.UserID;
    groupName: concepts.GroupName;
    specifications: Array<
      concepts.Specification & {
        _view_: views.SpecificationdefaultView;
        id: concepts.Specification & {
          _view_: views.SpecificationdefaultView;
        };
        message: concepts.MessageModel & {
          _view_: views.SpecificationdefaultView;
        };
        ontology: concepts.Ontology & {
          _view_: views.SpecificationdefaultView;
        };
        technicalSpec: concepts.TechnicalStandard & {
          _view_: views.SpecificationdefaultView;
        };
        externalSpec: concepts.ExternalSpecification & {
          _view_: views.SpecificationdefaultView;
        };
        taxonomySpec: concepts.Taxonomy & {
          _view_: views.SpecificationdefaultView;
        };
        jsonSchemaSpec: concepts.JsonSchemaSpecification & {
          _view_: views.SpecificationdefaultView;
        };
        seqNr: concepts.SeqNr;
        specId: concepts.Identifier;
        name: concepts.Name;
        shortDescription: concepts.Description;
        description: concepts.Description;
        versions: Array<
          concepts.SpecVersion & {
            _view_: views.SpecversiondefaultView;
            id: concepts.SpecVersion & {
              _view_: views.SpecversiondefaultView;
            };
            versionId: concepts.VersionId;
            status: concepts.VersionStatus;
            publicationDate: concepts.Date;
            isPublished: boolean;
            message: concepts.MessageModelVersion & {
              _view_: views.SpecversiondefaultView;
            };
            messageRootNode: concepts.Message & {
              _view_: views.MessageView;
            };
            ontology: concepts.OntologyVersion & {
              _view_: views.SpecversiondefaultView;
            };
            technicalSpec: concepts.TechStandardVersion & {
              _view_: views.SpecversiondefaultView;
            };
            externalSpec: concepts.ExternalSpecificationVersion & {
              _view_: views.SpecversiondefaultView;
            };
            taxonomySpec: concepts.TaxonomyVersion & {
              _view_: views.SpecversiondefaultView;
            };
            jsonSchemaSpec: concepts.JsonSchemaSpecVersion & {
              _view_: views.SpecversiondefaultView;
            };
          }
        >;
      }
    >;
  }
>;