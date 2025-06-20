/*
 * Generated code by Ampersand compiler
 * File:        taxonomytree/taxonomytree.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type TaxonomytreeInterface = concepts.TaxonomyVersion & {
  _view_: views.SpecversiondefaultView;
  versionId: concepts.VersionId;
  concepts: Array<
    concepts.SkosConcept & {
      _view_: views.SkosconceptlinkView;
      id: concepts.SkosConcept & {
        _view_: views.SkosconceptlinkView;
      };
      localName: concepts.Name;
      label: concepts.Label;
      broader: Array<
        concepts.SkosConcept & {
          _view_: views.SkosconceptlinkView;
        }
      >;
      seqNr: concepts.SeqNr;
    }
  >;
  topLevelConcepts: Array<
    concepts.SkosConcept & {
      _view_: views.SkosconceptnoviewView;
    }
  >;
  taxonomy: concepts.Specification & {
    _view_: views.SpecificationdefaultView;
    techId: concepts.Specification & {
      _view_: views.SpecificationdefaultView;
    };
    id: concepts.Identifier;
    name: concepts.Name;
    project: concepts.Project & {
      _view_: views.ProjectnameView;
      id: concepts.Project & {
        _view_: views.ProjectnameView;
      };
      name: concepts.ProjectName;
    };
  };
};