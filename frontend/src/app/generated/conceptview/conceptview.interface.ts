/*
 * Generated code by Ampersand compiler
 * File:        conceptview/conceptview.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ConceptviewInterface = concepts.SkosConcept & {
  _view_: views.SkosconceptlinkView;
  Semantics: concepts.SkosConcept & {
    _view_: views.SkosconceptlinkView;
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
    Scheme: concepts.Taxonomy & {
      _view_: views.SpecificationdefaultView;
    };
    Hide_32_tree_32_export: boolean;
    Meta_32_data: Array<
      concepts.Metadata & {
        _view_: undefined;
        key: concepts.MetaKey;
        value: concepts.MetaValue;
        label: concepts.Label;
        description: concepts.Description;
        seqNr: concepts.SeqNr;
      }
    >;
  };
  Used_32_in: concepts.SkosConcept & {
    _view_: views.SkosconceptlinkView;
    Taxonomy_32_versions: Array<
      concepts.TaxonomyVersion & {
        _view_: views.SpecversiondefaultView;
      }
    >;
  };
  artefact: concepts.Artefact & {
    _view_: views.ArtefactView;
    issues: Array<
      concepts.Issue & {
        _view_: views.IssueView;
        _35_: concepts.IssueIID__AI;
        Issue: concepts.Issue & {
          _view_: views.IssueView;
        };
        Submitter: concepts.Account & {
          _view_: views.AccountView;
        };
        Is_32_open: boolean;
        Submitted: concepts.Date;
        Labels: Array<
          concepts.LabelObject & {
            _view_: views.LabelobjectView;
          }
        >;
      }
    >;
  };
  Review: concepts.Artefact & {
    _view_: views.ArtefactView;
    posts: Array<
      concepts.DiscussionPost & {
        _view_: views.DiscussionpostView;
        date: concepts.Date;
        by: concepts.Account & {
          _view_: views.AccountView;
        };
        comment: concepts.Content;
        replies: Array<
          concepts.DiscussionPost & {
            _view_: views.DiscussionpostView;
            date: concepts.Date;
            by: concepts.Account & {
              _view_: views.AccountView;
            };
            comment: concepts.Content;
          }
        >;
      }
    >;
  };
};