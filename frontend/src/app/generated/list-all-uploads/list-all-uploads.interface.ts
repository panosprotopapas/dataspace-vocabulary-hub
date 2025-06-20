/*
 * Generated code by Ampersand compiler
 * File:        list-all-uploads/list-all-uploads.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ListAllUploadsInterface = Array<
  concepts.FileObject & {
    _view_: views.FileobjectView;
    Filepath: concepts.FilePath;
    File_32_object: concepts.FileObject & {
      _view_: views.FileobjectView;
    };
  }
>;