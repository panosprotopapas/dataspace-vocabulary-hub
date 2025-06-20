/*
 * Generated code by Ampersand compiler
 * File:        treeviewtree/treeviewtree.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type TreeviewtreeInterface = Array<
  concepts.Element & {
    _view_: views.ElementdefaultView;
    id: concepts.Element & {
      _view_: views.ElementdefaultView;
    };
    min: concepts.Multiplicity;
    max: concepts.Multiplicity;
    ns: concepts.URI;
    propertyUri: concepts.URI;
    classUri: concepts.URI;
    name: concepts.Name;
    label: concepts.Name;
    seqNr: concepts.SeqNr;
    attr: boolean;
    isRef: boolean;
    refTo: concepts.Message & {
      _view_: views.MessageView;
    };
    gdprFlag: boolean;
    numOpenIssues: concepts.Multiplicity;
    numOpenDiscussionPosts: concepts.Multiplicity;
    locked: boolean;
    parent: concepts.Element & {
      _view_: views.ElementdefaultView;
    };
    mapping: Array<
      concepts.Message & {
        _view_: views.ElementnoviewView;
      }
    >;
    visible: boolean;
    labels: Array<
      concepts.LabelObject & {
        _view_: views.LabelobjectView;
      }
    >;
    msgInfo: concepts.Message & {
      _view_: views.MessageView;
      project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
      modelName: concepts.Name;
      modelId: concepts.Specification & {
        _view_: views.SpecificationdefaultView;
      };
      versionId: concepts.VersionId;
      messageModelVersion: concepts.MessageModelVersion & {
        _view_: views.SpecversiondefaultView;
      };
      locked: boolean;
      previous: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
      next: Array<
        concepts.Element & {
          _view_: views.ElementdefaultView;
        }
      >;
      namespaces: Array<
        concepts.MessageNS & {
          _view_: views.NamespaceView;
          prefix: concepts.NsAbbr;
          uri: concepts.URI;
        }
      >;
      messageMappings: Array<
        concepts.MessageMapping & {
          _view_: views.MessagemappingdefaultView;
          targetMessage: concepts.Message & {
            _view_: views.MessageView;
            name: concepts.Name;
          };
        }
      >;
      usesDefinitionsFrom: Array<
        concepts.OntologyVersion & {
          _view_: views.SpecversiondefaultView;
          id: concepts.OntologyVersion & {
            _view_: views.SpecversiondefaultView;
          };
          versionId: concepts.VersionId;
          isVersionOf: concepts.Specification & {
            _view_: views.SpecificationdefaultView;
            id: concepts.Specification & {
              _view_: views.SpecificationdefaultView;
            };
            specName: concepts.Name;
          };
        }
      >;
    };
  }
>;