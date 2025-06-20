/*
 * Generated code by Ampersand compiler
 * File:        edit-concept/edit-concept.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditConceptInterface = concepts.SkosConcept & {
  _view_: views.SkosconceptlinkView;
  Included_32_in_32_taxonomy: concepts.Taxonomy & {
    _view_: views.SpecificationdefaultView;
  };
  Included_32_in_32_taxonomy_32_version: Array<
    concepts.TaxonomyVersion & {
      _view_: views.SpecversiondefaultView;
    }
  >;
  Local_32_name: concepts.Name;
  Definition: concepts.Definition;
  URI: concepts.SkosConcept & {
    _view_: views.SkosconcepturiView;
  };
  Preferred_32_label: concepts.Label;
  Alternative_32_label: Array<concepts.Label>;
  Broader: Array<
    concepts.SkosConcept & {
      _view_: views.SkosconceptlinkView;
    }
  >;
  Narrower: Array<
    concepts.SkosConcept & {
      _view_: views.SkosconceptlinkView;
    }
  >;
  Usage_32_notes: Array<concepts.Note>;
  References: concepts.URL;
  Sequence_32_number: concepts.SeqNr;
  Hide_32_tree_32_export: boolean;
  Meta_32_data: concepts.Artefact & {
    _view_: views.ArtefactView;
    List: Array<
      concepts.Metadata & {
        _view_: undefined;
        Field: concepts.Metadata & {
          _view_: undefined;
          selectFrom: Array<
            concepts.MetadataType & {
              _view_: views.MetadatatypeView;
            }
          >;
          setRelation: concepts.MetadataType & {
            _view_: views.MetadatatypeView;
          };
          emptyOption: '- Type -';
          noOptionsTxt: 'No project metadata types defined to select from';
        };
        Value: concepts.MetaValue;
      }
    >;
  };
};