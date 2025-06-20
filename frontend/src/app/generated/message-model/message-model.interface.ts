/*
 * Generated code by Ampersand compiler
 * File:        message-model/message-model.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type MessageModelInterface = concepts.MessageModel & {
  _view_: views.SpecificationdefaultView;
  Specification: concepts.Name;
  Short_32_description: concepts.Description;
  Description: concepts.Description;
  Versions: Array<
    concepts.MessageModelVersion & {
      _view_: views.SpecversiondefaultView;
      Version: concepts.MessageModelVersion & {
        _view_: views.MessagemodelversionidView;
      };
      Status: concepts.VersionStatus;
      Published: boolean;
      Message_32_model: concepts.Message & {
        _view_: views.MessageView;
      };
      Documentation: Array<
        concepts.FileObject & {
          _view_: views.FileobjectView;
        }
      >;
      Publication_32_date: concepts.Date;
      Release_32_notes: concepts.Note;
      See_32_also: Array<
        concepts.SpecVersion & {
          _view_: views.SpecversionlinkView;
        }
      >;
      usesDefinitionsFrom: Array<
        concepts.OntologyVersion & {
          _view_: views.SpecversiondefaultView;
        }
      >;
    }
  >;
  More: concepts.MessageModel & {
    _view_: views.SpecificationdefaultView;
    Validation: Array<
      concepts.SyntaxBinding & {
        _view_: views.SyntaxbindingView;
        configuration: concepts.SyntaxBinding & {
          _view_: views.SyntaxbindingwithidView;
        };
        enabled: boolean;
        schema: concepts.XSDFile & {
          _view_: views.FileobjectView;
        };
        validateBRs: boolean;
        validateCodelists: boolean;
        schematronObjects: Array<
          concepts.SchematronObject & {
            _view_: undefined;
            name: concepts.Name;
            selectedByDefault: boolean;
            fileRef: concepts.FileObject & {
              _view_: views.FileobjectView;
            };
          }
        >;
      }
    >;
    Related_32_documents: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    Acknowledgements: concepts.Specification & {
      _view_: views.SpecificationdefaultView;
      Created_32_by: Array<
        concepts.Organization & {
          _view_: views.OrgabbrnameView;
        }
      >;
      Authors: Array<
        concepts.Person & {
          _view_: views.PersonfullnameView;
        }
      >;
      Contributors: Array<
        concepts.Person & {
          _view_: views.PersonfullnameView;
        }
      >;
    };
  };
  Artefact: concepts.Artefact & {
    _view_: views.ArtefactView;
    createdAt: concepts.DateTime;
    createdBy: concepts.Account & {
      _view_: views.AccountView;
    };
  };
};