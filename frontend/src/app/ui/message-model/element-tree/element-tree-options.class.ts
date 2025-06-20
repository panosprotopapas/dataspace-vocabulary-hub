import { inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toggle } from 'src/app/util/array';

export class ElementTreeOptions {
  public searchQuery: string = '';
  public showName: boolean = false;
  public onlyMandatory: boolean = false;
  public onlyGDRP: boolean = false;
  public highlightMapped: boolean = false;
  public onlyOpenIssues: boolean = false; // or review comments
  public selectedElementIds: string[] = [];
  private _showUsedProperties: boolean = false;
  public showTargetClass: boolean = false;
  public onlyWithLabels: string[] = [];
  public isEditor = signal(false);

  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  constructor() {
    this.activatedRoute.queryParams.subscribe((params) => {
      this._showUsedProperties =
        params['showUsedProps'] === 'true' ? true : false;
    });
  }

  get showUsedProperties(): boolean {
    return this._showUsedProperties;
  }

  set showUsedProperties(value: boolean) {
    this._showUsedProperties = value;

    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: { showUsedProps: value },
      queryParamsHandling: 'merge',
      replaceUrl: true, // prevents push to browser history
    });
  }

  toggleOnlyWithLabel(labelId: string) {
    toggle(this.onlyWithLabels, labelId);
  }
}
