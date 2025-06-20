/*
 * Generated code by Ampersand compiler
 * File:        list-all-message-mappings/list-all-message-mappings.component.ts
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

import { ListAllMessageMappingsInterface } from './list-all-message-mappings.interface';

@Component({
  selector: 'app-list-all-message-mappings',
  templateUrl: './list-all-message-mappings.component.html',
  // styleUrls: ['./list-all-message-mappings.component.scss'],
})
export class ListAllMessageMappingsComponent extends AmpersandInterfaceComponent<ListAllMessageMappingsInterface> implements OnInit {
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
    this.refresh();
  }
  
  async refresh() {
    this.resource = undefined as any;
    this.setResource(
      'SESSION',
      '1',
      await firstValueFrom(this.service.getListAllMessageMappings()),
    );
  }
}