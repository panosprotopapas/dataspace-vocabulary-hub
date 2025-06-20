/*
 * Generated code by Ampersand compiler
 * File:        list-all-specifications/list-all-specifications.component.ts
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

import { ListAllSpecificationsInterface } from './list-all-specifications.interface';

@Component({
  selector: 'app-list-all-specifications',
  templateUrl: './list-all-specifications.component.html',
  // styleUrls: ['./list-all-specifications.component.scss'],
})
export class ListAllSpecificationsComponent extends AmpersandInterfaceComponent<ListAllSpecificationsInterface> implements OnInit {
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
      await firstValueFrom(this.service.getListAllSpecifications()),
    );
  }
}