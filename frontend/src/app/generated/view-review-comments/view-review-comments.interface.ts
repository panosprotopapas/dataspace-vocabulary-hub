/*
 * Generated code by Ampersand compiler
 * File:        view-review-comments/view-review-comments.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ViewReviewCommentsInterface = Array<
  concepts.DiscussionPost & {
    _view_: views.DiscussionpostView;
    Id: concepts.DPID__AI;
    About: concepts.Artefact & {
      _view_: views.ArtefactView;
    };
    Comment: concepts.Content;
    By: concepts.Account & {
      _view_: views.AccountView;
    };
    Date: concepts.Date;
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
    Processed: boolean;
    Edit: concepts.DiscussionPost & {
      _view_: views.DiscussionpostView;
    };
  }
>;