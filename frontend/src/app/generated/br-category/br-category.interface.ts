/*
 * Generated code by Ampersand compiler
 * File:        br-category/br-category.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type BrCategoryInterface = concepts.BRCategory & {
  _view_: undefined;
  Category: concepts.BRCategory & {
    _view_: undefined;
  };
  Business_32_rules: Array<
    concepts.BusinessRule & {
      _view_: views.BridView;
      BR_32_identifier: concepts.BusinessRule & {
        _view_: views.BridView;
      };
      Rule_32_text: concepts.Description;
      Flag: concepts.BRFlag & {
        _view_: undefined;
      };
    }
  >;
};