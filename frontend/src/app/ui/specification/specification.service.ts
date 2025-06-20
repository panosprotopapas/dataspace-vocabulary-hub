import { Injectable } from '@angular/core';
import { shareReplay } from 'rxjs';

import { PrimeIcons } from 'primeng/api';

import { ExternalSpecificationInterface } from '../../generated/external-specification/external-specification.interface';
import { MessageModelInterface } from '../../generated/message-model/message-model.interface';
import { OntologyModelInterface } from '../../generated/ontology-model/ontology-model.interface';
import { ProjectsInterface } from '../../generated/projects/projects.interface';
import { TaxonomyInterface } from '../../generated/taxonomy/taxonomy.interface';
import { TechnicalStandardInterface } from '../../generated/technical-standard/technical-standard.interface';
import { JsonSchemaSpecificationInterface } from '../../generated/json-schema-specification/json-schema-specification.interface';
import { AllspecificationsInterface } from '../../generated/allspecifications/allspecifications.interface';
import { BackendExtraService } from '../../shared_sth/services/backend-extra.service';

export type Specification =
  | MessageModelInterface
  | OntologyModelInterface
  | TechnicalStandardInterface
  | ExternalSpecificationInterface
  | TaxonomyInterface
  | JsonSchemaSpecificationInterface;

@Injectable({ providedIn: 'root' })
export class SpecificationService {
  validatorInfoOrNull$ = this.backendExtra
    .getEvalidatorInfoOrNull()
    .pipe(shareReplay());

  constructor(private backendExtra: BackendExtraService) {}

  hasAcknowledgements(spec?: Specification): boolean {
    if (!spec) return false;

    for (const num of [
      spec.More.Acknowledgements.Created_32_by.length,
      spec.More.Acknowledgements.Authors.length,
      spec.More.Acknowledgements.Contributors.length,
    ]) {
      if (num > 0) return true;
    }

    return false;
  }

  pickHighlightedVersion(spec?: ProjectsInterface[0]['specifications'][0]) {
    if (!spec || spec.versions.length == 0) {
      return undefined;
    }

    // Marked as highlighted
    let version = spec.versions.find((v) => v.isHighlighted);
    if (version) return version;

    // Highest publication date
    version = spec.versions
      .filter((v) => !!v.publicationDate)
      .sort(
        (a, b) =>
          new Date(b.publicationDate).getTime() -
          new Date(a.publicationDate).getTime(),
      )[0];
    if (version) return version;

    // Highest version id
    version = spec.versions
      .filter((v) => !!v.versionId)
      .sort((a, b) => {
        // Compare versions like '0.2.18'

        const partsA = a.versionId.split('.');
        const partsB = b.versionId.split('.');

        for (let i = 0; i < partsA.length; i++) {
          const partA = parseInt(partsA[i]);
          const partB = parseInt(partsB[i]);

          if (partA != partB) {
            return partB - partA; // highest first
          }
        }

        return 0;
      })[0];
    if (version) return version;

    // Just pick first
    return spec.versions[0];
  }

  getSpecificationType(
    spec:
      | ProjectsInterface[0]['specifications'][0]
      | AllspecificationsInterface[0],
  ): SpecificationType {
    if (spec.messageModel !== null) {
      return SpecificationType.MessageModel;
    }
    if (spec.ontology !== null) {
      return SpecificationType.Ontology;
    }
    if (spec.technicalSpec !== null) {
      return SpecificationType.TechnicalStandard;
    }
    if (spec.externalSpec !== null) {
      return SpecificationType.ExternalSpecification;
    }
    if (spec.taxonomy !== null) {
      return SpecificationType.Taxonomy;
    }
    if (spec.jsonSchemaSpec !== null) {
      return SpecificationType.JsonSchema;
    }

    console.error(`Unknown spec type`, spec);
    throw 'Unknown spec type';
  }

  isDeprecated(versionStatus: string | null): boolean {
    return versionStatus?.toLowerCase() === 'deprecated';
  }

  getSpecificationTypeIcon(
    spec:
      | ProjectsInterface[0]['specifications'][0]
      | AllspecificationsInterface[0],
  ): string {
    switch (this.getSpecificationType(spec)) {
      case SpecificationType.MessageModel:
        return PrimeIcons.LIST;
      case SpecificationType.Taxonomy:
        return PrimeIcons.SITEMAP;
      case SpecificationType.Ontology:
        return PrimeIcons.SHARE_ALT;
      case SpecificationType.ExternalSpecification:
        return PrimeIcons.EXTERNAL_LINK;
      case SpecificationType.TechnicalStandard:
      case SpecificationType.JsonSchema:
      default:
        return PrimeIcons.FILE;
    }
  }

  translateSpecificationType(type: SpecificationType): string {
    // Strings must be literally in source code to be picked up by extract:i18n
    switch (type) {
      case SpecificationType.MessageModel:
        return $localize`message`;
      case SpecificationType.Taxonomy:
        return $localize`taxonomy`;
      case SpecificationType.Ontology:
        return $localize`ontology`;
      case SpecificationType.ExternalSpecification:
        return $localize`external`;
      case SpecificationType.TechnicalStandard:
        return $localize`technical standard`;
      case SpecificationType.JsonSchema:
        return $localize`json schema`;
    }
  }
}

export enum SpecificationType {
  MessageModel = 'message',
  Ontology = 'ontology',
  TechnicalStandard = 'technical standard',
  ExternalSpecification = 'external',
  Taxonomy = 'taxonomy',
  JsonSchema = 'json schema',
}
