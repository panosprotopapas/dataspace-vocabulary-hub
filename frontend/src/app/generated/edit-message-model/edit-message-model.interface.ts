/*
 * Generated code by Ampersand compiler
 * File:        edit-message-model/edit-message-model.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditMessageModelInterface = concepts.MessageModel & {
  _view_: views.SpecificationdefaultView;
  Specification: concepts.Identifier;
  Title: concepts.Name;
  Project: concepts.Project & {
    _view_: views.ProjectnameView;
  };
  Highlighted: boolean;
  Icon: concepts.FilePath;
  IconFile: concepts.FileObject & {
    _view_: views.FileobjectView;
  };
  Short_32_description: concepts.Description;
  Description: concepts.Description;
  Versions: Array<
    concepts.MessageModelVersion & {
      _view_: views.SpecversiondefaultView;
      Version: concepts.MessageModelVersion & {
        _view_: views.SpecversiondefaultView;
      };
      Status: concepts.VersionStatus;
      Message_32_model: concepts.Message & {
        _view_: views.FitwizardView;
      };
      Locked: boolean;
      Published: boolean;
      Highlighted: boolean;
      Publication_32_date: concepts.Date;
    }
  >;
  More: concepts.MessageModel & {
    _view_: views.SpecificationdefaultView;
    Related_32_documents: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    Acknowledgements: concepts.Specification & {
      _view_: views.SpecificationdefaultView;
      Created_32_by: Array<
        concepts.Organization & {
          _view_: views.OrgabbrnameView;
        }
      >;
      Note: 'Authors and contributors are stated by version';
      Authors: Array<
        concepts.Person & {
          _view_: views.PersonfullnameView;
        }
      >;
      Contributors: Array<
        concepts.Person & {
          _view_: views.PersonfullnameView;
        }
      >;
    };
  };
};