/*
 * Generated code by Ampersand compiler
 * File:        releasenotes/releasenotes.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ReleasenotesInterface = Array<
  concepts.SpecVersion & {
    _view_: views.SpecversiondefaultView;
    version: concepts.SpecVersion & {
      _view_: views.SpecversionlinkView;
    };
    publicationDate: concepts.Date;
    notes: concepts.Note;
  }
>;