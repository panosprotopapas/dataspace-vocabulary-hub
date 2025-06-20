/*
 * Generated code by Ampersand compiler
 * File:        ontologyversion/ontologyversion.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type OntologyversionInterface = concepts.OntologyVersion & {
  _view_: views.SpecversiondefaultView;
  editSpecVersionInfo: concepts.SpecVersion & {
    _view_: views.SpecversiondefaultView;
    Specification: concepts.Specification & {
      _view_: views.SpecificationdefaultView;
    };
    Version_32_id: concepts.VersionId;
    Status: concepts.VersionStatus;
    Locked: boolean;
    Published: boolean;
    Highlighted: boolean;
    Publication_32_date: concepts.Date;
    Previous_32_version: concepts.SpecVersion & {
      _view_: views.SpecversiondefaultView;
      selectFrom: Array<
        concepts.SpecVersion & {
          _view_: views.SpecversiondefaultView;
        }
      >;
      setRelation: concepts.SpecVersion & {
        _view_: views.SpecversiondefaultView;
      };
      emptyOption: '- Select previous version -';
      noOptionsTxt: 'No other versions to select from';
    };
    Backward_32_compatible_63_: boolean;
    _40_Other_41__32_documentation: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    Related_32_specifications: Array<
      concepts.SpecVersion & {
        _view_: views.SpecversiondefaultView;
      }
    >;
  };
  releaseNotes: concepts.Note;
  content: concepts.HugeContent;
  usesDefinitionsFrom: Array<
    concepts.MessageModelVersion & {
      _view_: views.SpecversiondefaultView;
      isVersionOf: concepts.MessageModel & {
        _view_: views.SpecificationdefaultView;
      };
      messageModelVersion: concepts.MessageModelVersion & {
        _view_: views.SpecversiondefaultView;
      };
      specProject: concepts.Project & {
        _view_: views.ProjectnameView;
      };
    }
  >;
  Acknowledgements: concepts.OntologyVersion & {
    _view_: views.SpecversiondefaultView;
    specVersionAuthor: Array<
      concepts.Person & {
        _view_: views.PersonfullnameView;
      }
    >;
    specVersionContributor: Array<
      concepts.Person & {
        _view_: views.PersonfullnameView;
      }
    >;
  };
};