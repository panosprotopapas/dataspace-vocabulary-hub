/**
 * This file contains some manually generated HTTP calls, because either:
 * - Some are not in the generated BackendService file, because the API's are custom.
 * - The HTTP parameters or typescript types in the generated version are wrong, especially
 *   around { `metaData: false, navIfc: false` }.
 *   Some calls like `treeviewtree` need this for performance reasons, but others need the extra info.
 */
import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { Observable, catchError, of } from 'rxjs';

import { v4 as uuidv4 } from 'uuid';

import { TreeviewTreeInterface } from '../../ui/message-model/treeview.model';
import { OAuthlogin } from '../../ui/login/login.model';
import { SessionVars } from '../../config';
import { EvalidatorInfo } from '../../ui/validator/validator.model';
import {
  FitWizardElement,
  PropertyWrap,
} from '../../ui/message-model/wizard.model';
import { ElementChild } from '../../ui/message-model/treeview.model';
import { TaxonomytreeInterface } from '../../ui/taxonomy/taxonomy.model';
import { INTERFACE_ROUTE_MAPPING_TOKEN, InterfaceRouteMap } from '../../config';
import { DONT_DISPLAY_ERROR_HEADER } from '../http-interceptors/error-message-interceptor';
import { DONT_REDIRECT_ON_401_HEADER } from '../http-interceptors/auth-interceptor';
import {
  type SyntaxBinding,
  type ValidatorResponse,
} from '../../ui/validator/validator.model';
import {
  Navbar,
  SessionRole,
} from 'src/app/shared/interfacing/navbar.interface';

@Injectable({ providedIn: 'root' })
export class BackendExtraService {
  constructor(
    private http: HttpClient,
    private router: Router,
    @Inject(INTERFACE_ROUTE_MAPPING_TOKEN) private routeMap: InterfaceRouteMap,
  ) {}

  // Create a resource identifier and redirect to edit page
  createResource(
    type: string,
    interfaceId: string,
    queryParams?: RouterLink['queryParams'] | null,
  ) {
    const id = `${type}_${uuidv4()}`;
    this.router.navigate(['/' + this.routeMap[interfaceId], id], {
      queryParams,
    });
  }

  // Needed because BackendService types are for without `?metaData=false&navIfc=false`
  public getTreeviewTree(id: string): Observable<TreeviewTreeInterface> {
    return this.http.get<TreeviewTreeInterface>(
      `resource/Element/${id}/TreeViewTree?metaData=false&navIfc=false`,
    );
  }

  // Needed because BackendService types are for without `?metaData=false&navIfc=false`
  public getTaxonomytree(id: string): Observable<TaxonomytreeInterface> {
    return this.http.get<TaxonomytreeInterface>(
      `resource/TaxonomyVersion/${id}/TaxonomyTree`,
      { params: { metaData: false, navIfc: false } },
    );
  }

  /* These are not in BackendService yet */

  public getOauthlogin(): Observable<OAuthlogin> {
    return this.http.get<OAuthlogin>(`oauthlogin/login`);
  }

  public oauthlogout(): Observable<void> {
    return this.http.get<void>(`oauthlogin/logout`);
  }

  public getNavbar(): Observable<Navbar & { sessionVars: SessionVars }> {
    return this.http.get<Navbar & { sessionVars: SessionVars }>(`app/navbar`);
  }

  public getEvalidatorInfo(): Observable<EvalidatorInfo> {
    return this.http.get<EvalidatorInfo>(`evalidator/info`);
  }

  public getEvalidatorInfoOrNull(): Observable<EvalidatorInfo | null> {
    return this.http
      .get<EvalidatorInfo | null>(`evalidator/info`, {
        headers: {
          [DONT_REDIRECT_ON_401_HEADER]: '1',
          [DONT_DISPLAY_ERROR_HEADER]: '1',
        },
      })
      .pipe(catchError(() => of(null)));
  }

  public getEvalidatorExample(syntaxId: string, exampleId: string) {
    return this.http.get(`evalidator/syntax/${syntaxId}/example/${exampleId}`, {
      responseType: 'text',
    });
  }

  public postEvalidatorValidate(
    syntax: SyntaxBinding,
    xml: string,
  ): Observable<ValidatorResponse> {
    const skipSchematronIds: string = syntax.schematron
      .filter((s) => !s.selectedByDefault)
      .map((s) => s._id_)
      .join(',');
    return this.http.post<ValidatorResponse>(
      `evalidator/syntax/${syntax._id_}/validate?skipSchematronIds=${skipSchematronIds}`,
      xml,
    );
  }

  public fitWizardGetElement(elementId: string): Observable<FitWizardElement> {
    return this.http.get<FitWizardElement>(`fit/wizard/element/${elementId}`);
  }

  public fitWizardGetGenericProperties(messageId: string) {
    return this.http.get<FitWizardElement>(
      `fit/wizard/element/${messageId}/thing`,
    );
  }

  public fitWizardGetClassDTO(
    elementId: string,
    uri: string,
  ): Observable<FitWizardElement> {
    return this.http.get<FitWizardElement>(
      `fit/wizard/element/${elementId}/class/${btoa(uri)}`,
    );
  }

  public fitWizardAddChildProperties(
    parentElementId: string,
    properties: PropertyWrap[],
  ): Observable<ElementChild[]> {
    return this.http.post<ElementChild[]>(
      `fit/wizard/element/${parentElementId}/subelements`,
      properties,
    );
  }

  public fitWizardAddNextLevelDescendants(
    parentElementId: string,
  ): Observable<void> {
    return this.http.get<void>(
      `fit/wizard/element/${parentElementId}/subelements/descendants/add?commit=1`,
    );
  }

  public fitWizardDeleteElement(
    parentElementId: string,
    deleteElementId: string,
  ) {
    return this.http.delete(
      `resource/Element/${parentElementId}/Edit_32_element/Element/${parentElementId}/Sub_32_elements/${deleteElementId}`,
    );
  }

  public patchRoles(roles: SessionRole[]) {
    return this.http.patch(`app/roles`, roles);
  }

  public getClassesFromOntology(ontologyVersionId: string) {
    return this.http.get<{ owlClasses: { uri: string }[] }>(
      `fit/wizard/ontology/${ontologyVersionId}/classes`,
    );
  }

  public getOntologyClassDTO(ontologyVersionId: string, classUri: string) {
    return this.http.get<FitWizardElement>(
      `ontology_version/${ontologyVersionId}/class_dto/${btoa(classUri)}`,
    );
  }
}
