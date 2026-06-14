import type { FormControl } from "@angular/forms";
import { validEmail } from "@unsonet/js-utils";

export class EmailValidators {
  constructor() { }

  static validEmail(formControl: FormControl | { value }) {
        if (validEmail(formControl.value)) {
            return null
        } else {
            return { 'validEmail': true }
        }
    }
    
}