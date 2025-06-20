/*
 * Generated code by Ampersand compiler
 * File:        evalidatormessages/evalidatormessages.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EvalidatormessagesInterface = Array<
  concepts.Project & {
    _view_: views.ProjectnameView;
    id: concepts.Project & {
      _view_: views.ProjectnameView;
    };
    name: concepts.ProjectName;
    seqNr: concepts.SeqNr;
    specifications: Array<
      concepts.MessageModel & {
        _view_: views.SpecificationdefaultView;
        id: concepts.MessageModel & {
          _view_: views.SpecificationdefaultView;
        };
        label: concepts.Name;
        seqNr: concepts.SeqNr;
        project: concepts.Project & {
          _view_: views.ProjectnameView;
        };
        versions: Array<
          concepts.SpecVersion & {
            _view_: views.SpecversiondefaultView;
            id: concepts.MessageModelVersion & {
              _view_: views.SpecversiondefaultView;
            };
            versionId: concepts.VersionId;
            versionStatus: concepts.VersionStatus;
            rootNode: concepts.Message & {
              _view_: views.MessageView;
            };
            syntaxBindings: Array<
              concepts.SyntaxBinding & {
                _view_: views.SyntaxbindingView;
                id: concepts.SyntaxBinding & {
                  _view_: views.SyntaxbindingView;
                };
                name: concepts.Name;
                syntaxType: concepts.SyntaxType & {
                  _view_: undefined;
                };
                enabled: boolean;
                validateSchema: boolean;
                validateBRs: boolean;
                validateCodelists: boolean;
                schema: concepts.XSDFile & {
                  _view_: views.FileobjectView;
                };
                includeGeneratedSchema: boolean;
                schematron: Array<
                  concepts.SchematronObject & {
                    _view_: undefined;
                    id: concepts.SchematronObject & {
                      _view_: undefined;
                    };
                    name: concepts.Name;
                    selectedByDefault: boolean;
                    fileRef: concepts.FileObject & {
                      _view_: views.FileobjectView;
                    };
                  }
                >;
                examples: Array<
                  concepts.ExampleObject & {
                    _view_: views.ExampleobjectView;
                    id: concepts.ExampleObject & {
                      _view_: views.ExampleobjectView;
                    };
                    name: concepts.Name;
                  }
                >;
              }
            >;
          }
        >;
      }
    >;
  }
>;