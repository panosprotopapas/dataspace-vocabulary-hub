import { Component } from '@angular/core';
import { environment } from 'src/environments/environment';
import { DropdownComponent } from '../../general/dropdown/dropdown.component';

@Component({
  selector: 'app-locale-switcher',
  standalone: true,
  imports: [DropdownComponent],
  templateUrl: './locale-switcher.component.html',
  styleUrl: './locale-switcher.component.scss',
})
export class LocaleSwitcherComponent {
  availableLocales = environment.availableLocales;

  /* Locale switcher */
  getCurrentLocale() {
    for (const locale of this.availableLocales) {
      if (
        !this.isRootLocale(locale.baseHref) &&
        document.location.pathname.startsWith(locale.baseHref)
      ) {
        return locale;
      }
    }

    // We must be at root locale if no other matches
    return this.availableLocales.find((l) => this.isRootLocale(l.baseHref));
  }

  isRootLocale(baseHref: string): boolean {
    return baseHref == '/';
  }

  switchLocale(baseHref: string) {
    const cur = this.getCurrentLocale();
    if (!cur) return;
    if (baseHref === cur.baseHref) return;

    let path = document.location.href.substring(
      document.location.origin.length,
    );

    if (path.startsWith(cur.baseHref)) {
      path = path.substring(cur.baseHref.length);
    }
    path = baseHref + path;

    document.location = path;
  }
}
