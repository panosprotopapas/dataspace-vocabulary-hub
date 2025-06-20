/*
 * Generated code by Ampersand compiler
 * File:        edit-upload/edit-upload.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditUploadInterface = concepts.FileObject & {
  _view_: views.FileobjectView;
  File: concepts.FileObject & {
    _view_: views.FileobjectView;
  };
  Display_32_name: concepts.Label;
  Path_32_to_32_file: concepts.FilePath;
  Seq_32_nr: concepts.SeqNr;
  Used_32_by: concepts.FileObject & {
    _view_: views.FileobjectView;
    Specifications: Array<
      concepts.Specification & {
        _view_: views.SpecificationdefaultView;
      }
    >;
    Specification_32_icon_32_files: Array<
      concepts.Specification & {
        _view_: views.SpecificationdefaultView;
      }
    >;
    Spec_32_versions: Array<
      concepts.SpecVersion & {
        _view_: views.SpecversiondefaultView;
      }
    >;
    Schematron_32_objects: Array<
      concepts.SchematronObject & {
        _view_: undefined;
      }
    >;
    Issue: Array<
      concepts.Issue & {
        _view_: views.IssueView;
      }
    >;
    Meeting_32_agenda: Array<
      concepts.Meeting & {
        _view_: views.MeetingView;
      }
    >;
    Meeting_32_minutes: Array<
      concepts.Meeting & {
        _view_: views.MeetingView;
      }
    >;
    Message_32_XSDs: Array<
      concepts.MessageModelVersion & {
        _view_: views.SpecversiondefaultView;
      }
    >;
  };
};