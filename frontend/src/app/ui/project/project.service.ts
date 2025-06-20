import { Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { BackendService } from '../../generated/backend.service';

// Adapted from generated type definition, because we call the API with 'metaData=false' and 'navIfc=false'
// Therefore certain properties are not there, like _id_, _view_ and _ifcs_
export type CustomProjectInterface = {
  labels: Array<{
    id: string;
    label: string;
    description: string;
    color: string;
  }>;
};

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  constructor(private backend: BackendService) {}

  private projectObservableMap: {
    [key: string]: Observable<CustomProjectInterface>;
  } = {};

  getProjectMetadata(projectId: string) {
    if (projectId in this.projectObservableMap) {
      return this.projectObservableMap[projectId];
    }

    const observable = (
      this.backend.getProject(projectId, {
        params: { metaData: false, navIfc: false },
      }) as unknown as Observable<CustomProjectInterface>
    ).pipe(shareReplay());
    this.projectObservableMap[projectId] = observable;
    return observable;
  }
}
