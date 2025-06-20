/*
 * Generated code by Ampersand compiler
 * File:        taxonomydata/taxonomydata.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type TaxonomydataInterface = concepts.TaxonomyVersion & {
  _view_: views.SpecversiondefaultView;
  taxonomyId: concepts.Identifier;
  taxonomyURI: concepts.URI;
  taxonomyVersionURI: concepts.URI;
  name: concepts.Name;
  versionId: concepts.VersionId;
  versionStatus: concepts.VersionStatus;
  predecessorURI: concepts.URI;
  description: concepts.Description;
  creatorOrg: Array<concepts.OrgFullName>;
  createdDate: concepts.Date;
  concepts: Array<
    concepts.SkosConcept & {
      _view_: views.SkosconceptlinkView;
      id: concepts.SkosConcept & {
        _view_: views.SkosconceptlinkView;
      };
      localName: concepts.Name;
      seqNr: concepts.SeqNr;
      label: concepts.Label;
      altLabel: Array<concepts.Label>;
      definition: concepts.Definition;
      broader: Array<
        concepts.SkosConcept & {
          _view_: views.SkosconceptlinkView;
        }
      >;
      narrower: Array<
        concepts.SkosConcept & {
          _view_: views.SkosconceptlinkView;
        }
      >;
      references: concepts.URL;
      note: Array<concepts.Note>;
      metadata: Array<
        concepts.Metadata & {
          _view_: undefined;
          type: concepts.MetadataType & {
            _view_: views.MetadatatypeView;
          };
          value: concepts.MetaValue;
        }
      >;
    }
  >;
  topLevelConcepts: Array<
    concepts.SkosConcept & {
      _view_: views.SkosconceptlinkView;
    }
  >;
  projectMetadataTypes: Array<
    concepts.MetadataType & {
      _view_: views.MetadatatypeView;
      type: concepts.MetadataType & {
        _view_: views.MetadatatypeView;
      };
      key: concepts.MetaKey;
      label: concepts.Label;
      description: concepts.Description;
      seqNr: concepts.SeqNr;
    }
  >;
};