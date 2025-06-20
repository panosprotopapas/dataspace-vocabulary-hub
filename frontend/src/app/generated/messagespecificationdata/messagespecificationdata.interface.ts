/*
 * Generated code by Ampersand compiler
 * File:        messagespecificationdata/messagespecificationdata.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type MessagespecificationdataInterface = concepts.Message & {
  _view_: views.MessageView;
  modelVersion: concepts.MessageModelVersion & {
    _view_: views.SpecversiondefaultView;
    name: concepts.Name;
    version: concepts.VersionId;
    status: concepts.VersionStatus;
    project: concepts.Project & {
      _view_: views.ProjectnameView;
      name: concepts.ProjectName;
      metadataTypes: Array<
        concepts.MetadataType & {
          _view_: views.MetadatatypeView;
          key: concepts.MetaKey;
          label: concepts.Label;
          description: concepts.Description;
        }
      >;
    };
    prefLanguage: concepts.Language & {
      _view_: undefined;
    };
  };
  namespace: concepts.URI;
  namespaces: Array<
    concepts.MessageNS & {
      _view_: views.NamespaceView;
      prefix: concepts.NsAbbr;
      uri: concepts.URI;
    }
  >;
  elements: Array<
    concepts.Element & {
      _view_: views.ElementdefaultView;
      namespace: concepts.URI;
      name: concepts.Name;
      label: concepts.Name;
      parent: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
      path: concepts.Element & {
        _view_: views.ElementpathView;
      };
      pathWithoutNs: concepts.Element & {
        _view_: views.ElementpathwithoutnsView;
      };
      isVisible: boolean;
      definition: concepts.Definition;
      min: concepts.Multiplicity;
      max: concepts.Multiplicity;
      seqNr: concepts.SeqNr;
      isAttribute: boolean;
      propertyUri: concepts.URI;
      classUri: concepts.URI;
      baseDatatypeUri: concepts.URI;
      jsonPointer: concepts.Path;
      restriction: Array<concepts.Restriction>;
      allowedValues: Array<concepts.Value>;
      fixedValue: concepts.Value;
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
      exampleValue: Array<concepts.Value>;
      usageNote: Array<concepts.Note>;
      allowAdditionalProperties: boolean;
    }
  >;
  ontologies: Array<
    concepts.OntologyVersion & {
      _view_: views.SpecversiondefaultView;
      content: concepts.HugeContent;
    }
  >;
  jsonSchemas: Array<
    concepts.JsonSchemaSpecVersion & {
      _view_: views.SpecversiondefaultView;
    }
  >;
};