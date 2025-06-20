import { Inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { INTERFACE_ROUTE_MAPPING_TOKEN, InterfaceRouteMap } from '../../config';
import { ObjectBase } from '../../shared/objectBase.interface';

const primaryIfcIds = [
  'TreeView', // Elements
  'ConceptView', // For SkosConcept
];

/**
 * Service for working with Object._ifcs_ arrays in code.
 */
@Injectable({
  providedIn: 'root',
})
export class IfcsService {
  constructor(
    private router: Router,
    @Inject(INTERFACE_ROUTE_MAPPING_TOKEN) public routeMap: InterfaceRouteMap,
  ) {}

  navigateToFirstIfcs(resource?: ObjectBase) {
    if (!resource || !resource._ifcs_ || !resource._ifcs_.length) return;

    this.navigate(resource, resource._ifcs_[0]);
  }

  navigateToPrimaryIfc(resource?: ObjectBase) {
    // Check for primary interface defined
    const specified = resource?._ifcs_.some((ifc) => {
      if (primaryIfcIds.includes(ifc.id)) {
        this.navigate(resource, ifc);
        return true;
      }
      return false;
    });

    // Otherwise use first
    if (!specified) {
      this.navigateToFirstIfcs(resource);
    }
  }

  navigate(resource: ObjectBase, ifc: ObjectBase['_ifcs_'][0]) {
    this.router.navigate([this.routeMap[ifc.id], resource._id_]);
  }
}
