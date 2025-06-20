/*
 * Generated code by Ampersand compiler
 * File:        edit-navigation-menu/edit-navigation-menu.component.ts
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

import { EditNavigationMenuInterface } from './edit-navigation-menu.interface';

@Component({
  selector: 'app-edit-navigation-menu',
  templateUrl: './edit-navigation-menu.component.html',
  // styleUrls: ['./edit-navigation-menu.component.scss'],
})
export class EditNavigationMenuComponent extends AmpersandInterfaceComponent<EditNavigationMenuInterface> implements OnInit {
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
      await firstValueFrom(this.service.getEditNavigationMenu()),
    );
  }
}