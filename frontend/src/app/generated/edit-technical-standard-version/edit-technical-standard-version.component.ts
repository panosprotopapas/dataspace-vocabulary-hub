/*
 * Generated code by Ampersand compiler
 * File:        edit-technical-standard-version/edit-technical-standard-version.component.ts
 * Template:    component.ts.txt
 * Context:     SemanticTreehouse
 */

// Imports
import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';
import { firstValueFrom, from, map, Observable, switchMap, tap } from 'rxjs';
import { AmpersandInterfaceComponent } from 'src/app/shared/interfacing/ampersand-interface.class';
import { BackendService } from '../backend.service';
import { MessageService } from 'primeng/api';

import { EditTechnicalStandardVersionInterface } from './edit-technical-standard-version.interface';

@Component({
  selector: 'app-edit-technical-standard-version',
  templateUrl: './edit-technical-standard-version.component.html',
  // styleUrls: ['./edit-technical-standard-version.component.scss'],
})
export class EditTechnicalStandardVersionComponent extends AmpersandInterfaceComponent<EditTechnicalStandardVersionInterface> implements OnInit {
  constructor(
    private route: ActivatedRoute,
    protected service: BackendService,
    private router: Router,
    http: HttpClient,
    messageService: MessageService,
  ) {
    super(http, messageService);
  }

  async ngOnInit() {
    if (!this.resourceId) {
      this.route.paramMap.subscribe(async (params: ParamMap) => {
        let resourceId = params.get('id')!;
        if (resourceId === null) {
          this.router.navigate(['/404'], { skipLocationChange: true });
        }
        this.resourceId = resourceId;
        this.refresh();
      });
    }
  }

  async ngOnChanges(changes: SimpleChanges) {
    if (changes['resourceId']) {
      this.refresh();
    }
  }
  
  async refresh() {
    if (this.resourceId) {
      this.resource = undefined as any;
      this.setResource(
        'TechStandardVersion',
        this.resourceId,
        await firstValueFrom(this.service.getEditTechnicalStandardVersion(this.resourceId)),
      );
    }
  }
}