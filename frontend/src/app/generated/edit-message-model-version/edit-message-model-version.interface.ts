/*
 * Generated code by Ampersand compiler
 * File:        edit-message-model-version/edit-message-model-version.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditMessageModelVersionInterface = concepts.MessageModelVersion & {
  _view_: views.SpecversiondefaultView;
  Version_32_mngt: concepts.MessageModelVersion & {
    _view_: views.SpecversiondefaultView;
    Specification: concepts.Specification & {
      _view_: views.SpecificationlinkView;
    };
    Version_32_id: concepts.VersionId;
    Status: concepts.VersionStatus;
    Published: boolean;
    Highlighted: boolean;
    Publication_32_date: concepts.Date;
    Lock_32_note: 'Locking a version will lock all elements. Unlocking single elements is possible after unlocking this version';
    Locked: boolean;
    Previous_32_version: concepts.SpecVersion & {
      _view_: views.SpecversiondefaultView;
      selectFrom: Array<
        concepts.SpecVersion & {
          _view_: views.SpecversiondefaultView;
        }
      >;
      setRelation: concepts.SpecVersion & {
        _view_: views.SpecversiondefaultView;
      };
      emptyOption: '- Select previous version -';
      noOptionsTxt: 'No other versions to select from';
    };
    Backward_32_compatible_63_: boolean;
  };
  Release_32_notes: concepts.Note;
  Message_32_model: concepts.MessageModelVersion & {
    _view_: views.SpecversiondefaultView;
    Import_32_ontologies: Array<
      concepts.OntologyVersion & {
        _view_: views.SpecversiondefaultView;
      }
    >;
    Import_32_Json_32_schemas: Array<
      concepts.JsonSchemaSpecVersion & {
        _view_: views.SpecversiondefaultView;
      }
    >;
    Pref_32_language: concepts.Language & {
      _view_: undefined;
    };
    Message_32_definition: concepts.Message & {
      _view_: views.MessageView;
      Message_32_name: concepts.Name;
      Based_32_on_32_class_32__40_full_32_URI_41_: concepts.URI;
      JSON_32_pointer_32_to_32_root_32__40_in_32_case_32_of_32_JSON_32_schema_41_: concepts.Path;
      Namespace_32_URI: concepts.URI;
      Predecessor: concepts.Message & {
        _view_: views.MessageView;
        selectFrom: Array<
          concepts.Message & {
            _view_: views.MessageView;
          }
        >;
        setRelation: concepts.Element & {
          _view_: views.ElementdefaultView;
        };
        emptyOption: '- Select previous message -';
        noOptionsTxt: 'No message models to select from';
      };
      Mappings_32__40_new_32_style_41_: Array<
        concepts.MessageMapping & {
          _view_: views.MessagemappingdefaultView;
          Target_32_message: concepts.Message & {
            _view_: views.MessageView;
          };
          Description: concepts.Description;
        }
      >;
    };
  };
  Namespaces: concepts.Message & {
    _view_: views.MessageView;
    Message_32_namespace: concepts.URI;
    Use_32_message_32_ns_32_for_32_all_32_elements: boolean;
    Namespaces_32_used: Array<
      concepts.MessageNS & {
        _view_: views.NamespaceView;
        URI: concepts.URI;
        Prefix: concepts.NsAbbr;
      }
    >;
  };
  Validator: Array<
    concepts.SyntaxBinding & {
      _view_: views.SyntaxbindingView;
      Syntax_32_binding: concepts.SyntaxBinding & {
        _view_: views.SyntaxbindingView;
      };
      Syntax: concepts.SyntaxType & {
        _view_: undefined;
      };
      Name: concepts.Name;
      Include_32_generated_32_schema: boolean;
      Validator_32_enabled: boolean;
      Validate_32_schema: boolean;
      Validate_32_business_32_rules: boolean;
      Validate_32_codelist_32_values_32__40_experimental_41_: boolean;
    }
  >;
  Documentation: concepts.MessageModelVersion & {
    _view_: views.SpecversiondefaultView;
    Other_32_documentation: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    Related_32_specifications: Array<
      concepts.SpecVersion & {
        _view_: views.SpecversiondefaultView;
      }
    >;
  };
  Acknowledgements: concepts.MessageModelVersion & {
    _view_: views.SpecversiondefaultView;
    Authors: Array<
      concepts.Person & {
        _view_: views.PersonfullnameView;
      }
    >;
    Contributors: Array<
      concepts.Person & {
        _view_: views.PersonfullnameView;
      }
    >;
  };
};