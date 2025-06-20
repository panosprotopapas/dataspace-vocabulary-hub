/*
 * Generated code by Ampersand compiler
 * File:        external-specification/external-specification.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ExternalSpecificationInterface = concepts.ExternalSpecification & {
  _view_: views.SpecificationdefaultView;
  Specification: concepts.Name;
  Short_32_description: concepts.Description;
  Description: concepts.Description;
  Versions: Array<
    concepts.ExternalSpecificationVersion & {
      _view_: views.SpecversiondefaultView;
      Version_32_id: concepts.VersionId;
      Status: concepts.VersionStatus;
      Published: boolean;
      Links: Array<
        concepts.LinkObject & {
          _view_: views.LinkobjectwithiconView;
        }
      >;
      Publication_32_date: concepts.Date;
      Release_32_notes: concepts.Note;
      See_32_also: Array<
        concepts.SpecVersion & {
          _view_: views.SpecversionlinkView;
        }
      >;
      Additional_32_documentation: Array<
        concepts.FileObject & {
          _view_: views.FileobjectView;
        }
      >;
    }
  >;
  More: concepts.ExternalSpecification & {
    _view_: views.SpecificationdefaultView;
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