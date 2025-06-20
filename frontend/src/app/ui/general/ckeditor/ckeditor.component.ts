import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { UploadAdapterPlugin } from './UploadAdapter';

/**
 * Integrate CkEditor, used for editing markdown texts like comments.
 *
 * The `ckeditor.js` file including markdown plugin was created with
 * https://github.com/Friendly-Pixel/ckeditor5-markdown
 * Check that repository to change/update the ckeditor build.
 */
@Component({
  selector: 'app-ckeditor',
  templateUrl: './ckeditor.component.html',
  styleUrls: ['./ckeditor.component.scss'],
  standalone: true,
})
export class CkeditorComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();
  @Output() ckBlur = new EventEmitter<void>();
  @ViewChild('editorElem') private editorElem: ElementRef<HTMLElement>;

  curEditorValue = '';
  ckEditor?: any;
  hasFocus = false;

  ngOnChanges(_changes: SimpleChanges): void {
    this.setMarkdownString(this.value);
  }

  ngAfterViewInit(): void {
    // Use dynamic import() to reduce main bundle size
    // @ts-expect-error TS7016
    import('./ckeditor').then(({ default: ClassicEditor }) => {
      ClassicEditor.create(this.editorElem.nativeElement, {
        extraPlugins: [MentionCustomization, UploadAdapterPlugin],

        toolbar: [
          'heading',
          '|',
          'bold',
          'italic',
          'link',
          '|',
          'bulletedList',
          'numberedList',
          '|',
          'insertTable',
          'codeBlock',
          'uploadImage',
          '|',
          'sourceEditing',
        ],

        // Tables need header to be able to be expressable as markdown
        table: {
          defaultHeadings: { rows: 1 },
        },

        // A lot of image styles aren't supported in markdown
        image: {
          toolbar: ['imageTextAlternative'],
        },

        mention: {
          dropdownLimit: 10,
          feeds: [
            {
              marker: '@',
              feed: getFeedItems,
              itemRenderer: customItemRenderer,
            },
          ],
        },
      }).then((ckEditor: any) => {
        this.ckEditor = ckEditor;

        this.ckEditor.model.document.on('change', () => {
          this.onChange();
        });
        this.ckEditor.editing.view.document.on('focus', () => {
          this.onFocus();
        });
        this.ckEditor.editing.view.document.on('blur', () => {
          this.onBlur();
        });

        this.setMarkdownString(this.value);
      });
    });
  }

  setMarkdownString(value: string | null | undefined) {
    if (
      this.ckEditor &&
      typeof value == 'string' &&
      value != this.curEditorValue
    ) {
      this.curEditorValue = value;
      this.ckEditor?.setData(this.value);
    }
  }

  onChange() {
    this.curEditorValue = this.ckEditor?.getData();
    this.valueChange.emit(this.curEditorValue);
  }

  onFocus() {
    this.hasFocus = true;
  }

  onBlur() {
    this.hasFocus = false;

    // Only fire blur event when we don't immediately gain focus again.
    // This happens when clicking one of the ckeditor buttons, like bold.
    window.setTimeout(() => {
      if (!this.hasFocus) {
        this.ckBlur.emit();
      }
    }, 200);
  }

  ngOnDestroy(): void {
    this.ckEditor?.off('change', this.onChange.bind(this));
  }
}

/**
 * Fake items
 * TODO replace with data from backend once following issue is implemented:
 * https://ci.tno.nl/gitlab/T4SMM/T4SMM/-/issues/684
 */
interface MentionItem {
  type: string;
  id: string;
  text: string;
}
const items: MentionItem[] = [
  {
    type: 'project',
    id: '@project_1',
    text: 'e-invocing models',
  },
  {
    type: 'project',
    id: '@project_2',
    text: 'NPa (Simplerinvoicing)',
  },

  {
    type: 'spec',
    id: '@spec_1',
    text: 'EN16931-1 Invoice',
  },
  {
    type: 'spec',
    id: '@NLCIUS',
    text: 'EN16931-1 Invoice',
  },

  {
    type: 'person',
    id: '@person_1',
    text: 'Bert Heuvel',
  },
  {
    type: 'person',
    id: '@person_1',
    text: 'John Doe',
  },

  {
    type: 'element',
    id: '@element_1',
    text: 'EN16931-1 Invoice / Invoice / EN16931-1 Invoice',
  },
  {
    type: 'element',
    id: '@element_2',
    text: 'EN16931-1 Invoice / Invoice / Invoiced object identifier / Scheme identifier',
  },
];

function MentionCustomization(editor: any) {
  // // The upcast converter will convert <a class="mention" href="" data-user-id="">
  // // elements to the model 'mention' attribute.
  // editor.conversion.for('upcast').elementToAttribute({
  //   view: {
  //     name: 'a',
  //     key: 'data-mention',
  //     classes: 'mention',
  //     attributes: {
  //       href: true,
  //       'data-user-id': true,
  //     },
  //   },
  //   model: {
  //     key: 'mention',
  //     value: (viewItem) => {
  //       // The mention feature expects that the mention attribute value
  //       // in the model is a plain object with a set of additional attributes.
  //       // In order to create a proper object, use the toMentionAttribute helper method:
  //       const mentionAttribute = editor.plugins
  //         .get('Mention')
  //         .toMentionAttribute(viewItem, {
  //           // Add any other properties that you need.
  //           link: viewItem.getAttribute('href'),
  //           userId: viewItem.getAttribute('data-user-id'),
  //         });

  //       return mentionAttribute;
  //     },
  //   },
  //   converterPriority: 'high',
  // });

  // Downcast the model 'mention' text attribute to a view <a> element.
  editor.conversion.for('downcast').attributeToElement({
    model: 'mention',
    view: (modelAttributeValue: MentionItem, { writer }: any) => {
      // Do not convert empty attributes (lack of value means no mention).
      if (!modelAttributeValue) {
        return;
      }

      return writer.createAttributeElement(
        'a',
        {
          // class: 'mention',
          // 'data-mention': modelAttributeValue.id,
          // 'data-user-id': modelAttributeValue.userId,
          href: `/${modelAttributeValue.type}/${modelAttributeValue.id}`,
        },
        {
          // Make mention attribute to be wrapped by other attribute elements.
          priority: 20,
          // Prevent merging mentions together.
          id: modelAttributeValue.id,
        },
      );
    },
    converterPriority: 'high',
  });
}

function getFeedItems(queryText: string) {
  // As an example of an asynchronous action, return a promise
  // that resolves after a 100ms timeout.
  // This can be a server request or any sort of delayed action.
  return new Promise((resolve) => {
    setTimeout(() => {
      const itemsToDisplay = items
        // Filter out the full list of all items to only those matching the query text.
        .filter(isItemMatching)
        // Return 10 items max - needed for generic queries when the list may contain hundreds of elements.
        .slice(0, 10);

      resolve(itemsToDisplay);
    }, 100);
  });

  function isItemMatching(item: MentionItem) {
    const searchString = queryText.toLowerCase();

    return (
      item.text.toLowerCase().includes(searchString) ||
      item.type.toLowerCase().includes(searchString)
    );
  }
}

function customItemRenderer(item: MentionItem) {
  const itemElement = document.createElement('div');

  const typeElem = document.createElement('span');
  typeElem.textContent = item.type;
  typeElem.style.opacity = '0.5';
  typeElem.style.paddingRight = '5px';
  typeElem.style.display = 'inline-block';
  typeElem.style.minWidth = '60px';
  itemElement.appendChild(typeElem);

  const labelElem = document.createElement('span');
  labelElem.textContent = item.text;
  itemElement.appendChild(labelElem);

  return itemElement;
}
