/*
 * Generated code by Ampersand compiler
 * File:        review-comment/review-comment.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ReviewCommentInterface = concepts.DiscussionPost & {
  _view_: views.DiscussionpostView;
  Id: concepts.DPID__AI;
  Comment: concepts.Content;
  newReply: Array<
    concepts.DiscussionPost & {
      _view_: views.DiscussionpostView;
      comment: concepts.Content;
    }
  >;
};