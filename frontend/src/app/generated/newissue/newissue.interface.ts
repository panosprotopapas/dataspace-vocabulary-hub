/*
 * Generated code by Ampersand compiler
 * File:        newissue/newissue.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type NewissueInterface = concepts.Artefact & {
  _view_: views.ArtefactView;
  issueAbout: Array<
    concepts.Issue & {
      _view_: views.IssueView;
      title: concepts.Title;
      request: concepts.Request;
    }
  >;
};