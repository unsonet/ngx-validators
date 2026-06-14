import type { FormControl} from "@angular/forms";
import { validPhone } from "@unsonet/js-utils";

export class PhoneValidators {
  constructor() { }

  static validPhoneNumber(formControl: FormControl | { value }) {
        let value = formControl.value;
        let isValidPhone = validPhone(value);
        if (isValidPhone) {
            return null
        } else {
            return { 'validPhoneNumber': true }
        }
    }
    
}