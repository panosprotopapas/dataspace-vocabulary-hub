/*
 * Generated code by Ampersand compiler
 * File:        list-all-interfaces/list-all-interfaces.component.ts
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

import { ListAllInterfacesInterface } from './list-all-interfaces.interface';

@Component({
  selector: 'app-list-all-interfaces',
  templateUrl: './list-all-interfaces.component.html',
  // styleUrls: ['./list-all-interfaces.component.scss'],
})
export class ListAllInterfacesComponent extends AmpersandInterfaceComponent<ListAllInterfacesInterface> implements OnInit {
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
      await firstValueFrom(this.service.getListAllInterfaces()),
    );
  }
}