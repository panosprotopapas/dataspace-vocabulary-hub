/*
 * Generated code by Ampersand compiler
 * File:        element/element.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ElementInterface = concepts.Element & {
  _view_: views.ElementheaderView;
  Name: concepts.Name;
  Label: concepts.Name;
  namespace: concepts.URI;
  isAttribute: boolean;
  Semantics: concepts.Element & {
    _view_: views.ElementnoviewView;
    Definition: concepts.Definition;
    propertyUri: concepts.URI;
    classUri: concepts.URI;
    baseDatatypeUri: concepts.URI;
    jsonPointer: concepts.Path;
    Allowed_32_values: Array<concepts.Value>;
    Example_32_values: Array<concepts.Value>;
    Fixed_32_value: concepts.Value;
    Restrictions: Array<concepts.Restriction>;
    minInclusive: concepts.Float;
    maxInclusive: concepts.Float;
    minExclusive: concepts.Float;
    maxExclusive: concepts.Float;
    totalDigits: concepts.Integer;
    fractionDigits: concepts.Integer;
    minLength: concepts.Integer;
    maxLength: concepts.Integer;
    exactLength: concepts.Integer;
    textPattern: concepts.Regex;
    Codelist_40_s_41_: Array<
      concepts.Codelist & {
        _view_: views.CodelistnameView;
      }
    >;
    Business_32_rules: Array<
      concepts.BusinessRule & {
        _view_: views.BusinessruleView;
      }
    >;
    RefTo: concepts.Message & {
      _view_: views.MessageView;
    };
    gdprFlag: boolean;
    gdprNote: concepts.Note;
  };
  metaData: Array<
    concepts.Metadata & {
      _view_: undefined;
      key: concepts.MetaKey;
      value: concepts.MetaValue;
      label: concepts.Label;
      description: concepts.Description;
      seqNr: concepts.SeqNr;
    }
  >;
  Usage_32_notes: Array<concepts.Note>;
  xpath: concepts.XMLPath;
  examples: Array<
    concepts.ExampleObject & {
      _view_: views.ExampleobjectView;
      label: concepts.Name;
      content: concepts.CodeBlock;
      syntaxName: concepts.Name;
    }
  >;
  messageMappings: Array<
    concepts.MessageMapping & {
      _view_: views.MessagemappingdefaultView;
      targetMessageLocal: concepts.Message & {
        _view_: views.MessageView;
        specVersion: concepts.MessageModelVersion & {
          _view_: views.SpecversiondefaultView;
        };
      };
    }
  >;
  mapping: Array<
    concepts.ElementMapping & {
      _view_: views.ElementmappingdefaultView;
      tgtMessage: concepts.Message & {
        _view_: views.MessageView;
      };
      tgtElement: concepts.Element & {
        _view_: views.ElementpathView;
      };
      annotation: Array<
        concepts.MappingAnnotation & {
          _view_: undefined;
          description: concepts.Description;
        }
      >;
    }
  >;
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
        IsOpen: boolean;
        Submitted: concepts.Date;
        Labels: Array<
          concepts.LabelObject & {
            _view_: views.LabelobjectView;
          }
        >;
      }
    >;
  };
  review: concepts.Artefact & {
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
        closed: boolean;
      }
    >;
  };
};