import { Pipe, PipeTransform } from '@angular/core';
import { sortAlphanum } from '../../util/sort';
import { KeysWithType } from '../../util/typescript-utility-types';

@Pipe({
  name: 'orderBy',
  standalone: true,
})
export class OrderByPipe implements PipeTransform {
  transform<T>(
    value: Array<T>, //PickByType<T, string | number | null>[],
    column: KeysWithType<T, string | number | null>,
    _order: 'asc' | 'desc',
  ): T[] {
    // @ts-expect-error TS2345
    return value.sort((a, b) => sortAlphanum(a[column] ?? '', b[column] ?? ''));
  }
}
