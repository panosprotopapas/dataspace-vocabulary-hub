import { HttpHeaders } from '@angular/common/http';
import { Location } from '@angular/common';

export class Globals {
  constructor(private loc: Location) {}
  getHostUrl() {
    return window.location.host;
  }
}

export const serviceOrigin: string = `${document.location.origin}`;
