/*
 * Generated code by Ampersand compiler
 * File:        edit-element/edit-element.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditElementInterface = concepts.Element & {
  _view_: views.ElementheaderView;
  Element: concepts.Element & {
    _view_: views.ElementdefaultView;
    Label: concepts.Name;
    Element_32_name: concepts.Name;
    Namespace: concepts.URI;
    Definition: concepts.Definition;
    Min_32_multiplicity: concepts.Multiplicity;
    Max_32_multiplicity: concepts.Multiplicity;
    Property_32_link: concepts.URI;
    Type_32__40_target_32_class_41_: concepts.Element & {
      _view_: views.ElementdefaultView;
      uri: concepts.URI;
      ontologies: Array<
        concepts.OntologyVersion & {
          _view_: views.SpecversiondefaultView;
        }
      >;
    };
    Base_32_datatype: concepts.URI;
    Sub_32_elements: Array<
      concepts.Element & {
        _view_: views.ElementdefaultView;
        Visible: boolean;
        Seq_32_nr: concepts.SeqNr;
        Min: concepts.Multiplicity;
        Max: concepts.Multiplicity;
        Name: concepts.Name;
        Is_32_attribute: boolean;
      }
    >;
    Allow_32_additional_32_properties: boolean;
  };
  Constraints: concepts.Element & {
    _view_: views.ElementdefaultView;
    Example_32_value: Array<concepts.Value>;
    Allowed_32_values: Array<concepts.Value>;
    Codelists: Array<
      concepts.Codelist & {
        _view_: views.CodelistnameView;
      }
    >;
    Business_32_rules: Array<
      concepts.BusinessRule & {
        _view_: views.BridView;
        Id: concepts.BusinessRule & {
          _view_: views.BridView;
        };
        Description: concepts.Description;
        Flag: concepts.BRFlag & {
          _view_: undefined;
        };
      }
    >;
    Fixed_32_value: concepts.Value;
    Min_32_inclusive_32_value: concepts.Float;
    Max_32_inclusive_32_value: concepts.Float;
    Min_32_exclusive_32_value: concepts.Float;
    Max_32_exclusive_32_value: concepts.Float;
    Max_32_total_32_digits: concepts.Integer;
    Max_32_fraction_32_digits: concepts.Integer;
    Min_32_length: concepts.Integer;
    Max_32_length: concepts.Integer;
    Exact_32_length: concepts.Integer;
    Text_32_Pattern: concepts.Regex;
    Other_32_restrictions_32__40_free_32_text_41_: Array<concepts.Restriction>;
  };
  Metadata: concepts.Artefact & {
    _view_: views.ArtefactView;
    List: Array<
      concepts.Metadata & {
        _view_: undefined;
        Field: concepts.Metadata & {
          _view_: undefined;
          selectFrom: Array<
            concepts.MetadataType & {
              _view_: views.MetadatatypeView;
            }
          >;
          setRelation: concepts.MetadataType & {
            _view_: views.MetadatatypeView;
          };
          emptyOption: '- Type -';
          noOptionsTxt: 'No project metadata types defined to select from';
        };
        Value: concepts.MetaValue;
      }
    >;
  };
  Usage_32_notes: concepts.Element & {
    _view_: views.ElementdefaultView;
    GDPR_32_flag: boolean;
    GDPR_32_note: concepts.Note;
    Usage_32_notes: Array<concepts.Note>;
  };
  Code: concepts.Element & {
    _view_: views.ElementdefaultView;
    Examples: Array<
      concepts.ExampleObject & {
        _view_: views.ExampleobjectView;
        Name: concepts.Name;
        Syntax_32_binding: concepts.ExampleObject & {
          _view_: views.ExampleobjectView;
          selectFrom: Array<
            concepts.SyntaxBinding & {
              _view_: views.SyntaxbindingView;
            }
          >;
          setRelation: concepts.SyntaxBinding & {
            _view_: views.SyntaxbindingView;
          };
          emptyOption: '- Select related syntax binding -';
          noOptionsTxt: 'No syntax bindings configured for this message model version';
        };
        Content: concepts.CodeBlock;
      }
    >;
  };
  Mappings: Array<
    concepts.ElementMapping & {
      _view_: views.ElementmappingdefaultView;
      Part_32_of_32_mapping: concepts.ElementMapping & {
        _view_: views.ElementmappingdefaultView;
        selectFrom: Array<
          concepts.MessageMapping & {
            _view_: views.MessagemappingdefaultView;
          }
        >;
        setRelation: concepts.MessageMapping & {
          _view_: views.MessagemappingdefaultView;
        };
        emptyOption: '- Select message mapping -';
        noOptionsTxt: 'No message mappings configured';
      };
      Target_32_element: concepts.ElementMapping & {
        _view_: views.ElementmappingdefaultView;
        selectFrom: Array<
          concepts.Element & {
            _view_: views.ElementpathView;
          }
        >;
        setRelation: concepts.Element & {
          _view_: views.ElementdefaultView;
        };
        emptyOption: '- Select element -';
        noOptionsTxt: 'No elements to select from in target message';
      };
      Mapping_32_annotations: Array<
        concepts.MappingAnnotation & {
          _view_: undefined;
          Description: concepts.Description;
        }
      >;
    }
  >;
  Development: concepts.Artefact & {
    _view_: views.ArtefactView;
    Labels: concepts.Artefact & {
      _view_: views.ArtefactView;
      selectFrom: Array<
        concepts.LabelObject & {
          _view_: views.LabelobjectView;
        }
      >;
      setRelation: Array<
        concepts.LabelObject & {
          _view_: views.LabelobjectView;
        }
      >;
      emptyOption: '- Add label -';
      noOptionsTxt: 'No project labels specified to select from';
    };
    Notes_32__40_not_32_public_41_: concepts.Note;
    Issue: Array<
      concepts.Issue & {
        _view_: views.IssueView;
        _35_: concepts.IssueIID__AI;
        Issue: concepts.Issue & {
          _view_: views.IssueView;
        };
        Submitter: concepts.Account & {
          _view_: views.AccountView;
        };
        Is_32_open: boolean;
        Submitted: concepts.Date;
      }
    >;
  };
  Techn_46__32_details: concepts.Element & {
    _view_: views.ElementdefaultView;
    Note: 'Changes here can have side affects. Edit with care!';
    Artefact: concepts.Artefact & {
      _view_: views.ArtefactnoviewView;
    };
    Json_32_pointer: concepts.Path;
    Part_32_of_32_message: concepts.Message & {
      _view_: views.MessageView;
    };
    Parent_32_element: concepts.Element & {
      _view_: views.ElementdefaultView;
    };
    Sequence_32_number: concepts.SeqNr;
    Is_32_visible: boolean;
    Is_32_attribute: boolean;
    Is_32_reference: boolean;
    Ref_32_element_32_to: concepts.Message & {
      _view_: views.MessageView;
    };
    Copy_32_is_32_processed: boolean;
    Locked: boolean;
  };
};