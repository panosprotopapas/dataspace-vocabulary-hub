/*
 * Generated code by Ampersand compiler
 * File:        evalidatorinfo/evalidatorinfo.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EvalidatorinfoInterface = concepts.SyntaxBinding & {
  _view_: views.SyntaxbindingView;
  validatorEnabled: boolean;
  syntaxType: concepts.SyntaxType & {
    _view_: undefined;
  };
  validateSchema: boolean;
  includeGeneratedSchema: boolean;
  rootNodeId: concepts.Message & {
    _view_: views.MessageView;
  };
  schemaLocation: concepts.FilePath;
  validateBRs: boolean;
  businessRules: Array<
    concepts.BusinessRule & {
      _view_: views.BridView;
      id: concepts.BusinessRule & {
        _view_: views.BridView;
      };
      brid: concepts.BRID;
      description: concepts.Description;
      phase: concepts.BRCategory & {
        _view_: undefined;
      };
      flag: concepts.BRFlag & {
        _view_: undefined;
      };
      schematron: concepts.SchematronRule & {
        _view_: undefined;
        context: concepts.XMLPath;
        assert: Array<
          concepts.SchematronAssert & {
            _view_: undefined;
            test: concepts.XSLTPattern;
            message: concepts.Description;
          }
        >;
      };
    }
  >;
  namespaces: Array<
    concepts.MessageNS & {
      _view_: views.NamespaceView;
      prefix: concepts.NsAbbr;
      uri: concepts.URI;
    }
  >;
  validateCodelists: boolean;
  codelists: Array<
    concepts.Codelist & {
      _view_: views.CodelistnameView;
      id: concepts.Codelist & {
        _view_: views.CodelistnameView;
      };
      name: concepts.CLName;
      validate: Array<
        concepts.Codelist & {
          _view_: views.CodelistnameView;
        }
      >;
      codes: Array<
        concepts.CodelistEntry & {
          _view_: views.ClecodeView;
          code: concepts.Code;
        }
      >;
    }
  >;
  codelistElements: Array<
    concepts.Element & {
      _view_: views.ElementdefaultView;
      elementId: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
      xpath: concepts.XMLPath;
      codelists: Array<
        concepts.Codelist & {
          _view_: views.CodelistnameView;
        }
      >;
    }
  >;
  schematronObjects: Array<
    concepts.SchematronObject & {
      _view_: undefined;
      filePath: concepts.FilePath;
      content: concepts.CodeBlock;
    }
  >;
  jsonSchemaSpecVersions: Array<
    concepts.JsonSchemaSpecVersion & {
      _view_: views.SpecversiondefaultView;
      content: concepts.HugeContent;
    }
  >;
};