/*
 * Generated code by Ampersand compiler
 * File:        codelist/codelist.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type CodelistInterface = concepts.Codelist & {
  _view_: views.CodelistnameView;
  Codelist: concepts.Codelist & {
    _view_: views.CodelistnameView;
    Name: concepts.CLName;
    Link: concepts.URL;
    Note: concepts.Note;
    Maintained_32_by: concepts.Organization & {
      _view_: views.OrgabbrnameView;
    };
    Last_32_updated: concepts.Date;
    External: boolean;
    Subset: boolean;
    List_32_is_32_union_32_of: Array<
      concepts.Codelist & {
        _view_: views.CodelistnameView;
      }
    >;
    List: Array<
      concepts.CodelistEntry & {
        _view_: views.ClecodeView;
        Code: concepts.Code;
        Description: concepts.Description;
        Added: concepts.Date;
        Removed: concepts.Date;
        Status: concepts.CLEStatus & {
          _view_: undefined;
        };
        Note: Array<concepts.Note>;
      }
    >;
  };
  Used_32_by: concepts.Codelist & {
    _view_: views.CodelistnameView;
    Message_32_models: Array<
      concepts.Element & {
        _view_: views.ElementdefaultView;
        Used_32_by_32_element: concepts.Element & {
          _view_: views.ElementpathView;
        };
        Part_32_of_32_message: concepts.Message & {
          _view_: views.MessageView;
        };
      }
    >;
    As_32_sublist_32_of_32_union_32_codelists: Array<
      concepts.Codelist & {
        _view_: views.CodelistnameView;
        Codelist: concepts.Codelist & {
          _view_: views.CodelistnameView;
        };
      }
    >;
  };
  Review: concepts.Artefact & {
    _view_: views.ArtefactView;
    posts: Array<
      concepts.DiscussionPost & {
        _view_: views.DiscussionpostView;
        date: concepts.Date;
        by: concepts.Account & {
          _view_: views.AccountView;
        };
        comment: concepts.Content;
        replies: Array<
          concepts.DiscussionPost & {
            _view_: views.DiscussionpostView;
            date: concepts.Date;
            by: concepts.Account & {
              _view_: views.AccountView;
            };
            comment: concepts.Content;
          }
        >;
        closed: boolean;
      }
    >;
  };
};