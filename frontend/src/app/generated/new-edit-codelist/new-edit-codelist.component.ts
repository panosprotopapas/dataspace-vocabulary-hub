/*
 * Generated code by Ampersand compiler
 * File:        new-edit-codelist/new-edit-codelist.component.ts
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

import { NewEditCodelistInterface } from './new-edit-codelist.interface';

@Component({
  selector: 'app-new-edit-codelist',
  templateUrl: './new-edit-codelist.component.html',
  // styleUrls: ['./new-edit-codelist.component.scss'],
})
export class NewEditCodelistComponent extends AmpersandInterfaceComponent<NewEditCodelistInterface> implements OnInit {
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
        'Codelist',
        this.resourceId,
        await firstValueFrom(this.service.getNewEditCodelist(this.resourceId)),
      );
    }
  }
}