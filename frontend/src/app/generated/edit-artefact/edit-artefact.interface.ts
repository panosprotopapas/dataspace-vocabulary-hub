/*
 * Generated code by Ampersand compiler
 * File:        edit-artefact/edit-artefact.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditArtefactInterface = concepts.Artefact & {
  _view_: views.ArtefactView;
  Labels: concepts.Artefact & {
    _view_: views.ArtefactView;
    selectFrom: Array<
      concepts.LabelObject & {
        _view_: views.LabelobjectView;
      }
    >;
    setRelation: Array<
      concepts.LabelObject & {
        _view_: views.LabelobjectView;
      }
    >;
    emptyOption: '- Add label -';
    noOptionsTxt: 'No project labels specified to select from';
  };
  Notes_32__40_not_32_public_41_: concepts.Note;
  Issue: Array<
    concepts.Issue & {
      _view_: views.IssueView;
      _35_: concepts.IssueIID__AI;
      Issue: concepts.Issue & {
        _view_: views.IssueView;
      };
      Submitter: concepts.Account & {
        _view_: views.AccountView;
      };
      Is_32_open: boolean;
      Submitted: concepts.Date;
    }
  >;
};