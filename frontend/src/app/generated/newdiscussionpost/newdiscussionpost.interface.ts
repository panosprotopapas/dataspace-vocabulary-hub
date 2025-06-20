/*
 * Generated code by Ampersand compiler
 * File:        newdiscussionpost/newdiscussionpost.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type NewdiscussionpostInterface = concepts.Artefact & {
  _view_: views.ArtefactView;
  dpAbout: Array<
    concepts.DiscussionPost & {
      _view_: views.DiscussionpostView;
      comment: concepts.Content;
    }
  >;
};