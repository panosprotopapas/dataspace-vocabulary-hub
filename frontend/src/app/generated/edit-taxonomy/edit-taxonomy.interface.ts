/*
 * Generated code by Ampersand compiler
 * File:        edit-taxonomy/edit-taxonomy.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditTaxonomyInterface = concepts.Taxonomy & {
  _view_: views.SpecificationdefaultView;
  Specification_32_ID: concepts.Identifier;
  Taxonomy_32_URI: concepts.URI;
  Title: concepts.Name;
  Project: concepts.Project & {
    _view_: views.ProjectnameView;
  };
  Highlighted: boolean;
  Icon: concepts.FilePath;
  IconFile: concepts.FileObject & {
    _view_: views.FileobjectView;
  };
  Short_32_description: concepts.Description;
  Description: concepts.Description;
  Versions: Array<
    concepts.TaxonomyVersion & {
      _view_: views.SpecversiondefaultView;
      Version: concepts.TaxonomyVersion & {
        _view_: views.SpecversiondefaultView;
      };
      Version_32_id: concepts.VersionId;
      Status: concepts.VersionStatus;
      Locked: boolean;
      Published: boolean;
      Highlighted: boolean;
    }
  >;
  More: concepts.Taxonomy & {
    _view_: views.SpecificationdefaultView;
    Concepts: Array<
      concepts.SkosConcept & {
        _view_: views.SkosconceptlinkView;
        Concept: concepts.SkosConcept & {
          _view_: views.SkosconceptlinkView;
        };
        Label: concepts.Label;
        Definition: concepts.Definition;
        Added: concepts.Date;
        Removed: concepts.Date;
        Sequence_32_nr: concepts.SeqNr;
      }
    >;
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
      Note: 'Authors and contributors are stated by version';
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
};