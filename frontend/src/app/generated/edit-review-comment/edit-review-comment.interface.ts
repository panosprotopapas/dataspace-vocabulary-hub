/*
 * Generated code by Ampersand compiler
 * File:        edit-review-comment/edit-review-comment.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditReviewCommentInterface = concepts.DiscussionPost & {
  _view_: views.DiscussionpostView;
  _35__32_: concepts.DPID__AI;
  About: concepts.Artefact & {
    _view_: views.ArtefactView;
  };
  Comment: concepts.Content;
  By: concepts.Account & {
    _view_: views.AccountView;
  };
  Date: concepts.Date;
  Labels: Array<concepts.Label>;
  Closed: boolean;
  Replies: Array<
    concepts.DiscussionPost & {
      _view_: views.DiscussionpostView;
      Comment: concepts.Content;
      By: concepts.Account & {
        _view_: views.AccountView;
      };
      Date: concepts.Date;
    }
  >;
};