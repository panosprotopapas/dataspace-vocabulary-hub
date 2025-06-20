import { Directive, Input } from '@angular/core';

/**
 * Use this directive to add typescript types to the body of a prime-ng p-table.
 *
 * example:
 * <ng-template [appTypedTableRow]="items" pTemplate="body" let-item>
 *
 * See: https://coco-boudard.medium.com/typing-angular-primeng-templates-7c2851f76c39
 */
@Directive({
  selector: 'ng-template[appTypedTableRow]',
  standalone: true,
})
export class TypedTableRowDirective<Titem extends object> {
  @Input('appTypedTableRow') items!: Titem[];

  static ngTemplateContextGuard<TContextItem extends object>(
    dir: TypedTableRowDirective<TContextItem>,
    ctx: unknown,
  ): ctx is TableRowTemplateContext<TContextItem> {
    return true;
  }
}

interface TableRowTemplateContext<Titem extends object> {
  $implicit: Titem;

  /**
   * Extra columns taken from src/app/components/table/table.ts in primeng repo.
   */
  rowIndex: number;
  /* eslint-disable @typescript-eslint/no-explicit-any */
  columns: any;
  editing: any;
  frozen: any;
  rowgroup: any;
  rowspan: any;
}
