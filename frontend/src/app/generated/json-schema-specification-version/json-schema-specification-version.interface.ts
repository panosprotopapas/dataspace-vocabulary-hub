/*
 * Generated code by Ampersand compiler
 * File:        json-schema-specification-version/json-schema-specification-version.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type JsonSchemaSpecificationVersionInterface = concepts.JsonSchemaSpecVersion & {
  _view_: views.SpecversiondefaultView;
  Version_32_of: concepts.Specification & {
    _view_: views.SpecificationlinkView;
  };
  Version_32_id: concepts.VersionId;
  Status: concepts.VersionStatus;
  Documentation: Array<
    concepts.FileObject & {
      _view_: views.FileobjectView;
    }
  >;
  Publication_32_date: concepts.Date;
  Release_32_notes: concepts.Note;
  Local_32_content: concepts.HugeContent;
  Schema_32_URL: concepts.URL;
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