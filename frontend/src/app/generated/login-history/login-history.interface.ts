/*
 * Generated code by Ampersand compiler
 * File:        login-history/login-history.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type LoginHistoryInterface = concepts.Account & {
  _view_: views.AccountView;
  Latest_32_login: concepts.DateTime;
  Login_32_timestamps: Array<concepts.DateTime>;
};