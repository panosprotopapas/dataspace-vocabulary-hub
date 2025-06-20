/*
 * Generated code by Ampersand compiler
 * File:        business-rule/business-rule.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type BusinessRuleInterface = concepts.BusinessRule & {
  _view_: views.BridView;
  Human_32_readable_32_ID: concepts.BRID;
  Rule_32_text: concepts.Description;
  Purpose: concepts.Description;
  Category: concepts.BRCategory & {
    _view_: undefined;
  };
  Flag: concepts.BRFlag & {
    _view_: undefined;
  };
  Validation: concepts.BusinessRule & {
    _view_: views.BridView;
    Schematron: concepts.SchematronRule & {
      _view_: undefined;
      Context: concepts.XMLPath;
      Assertions: Array<
        concepts.SchematronAssert & {
          _view_: undefined;
          Test: concepts.XSLTPattern;
          Violation_32_message: concepts.Description;
        }
      >;
    };
  };
  Used_32_by: concepts.BusinessRule & {
    _view_: views.BridView;
    messageModels: Array<
      concepts.Element & {
        _view_: views.ElementdefaultView;
        Element: concepts.Element & {
          _view_: views.ElementpathView;
        };
        Part_32_of_32_message: concepts.Message & {
          _view_: views.MessageView;
        };
      }
    >;
  };
};