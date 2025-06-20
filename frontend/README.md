# Semantic Treehouse Frontend

## Introduction

This folder contains the frontend application of the [Semantic Treehouse platform](https://www.semantic-treehouse.nl/). The backend application is maintained in the backend folder (../backend/).

## Angular framework

The frontend application is built using the [Angular](https://angular.io/) framework.

## Part of the application is generated using Ampersand

Significant amount of code is generated using the [Ampersand compiler](https://github.com/AmpersandTarski/Ampersand) based upon the ADL model files maintained in the [model folder](../model/). The generated frontend module is contained in the `/src/app/generated` folder.

To update the generated application, when ADL model files have changed or when changes are made to [template](./src/app/generated/.templates), you can run the following command, please take care of correct line endings, so Linux is better for this command:

> `./ampersand proto --no-backend --frontend-version Angular ./model/STH.adl --crud-defaults cRud --proto-dir ./frontend/src/app/generated`

A recent version of required Ampersand compiler is kept in this repo at root level: `./ampersand` executable.

## Customized environments

There is a number of things that can be customized for separate environments, like front page and menu items. this customization happens through the files in the [src/environments folder](./src/environments/), with custom images and styling file in the subfolders.

## Deploy locally while developing

Run `npm install` and `npm run start` for a dev server on your local machine. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Internationalization approach with i18n

### Create language file for non-existing locale
1. Copy the file `messages.xlf` and rename to `messages.<local>.xlf`

2. Translate all items in the file by replacing the texts in the `<target>` element

3. Configure the locale in `angular.json`:
    * Add object in `projects.sth-frontend.i18n.locales`
    * Add new translation file to list at `projects.sth-frontend.architect.extract-i18n.options.targetFiles`

4. Test the locale
    * Add `"localize": ["locale-here"]` to any (or a new) build configuration in angular.json
    * Reference to this build configuration in any serve configuration in angular.json
    * Run `ng serve -c "config"`
    * Note that ng serve can only handle a single localization

### Update language file for existing locale

1. Extract the source language file

    > ng extract-i18n --format xlf --output-path src/locale

    This will automatically update the translation files as configured in `angular.json` at `projects.sth-frontend.architect.extract-i18n.options.targetFiles`.

    Translation items that are not used anymore are removed, and new ones are added.

2. Review changes; use git to your advantage

    * Quickly view the changes, check for weird stuff (probably it is all ok)
    * **Commit** the automatic changes done by the angular cli tool.
    * Now look for the `state` attribute of the `<target>` elements in all translation files. These are elements that need review.
    * After checking the translation for a certain element, remove the `state` attribute.
    * Commit changes.

## Css styling

### Css layout philosophy

All css written in this frontend follows a simple philosophy:

- use flexbox by default for all layout
- use `gap` instead of margins for the spacing between components
- components should only layout what's inside their box, and leave the spacing to their siblings to the container

See [this article](https://betterprogramming.pub/dont-use-margins-for-spacing-between-components-use-gaps-1d3013ac1e80) for more information about this.

You can use the `flex-col` & `flex-row` scss mixins to make writing flexbox a bit shorter:

```scss
@include flex-col($gap: 10px);
```

becomes:

```css
display: flex;
flex-direction: column;
gap: 10px;
```

### Responsiveness

You can use the `@mobile` and `@desktop` mixins to add css for small screens only.
Use this mixins at the "deepest" level only to keep all css for a specific component close together like so:

```scss
.navbar {
  .item {
    button {
      background: blue;
      // By using the mixins at the deepest level, all `button` css stays close together.
      @include desktop {
        padding: 20px;
      }
      @include mobile {
        padding: 10px;
      }
    }
  }
}
```

### Css theming

You can theme the application for specific instances by putting css variables in the the blank `src/styles/global/theme.scss` file. See `src/styles/global/theme-default.scss` for the variables that can be used, and feel free to implement more where needed.
