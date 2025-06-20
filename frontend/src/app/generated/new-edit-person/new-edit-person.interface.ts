/*
 * Generated code by Ampersand compiler
 * File:        new-edit-person/new-edit-person.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type NewEditPersonInterface = concepts.Person & {
  _view_: views.PersonfullnameView;
  First_32_name: concepts.FirstName;
  Last_32_name: concepts.LastName;
  Initials: concepts.Initials;
  Email: concepts.Emailaddress;
  Phonenumbers: Array<concepts.PhoneNumber>;
};