
import type { AbstractControl, ValidationErrors, ValidatorFn} from "@angular/forms";
import { parseRegExpString } from "@unsonet/js-utils";


export class RegExpValidators {
  constructor() { }

  static testRegexp(regexp: string | RegExp): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            let parsedRegExp = parseRegExpString((regexp || '')?.toString());
            const regex = parsedRegExp?.length ? new RegExp(parsedRegExp?.[1] || '', parsedRegExp?.[2] || '') : new RegExp(regexp);
            const value = control.value;

            if (value && !regex.test(value)) {
                return { testRegexp: true };
            }

            return null;
        };
    }


}

