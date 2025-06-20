/*
 * Generated code by Ampersand compiler
 * File:        business-rules/business-rules.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type BusinessRulesInterface = Array<
  concepts.BusinessRule & {
    _view_: views.BridView;
    Business_32_rule: concepts.BRID;
    Rule_32_text: concepts.Description;
    Category: concepts.BRCategory & {
      _view_: undefined;
    };
    Flag: concepts.BRFlag & {
      _view_: undefined;
    };
    Locked: boolean;
    Edit_47_view: concepts.BusinessRule & {
      _view_: views.BridView;
    };
  }
>;