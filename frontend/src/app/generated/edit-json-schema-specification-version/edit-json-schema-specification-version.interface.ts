/*
 * Generated code by Ampersand compiler
 * File:        edit-json-schema-specification-version/edit-json-schema-specification-version.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditJsonSchemaSpecificationVersionInterface = concepts.JsonSchemaSpecVersion & {
  _view_: views.SpecversiondefaultView;
  Version_32_mngt: concepts.SpecVersion & {
    _view_: views.SpecversiondefaultView;
    Specification: concepts.Specification & {
      _view_: views.SpecificationdefaultView;
    };
    Version_32_id: concepts.VersionId;
    Status: concepts.VersionStatus;
    Locked: boolean;
    Published: boolean;
    Highlighted: boolean;
    Publication_32_date: concepts.Date;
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
    _40_Other_41__32_documentation: Array<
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
  Schema_32_content: concepts.JsonSchemaSpecVersion & {
    _view_: views.SpecversiondefaultView;
    Schema_32_URL: concepts.URL;
    Local_32_content: concepts.HugeContent;
  };
  Release_32_notes: concepts.Note;
  Used_32_by: Array<
    concepts.MessageModelVersion & {
      _view_: views.SpecversiondefaultView;
      Message_32_model: concepts.MessageModel & {
        _view_: views.SpecificationdefaultView;
      };
      Version: concepts.MessageModelVersion & {
        _view_: views.SpecversiondefaultView;
      };
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
    }
  >;
  Acknowledgements: concepts.JsonSchemaSpecVersion & {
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