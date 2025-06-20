/*
 * Generated code by Ampersand compiler
 * File:        list-all-specifications/list-all-specifications.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ListAllSpecificationsInterface = concepts.SESSION & {
  _view_: views.SessionView;
  Message_32_models: Array<
    concepts.MessageModel & {
      _view_: views.SpecificationdefaultView;
      Message_32_model: concepts.MessageModel & {
        _view_: views.SpecificationdefaultView;
      };
      Specification_32_id: concepts.Identifier;
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
    }
  >;
  Ontology_32_models: Array<
    concepts.Ontology & {
      _view_: views.SpecificationdefaultView;
      Ontology_32_model: concepts.Ontology & {
        _view_: views.SpecificationdefaultView;
      };
      Specification_32_id: concepts.Identifier;
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
    }
  >;
  Technical_32_standards: Array<
    concepts.TechnicalStandard & {
      _view_: views.SpecificationdefaultView;
      Standard: concepts.TechnicalStandard & {
        _view_: views.SpecificationdefaultView;
      };
      Specification_32_id: concepts.Identifier;
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
    }
  >;
  External_32_specs: Array<
    concepts.ExternalSpecification & {
      _view_: views.SpecificationdefaultView;
      Specification: concepts.ExternalSpecification & {
        _view_: views.SpecificationdefaultView;
      };
      Specification_32_id: concepts.Identifier;
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
    }
  >;
  Taxonomies: Array<
    concepts.Taxonomy & {
      _view_: views.SpecificationdefaultView;
      Specification: concepts.Taxonomy & {
        _view_: views.SpecificationdefaultView;
      };
      Specification_32_id: concepts.Identifier;
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
    }
  >;
  Json_32_Schema_32_specs: Array<
    concepts.JsonSchemaSpecification & {
      _view_: views.SpecificationdefaultView;
      Specification: concepts.JsonSchemaSpecification & {
        _view_: views.SpecificationdefaultView;
      };
      Specification_32_id: concepts.Identifier;
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
    }
  >;
};