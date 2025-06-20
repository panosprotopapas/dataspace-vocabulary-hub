/*
 * Generated code by Ampersand compiler
 * File:        pf-menuitems/pf-menuitems.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type PfMenuitemsInterface = Array<
  concepts.PF__NavMenuItem & {
    _view_: views.Pf_navmenuitemView;
    id: concepts.PF__NavMenuItem & {
      _view_: views.Pf_navmenuitemView;
    };
    label: concepts.PF__Label;
    seqNr: concepts.PF__SeqNr;
    ifc: concepts.PF__Interface & {
      _view_: undefined;
    };
    url: concepts.PF__URL;
    parent: concepts.PF__NavMenuItem & {
      _view_: views.Pf_navmenuitemView;
    };
  }
>;