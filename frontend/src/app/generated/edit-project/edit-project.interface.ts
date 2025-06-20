/*
 * Generated code by Ampersand compiler
 * File:        edit-project/edit-project.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditProjectInterface = concepts.Project & {
  _view_: views.ProjectnameView;
  Name: concepts.ProjectName;
  Is_32_public: boolean;
  Group: concepts.Group & {
    _view_: views.GroupnameView;
  };
  Account: concepts.Account & {
    _view_: views.AccountView;
  };
  Specifications: Array<
    concepts.Specification & {
      _view_: views.SpecificationdefaultView;
      Specification: concepts.Specification & {
        _view_: views.SpecificationlinkView;
      };
      Identifier: concepts.Identifier;
      Order: concepts.SeqNr;
      Highlighted_32_: boolean;
    }
  >;
  Meta_32_data_32_types: Array<
    concepts.MetadataType & {
      _view_: views.MetadatatypeView;
      Key: concepts.MetaKey;
      Label: concepts.Label;
      Description: concepts.Description;
      Order: concepts.SeqNr;
    }
  >;
  Labels: Array<
    concepts.LabelObject & {
      _view_: views.LabelobjectView;
      Label: concepts.Label;
      Description: concepts.Description;
      Color: concepts.Color;
    }
  >;
};