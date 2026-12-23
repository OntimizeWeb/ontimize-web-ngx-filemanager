## 18.0.0 (2026-12-23)
> [!NOTE]
> First stable release for **Angular 18**. This entry summarizes the changes since version `15.1.1`; the detail of each pre-release is kept below, from `18.0.0-next.0` to `18.0.0-next.1`.

> [!IMPORTANT]
> This version requires `ontimize-web-ngx` `18.0.0` or higher and contains breaking changes. Read the migration guide of the framework before updating from version 15:
> 👉 [MIGRATION_GUIDE.md](https://github.com/OntimizeWeb/ontimize-web-ngx/blob/18.x.x/MIGRATION_GUIDE.md)

### Features
* **Angular 18**: Migration to Angular 18.2, Angular Material 18.2 and TypeScript 5.5 ([#168](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/pull/168))
* **standalone**: All the components and the `OFileManagerTranslatePipe` pipe are now standalone. `OFileManagerModule` is still the entry point of the library: it registers the file manager services (`OFILEMANAGER_PROVIDERS`).
* **dates**: The creation date column of `o-filemanager-table` is formatted with the date engine of the application (`O_DATE_ADAPTER`): Luxon by default, or moment.js with `provideODateAdapter('moment')`.
* **theming**: The `o-filemanager-table-theme` mixin uses the CSS custom properties of the theme (`--mat-sys-primary`, `--o-bg-background`) instead of the Angular Material palette functions, so it follows the light and dark themes of the application. The `$theme` parameter is kept, so `@include o-filemanager-table-theme($theme);` still works.
* **layout**: The templates no longer use `@angular/flex-layout`. They use the `o-flex-*` CSS classes of `ontimize-web-ngx`.
* **table**:
  * The loading skeleton of the table is now the `o-table-skeleton` of `ontimize-web-ngx`.
  * The column headers show which columns have an active filter and support the header tooltip (`show-header-tooltip`).
* **accessibility**: The breadcrumb and the detail cell can be used with the keyboard.

### Bug Fixes
* Fixes for applications already using `18.0.0-next.0`:
  * **o-filemanager-table**: The creation date column is shown correctly with Luxon.
  * **theming**: The colours that used the removed `--o-primary-500` token now use `--mat-sys-primary`.
  * **layout**: Several components used CSS classes that the framework does not have (`o-flex-align-*`, `o-flex-1`) and were not laid out correctly.

### Breaking Changes
* **dependencies**: Angular 18.2, Node.js 20 or higher and `ontimize-web-ngx` 18.0.0 or higher are required.

---

## 18.0.0-next.1 (2026-12-22)
> [!NOTE]
> This version requires `ontimize-web-ngx` version `18.0.0-next.21` or higher.

### Bug fixes
* Fixed the format of the creation date column, which was not shown correctly with Luxon, the default date engine since `ontimize-web-ngx@18.0.0-next.10`. The format now follows the configured date adapter. ([5c6df8c](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/5c6df8c))
* Fixed the filter icon of the column headers, which did not show which columns had an active filter, and added the header tooltip (`show-header-tooltip`). ([c02eb6c](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/c02eb6c))
* Fixed the colours that used the removed `--o-primary-500` token. They now use `--mat-sys-primary`. ([8a60205](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/8a60205))
* Fixed the layout of several components that used CSS classes the framework does not have (`o-flex-align-*`, `o-flex-1`). ([dfc505c](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/dfc505c))
* The breadcrumb and the detail cell can be used with the keyboard. ([872159e](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/872159e)) ([af4869c](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/af4869c))

### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@18.0.0-next.21

## 18.0.0-next.0 (2026-05-05)
> [!NOTE]
> This version requires `ontimize-web-ngx` version `18.0.0-next.0` or higher.

### Features
* Migration to Angular 18.
* Migration to Angular Material 18 (MDC / Material 3 theming).
* All components converted to standalone (`standalone: true`) with explicit `imports[]`. ([7d2a6a9](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/7d2a6a9))
* Replaced `OTableSkeletonExtendedComponent` with the built-in `OTableSkeletonComponent` from `ontimize-web-ngx`. ([d5f3a60](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/d5f3a60))
* Added `compilationMode: partial` to `tsconfig.lib.json` for ng-packagr partial compilation compatibility. ([c03bf9a](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/c03bf9a))
* Migrated all component templates from `*ngIf`/`*ngFor`/`*ngSwitch` to Angular 17+ control flow syntax (`@if`/`@for`/`@switch`). ([1645e2c](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/1645e2c))

### Bug fixes
* Fixed `NullInjectorError` for `OFileManagerTranslatePipe` in `OFileManagerTableComponent` by adding it to `providers[]`. ([a792a39](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/a792a39))
* Fixed `NullInjectorError` for `OFileManagerTranslatePipe` in `FolderNameDialogComponent` by adding it to `providers[]`; migrated template to `@if` control flow. ([45a72d0](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/45a72d0))
* Fixed icon width in upload/download progress windows. ([0e5af50](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/0e5af50))
* Added vertical padding to progress list items in upload/download progress components. ([06b776c](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/06b776c))

### BREAKING CHANGES
* `@angular/flex-layout` removed. Layout attributes (`fxLayout`, `fxFlex`, etc.) replaced with Ontimize CSS utility classes (`o-flex-row`, `o-flex-column`, `o-flex-fill`, etc.).
* Requires `ontimize-web-ngx@18.0.0-next.0` or higher.

### DEPENDENCY UPDATES
* **Updated**: `@angular/core`, `@angular/material`, `@angular/cdk` to `^18.2.0`
* **Updated**: `ontimize-web-ngx@18.0.0-next.0`
* **Removed**: `@angular/flex-layout`

## 15.1.1 (2025-11-27)
> [!NOTE]
> This version requires `ontimize-web-ngx` version `15.7.1` or higher.

### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@15.7.1

## 15.1.0 (2025-08-06)
> [!NOTE]
> This version requires `ontimize-web-ngx` version `15.6.0` or higher.

### Feature
* Full adaptation to [JSON:API](https://jsonapi.org/) specification for improved interoperability. ([859be00](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/859be00)) Closes [#1525](https://github.com/OntimizeWeb/ontimize-web-ngx/issues/#1525)

### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@15.6.0

## 15.1.0.
### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@15.6.0

## 15.1.0-next.1 (2025-07-30)
### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@15.6.0-next.9

## 15.1.0-next.0 (2025-03-25)
### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@15.6.0-next.3

## 15.0.0 (2024-02-21)
### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@15.0.0

## 8.6.2 (2024-02-07)
### Bug fixes
*  Fixed `o-filemanager-table` not working when the `service-type` was configured ([0403ebc](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/0403ebc)) Closes [#119](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/issues/119)

## 15.0.0-beta.0 (2023-10-06)
### Features
* Migration to Angular 15.
* Migration to Angular Material 15.

## 8.6.1 (2023-07-03)
### Bug fixes
*  Fixed the function `workspace-S3`  was not taken the form data as a parameter

## 8.6.0 (2023-06-23)
### Features
* The implementation has been updated so that the filemanager can get the data through the new DMS service running against the *Amazon AWS S3* service. ([71b17a7](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/71b17a7))

### BREAKING CHANGES
* Service `FileManagerService` has been renamed to `FileManagerOntimizeService` in order to differenciate from new `FileManagerS3Service`.

## 8.5.6 (2023-01-26)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.10.0*'

## 8.5.5 (2022-10-25)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.8.0*'

## 8.5.4 (2021-11-23)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.5.4*'

## 8.5.2 (2021-10-15)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.5.2*'

## 8.5.1 (2021-09-30)
### Bug Fixes
* **o-filemanager-table**: reload current folder when the table is reloaded ([79e95aa](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/79e95aa)) Closes [#36](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/issues/36)

## 8.5.0 (2021-09-09)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.5.0*'

## 8.4.0 (2021-07-26)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.4.0*'

## 8.3.0 (2021-06-17)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.3.0*'

## 8.2.1 (2021-05-05)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.2.4*'

## 8.2.0 (2021-05-05)
### DEPENDENCY UPDATES
* **ontimize-web-ngx**: fixing compatibility with '*ontimize-web-ngx@8.2.0*'

## 8.1.0 (2020-11-23)
### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@8.1.0
### Bug Fixes
* **o-filemanager-table**
  * Modify folder and file names ([d5ac2d7](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/d5ac2d7)).
  * Sort table columns ([3504ac9](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/3504ac9)).

## 8.0.0 (2020-08-21)
### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@8.0.0

## 8.0.0-rc.0 (2020-05-29)
### Features
* **angular8:** adapt code to Angular 8.

### DEPENDENCY UPDATES
* **Updated**: ontimize-web-ngx@8.0.0-rc.0

## 4.0.1 (2019-10-07)
### Bug Fixes
* **ontimize-web-ngx**: fixing compatibility bugs for updating to '*ontimize-web-ngx@latest*'

### DEV DEPENDENCY UPDATES ###
* **Updated**:  ontimize-web-ngx@latest and ontimize-web-ngx-library-tools@latest

## 4.0.0 (2019-06-21)
* **Updated**:  ontimize-web-ngx@latest

## 4.0.0-rc.2
### PEER-DEPENDENCY UPDATES ###
* **Updated**:  ontimize-web-ngx@latest

### Features
* **o-filemanager-table**: new `enabled` attribute ([b87468b](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/b87468b)).

## 4.0.0-rc.1 (2019-01-18)
### Bug Fixes
* **ontimize-web-ngx**: fixing compatibility bugs for updating to '*ontimize-web-ngx@4.0.0-rc.1*'

## 4.0.0-rc.0 (2018-11-19)
### Bug Fixes
* **ontimize-web-ngx**: fixing compatibility bugs for updating to '*ontimize-web-ngx@4.0.0-rc.0*'

## 3.2.0 (2019-01-16)
### BREAKING CHANGES
* **ontimize-web-ngx**: fixing compatibility bugs for updating to '*ontimize-web-ngx@3.2.0*'

## 3.1.1 (2018-10-05)
### Bug Fixes
* **ontimize-web-ngx**: fixing compatibility bugs for updating to '*ontimize-web-ngx@3.1.1*'

## 3.1.0 (2018-10-05)
### PEER-DEPENDENCY UPDATES ###
* **Updated**:  ontimize-web-ngx@3.1.1

### Bug Fixes
* **ontimize-web-ngx**: fixing bugs for updating to '*ontimize-web-ngx@3.1.1*'

## 3.1.0 (2018-09-17)
### PEER-DEPENDENCY UPDATES ###
* **Updated**:  ontimize-web-ngx@3.1.0

### Bug Fixes
* **ontimize-web-ngx**: fixing bugs for updating to '*ontimize-web-ngx@3.1.0*'

## 3.0.0 (2018-09-13)
### PEER-DEPENDENCY UPDATES ###
* **Updated**:  ontimize-web-ngx@3.0.1

### Bug Fixes
* **ontimize-web-ngx**: fixing bugs for updating to '*ontimize-web-ngx@3.0.1*'

## 3.0.0-rc.1 (2018-07-02)
### Bug Fixes
* **ontimize-web-ngx**: fixing bugs for updating to '*ontimize-web-ngx@3.0.0-rc.1*'

## 3.0.0-rc.0 (2018-04-30)

### PEER-DEPENDENCY UPDATES ###
* **Updated**:  ontimize-web-ngx@3.0.0-rc.0
* **Updated**:  core-js@2.5.3
* **Updated**:  rxjs@5.5.6
* **Updated**:  zone.js@0.8.20
* **Removed**:  lodash@4.17.4


### Features
* **OFileManagerModule**: updating library for usign '*ontimize-web-ngx@3.0.0-rc.0*', including update to Angular 5 and Angular Material 5 ([6101eb2](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/6101eb2)) ([cc0d5ca](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/cc0d5ca)) ([c1183f8](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/c1183f8)) ([695e9bf](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/695e9bf)) ([8a9ad78](https://github.com/OntimizeWeb/ontimize-web-ngx-filemanager/commit/8a9ad78))

## 1.0.0

### Features

* **build:** initial version
