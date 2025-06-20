import { Injectable, signal, Signal } from '@angular/core';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';

const userIdKey = 'st-recently-viewed-user-id';
const key = 'st-recently-viewed';

/**
 * Save a list of recently viewed specs/issues etc in localStorage to show on homepage
 */
@Injectable({
  providedIn: 'root',
})
export class RecentlyViewedService {
  private items = signal<Item[]>([]);

  constructor(private auth: AuthService) {
    this.load();

    // Clear recently viewed if logging in as different user
    this.auth.refreshDone$.subscribe(() => {
      if (this.auth.loggedIn()) {
        if (localStorage.getItem(userIdKey) !== this.auth.account().id) {
          this.clearAll();
        }

        localStorage.setItem(userIdKey, this.auth.account().id);
      }
    });
  }

  /**
   * Add item to recently viewed list.
   * Url will default to current page url if not set.
   *
   * Make sure to $localize the type you pass!
   */
  add(newItem: NewItem) {
    const url = newItem.url ?? document.location.pathname;
    newItem.url = url;

    const existing = this.items().find(
      (e) =>
        e.url == newItem.url &&
        e.label == newItem.label &&
        e.type == newItem.type,
    );

    let entry: Item;

    if (existing) {
      entry = existing;
    } else {
      entry = {
        ...newItem,
        count: 0,
        lastVisited: Date.now(),
        url: url,
      };
      this.items.update((items) => [...items, entry]);
    }

    entry.count++;
    entry.lastVisited = Date.now();

    this.items.update((items) =>
      items.sort((a, b) => b.lastVisited - a.lastVisited).slice(0, 10),
    );

    this.store();
  }

  getAll(): Item[] {
    if (!this.auth.loggedIn()) {
      return [];
    }

    return this.items();
  }

  clearAll() {
    this.items.set([]);
    this.store();
  }

  store() {
    localStorage.setItem(key, JSON.stringify(this.items()));
  }

  load() {
    this.items.set(JSON.parse(localStorage.getItem(key) ?? '[]'));
  }
}

type Type = 'Specification' | 'Issue' | 'Group' | 'Codelist' | string;

type NewItem = {
  type: Type;
  label: string;
  url?: string;
};

type Item = NewItem & {
  url: string;
  count: number;
  lastVisited: number;
};
