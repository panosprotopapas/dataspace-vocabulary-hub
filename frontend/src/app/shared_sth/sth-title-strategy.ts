import { Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

import { environment } from 'src/environments/environment';

@Injectable()
export class SthTitleStrategy extends TitleStrategy {
  constructor(private readonly title: Title) {
    super();
  }

  override updateTitle(routerState: RouterStateSnapshot) {
    this.title.setTitle(
      [
        this.buildTitle(routerState),
        environment.environmentName,
        'Semantic Treehouse',
      ]
        .filter(Boolean)
        .join(' · '),
    );
  }
}
