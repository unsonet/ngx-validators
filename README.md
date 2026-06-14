# `@unsonet/ngx-validators`

Angular validation library with a collection of reusable validators for strings, arrays, objects, dates, and common form cases.

The library provides both:

* standalone validator functions
* Angular modules for easy integration into forms

Designed for reactive forms, template-driven forms, and custom validation pipelines.

---

## Features

* String validators
* Array validators
* Object validators
* Date validators
* Common validators
* Modular architecture
* Tree-shakable exports
* Angular-friendly API
* Works with Reactive Forms and Template Forms

---

## Installation

```bash
npm install @unsonet/ngx-validators
```

---

## Package Structure

```text
@unsonet/ngx-validators
├── string validators
├── object validators
├── array validators
├── date validators
└── common validators
```

---

## Import Modules

### Import Entire Library

```ts
import { NgxValidatorsModule } from '@unsonet/ngx-validators';
```

```ts
@NgModule({
  imports: [
    NgxValidatorsModule
  ]
})
export class AppModule {}
```

---

### Import Only Required Validator Modules

```ts
import { NgxStringValidatorsModule } from '@unsonet/ngx-validators';
import { NgxArrayValidatorsModule } from '@unsonet/ngx-validators';
import { NgxDateValidatorsModule } from '@unsonet/ngx-validators';
```

```ts
@NgModule({
  imports: [
    NgxStringValidatorsModule,
    NgxArrayValidatorsModule,
    NgxDateValidatorsModule
  ]
})
export class AppModule {}
```

---

## Usage

### Reactive Forms

```ts
import { FormControl } from '@angular/forms';
import { someValidator } from '@unsonet/ngx-validators';

const control = new FormControl('', [
  someValidator()
]);
```

---

### Template Driven Forms

```html
<input
  type="text"
  ngModel
  someValidator
/>
```

---

## Available Validator Categories

### String Validators

Validators related to:

* email
* phone numbers
* regular expressions
* text validation

---

### Array Validators

Validators for:

* array length
* item validation
* empty arrays
* collection checks

---

### Object Validators

Validators for:

* object structure
* property existence
* nested validation

---

### Date Validators

Validators for:

* date ranges
* min/max dates
* date comparison
* date formatting checks

---

### Common Validators

General-purpose validators shared across multiple use cases.

---

## Direct Imports

You can import validators directly from the core package:

```ts
import {
  someValidator
} from '@unsonet/ngx-validators/core';
```

Or from specific validator groups:

```ts
import {
  someStringValidator
} from '@unsonet/ngx-validators/core/validators/string';
```

---

## Example

```ts
import { FormControl } from '@angular/forms';
import { someValidator } from '@unsonet/ngx-validators/core';

const username = new FormControl('', [
  someValidator()
]);
```

---

## Compatibility

* Angular 16+
* Angular 17+
* Angular 18+
* RxJS 7+

---

## Tree Shaking

The library is fully modular and supports tree shaking.

Import only the validators you need to keep bundle size minimal.

---

## License

MIT
