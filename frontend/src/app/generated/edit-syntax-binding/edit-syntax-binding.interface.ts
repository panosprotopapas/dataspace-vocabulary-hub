/*
 * Generated code by Ampersand compiler
 * File:        edit-syntax-binding/edit-syntax-binding.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditSyntaxBindingInterface = concepts.SyntaxBinding & {
  _view_: views.SyntaxbindingView;
  Options: concepts.SyntaxBinding & {
    _view_: views.SyntaxbindingView;
    Binding_32_for: concepts.MessageModelVersion & {
      _view_: views.SpecversiondefaultView;
    };
    Syntax: concepts.SyntaxType & {
      _view_: undefined;
    };
    Name: concepts.Name;
    Validator_32_enabled: boolean;
    Validate_32_schema: boolean;
    Validate_32_business_32_rules: boolean;
    Validate_32_codelist_32_values_32__40_experimental_41_: boolean;
  };
  Validation: concepts.SyntaxBinding & {
    _view_: views.SyntaxbindingView;
    XML: concepts.SyntaxBinding & {
      _view_: views.SyntaxbindingView;
      Include_32_generated_32_schema: boolean;
      XML_32_schema: concepts.XSDFile & {
        _view_: views.FileobjectView;
      };
      Schematron: Array<
        concepts.SchematronObject & {
          _view_: undefined;
          Name: concepts.Name;
          Default_32_on: boolean;
          File: concepts.FileObject & {
            _view_: views.FileobjectView;
          };
          Content: concepts.CodeBlock;
        }
      >;
    };
    JSON: concepts.SyntaxBinding & {
      _view_: views.SyntaxbindingView;
      Include_32_generated_32_schema: boolean;
      JSON_32_schemas: Array<
        concepts.JsonSchemaSpecVersion & {
          _view_: views.SpecversiondefaultView;
        }
      >;
    };
  };
  Examples: Array<
    concepts.ExampleObject & {
      _view_: views.ExampleobjectView;
      Name: concepts.Name;
      Content: concepts.CodeBlock;
    }
  >;
  Examples_32_from_32_root_32_element: Array<
    concepts.ExampleObject & {
      _view_: views.ExampleobjectView;
      Root_32_element: Array<
        concepts.Element & {
          _view_: views.ElementpathView;
        }
      >;
      Example_32_name: concepts.Name;
      Content: concepts.CodeBlock;
    }
  >;
};