import { InjectionToken } from '@angular/core';

export const INTERFACE_ROUTE_MAPPING_TOKEN =
  new InjectionToken<InterfaceRouteMap>(
    'Configuration to match interface names with angular routes',
  );

type InterfaceName = string;
type RoutePath = string;

export type InterfaceRouteMap = Record<InterfaceName, RoutePath | undefined>;

// The SessionVars are defined in the SessionVars Ampersand interface and
// included in the GET /navbar API response.
// The generated type in SessionvarsInterface incorrectly includes `_view_` properties,
// therefore we have this custom type here
export type SessionVars = {
  sessionAccount: string;
  sessionUserid: string;
  sessionAllowedRoles: string[];
  accDisplayName: string;
  accessibleInterfaces: string[];
};
