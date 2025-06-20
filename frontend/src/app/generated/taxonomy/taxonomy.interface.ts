/*
 * Generated code by Ampersand compiler
 * File:        taxonomy/taxonomy.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type TaxonomyInterface = concepts.Taxonomy & {
  _view_: views.SpecificationdefaultView;
  Specification: concepts.Name;
  URI: concepts.URI;
  Short_32_description: concepts.Description;
  Description: concepts.Description;
  Versions: Array<
    concepts.TaxonomyVersion & {
      _view_: views.SpecversiondefaultView;
      Id: concepts.VersionId;
      Status: concepts.VersionStatus;
      Published: boolean;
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
      Hide_32_tree_32_export: boolean;
    }
  >;
  More: concepts.Taxonomy & {
    _view_: views.SpecificationdefaultView;
    Related_32_documents: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    Acknowledgements: concepts.Taxonomy & {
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