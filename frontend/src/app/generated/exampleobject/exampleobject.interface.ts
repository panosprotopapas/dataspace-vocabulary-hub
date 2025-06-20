/*
 * Generated code by Ampersand compiler
 * File:        exampleobject/exampleobject.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ExampleobjectInterface = Array<
  concepts.ExampleObject & {
    _view_: views.ExampleobjectView;
    content: concepts.CodeBlock;
  }
>;