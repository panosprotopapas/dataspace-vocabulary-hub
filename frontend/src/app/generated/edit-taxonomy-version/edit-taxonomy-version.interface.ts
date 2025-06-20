/*
 * Generated code by Ampersand compiler
 * File:        edit-taxonomy-version/edit-taxonomy-version.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditTaxonomyVersionInterface = concepts.TaxonomyVersion & {
  _view_: views.SpecversiondefaultView;
  Version_32_mngt: concepts.SpecVersion & {
    _view_: views.SpecversiondefaultView;
    Specification: concepts.Specification & {
      _view_: views.SpecificationdefaultView;
    };
    Version_32_id: concepts.VersionId;
    Status: concepts.VersionStatus;
    Locked: boolean;
    Published: boolean;
    Highlighted: boolean;
    Publication_32_date: concepts.Date;
    Previous_32_version: concepts.SpecVersion & {
      _view_: views.SpecversiondefaultView;
      selectFrom: Array<
        concepts.SpecVersion & {
          _view_: views.SpecversiondefaultView;
        }
      >;
      setRelation: concepts.SpecVersion & {
        _view_: views.SpecversiondefaultView;
      };
      emptyOption: '- Select previous version -';
      noOptionsTxt: 'No other versions to select from';
    };
    Backward_32_compatible_63_: boolean;
    _40_Other_41__32_documentation: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    Related_32_specifications: Array<
      concepts.SpecVersion & {
        _view_: views.SpecversiondefaultView;
      }
    >;
  };
  Content: concepts.TaxonomyVersion & {
    _view_: views.SpecversiondefaultView;
    Taxonomy_32_version_32_URI: concepts.URI;
    Hide_32_tree_32_export: boolean;
    Top_32_level_32_concepts: Array<
      concepts.SkosConcept & {
        _view_: views.SkosconceptlinkView;
      }
    >;
    Included_32_concepts: Array<
      concepts.SkosConcept & {
        _view_: views.SkosconceptlinkView;
      }
    >;
  };
  Release_32_notes: concepts.Note;
  Acknowledgements: concepts.TaxonomyVersion & {
    _view_: views.SpecversiondefaultView;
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