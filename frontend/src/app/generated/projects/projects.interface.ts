/*
 * Generated code by Ampersand compiler
 * File:        projects/projects.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ProjectsInterface = Array<
  concepts.Project & {
    _view_: views.ProjectnameView;
    seqNr: concepts.SeqNr;
    isPublic: boolean;
    account: concepts.Account & {
      _view_: views.AccountView;
    };
    group: concepts.Group & {
      _view_: views.GroupnameView;
    };
    specifications: Array<
      concepts.Specification & {
        _view_: views.SpecificationdefaultView;
        seqNr: concepts.SeqNr;
        identifier: concepts.Identifier;
        name: concepts.Name;
        shortDescription: concepts.Description;
        description: concepts.Description;
        isHighlighted: boolean;
        messageModel: concepts.MessageModel & {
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
        taxonomy: concepts.Taxonomy & {
          _view_: views.SpecificationdefaultView;
        };
        jsonSchemaSpec: concepts.JsonSchemaSpecification & {
          _view_: views.SpecificationdefaultView;
        };
        iconFile: concepts.FilePath;
        iconFileObject: concepts.FileObject & {
          _view_: views.FileobjectView;
        };
        versions: Array<
          concepts.SpecVersion & {
            _view_: views.SpecversiondefaultView;
            versionId: concepts.VersionId;
            status: concepts.VersionStatus;
            publicationDate: concepts.Date;
            isPublished: boolean;
            isHighlighted: boolean;
            rootMessage: concepts.Message & {
              _view_: views.MessageView;
            };
            ontology: concepts.OntologyVersion & {
              _view_: views.SpecversiondefaultView;
            };
            technicalSpec: concepts.TechStandardVersion & {
              _view_: views.SpecversiondefaultView;
              docs: Array<
                concepts.FileObject & {
                  _view_: views.FileobjectView;
                }
              >;
            };
            externalSpec: concepts.ExternalSpecificationVersion & {
              _view_: views.SpecversiondefaultView;
              links: Array<
                concepts.LinkObject & {
                  _view_: undefined;
                  label: concepts.Label;
                  url: concepts.URL;
                }
              >;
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