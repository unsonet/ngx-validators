
import type { AbstractControl, ValidatorFn} from "@angular/forms";

export class CommonValidators {
  constructor() { }

  static conditional(condFn: (control: AbstractControl) => boolean,
        validators?: ValidatorFn | ValidatorFn[]): ValidatorFn {
        return (control) => {
            if (!condFn(control)) {
                return null;
            }

            if (validators || validators?.length) {
                if (!Array.isArray(validators)) {
                    return validators(control);
                }

                return validators.map(v => v(control)).reduce((errors, result) =>
                    result === null ? errors :
                        (Object.assign(errors || {}, result))
                );
            } else {
                return { 'conditional': true };//null;
            }
        };
    }
    
    // static callbackValidator(func) {
    //     return function (formControl: FormControl) {
    //         return func(formControl)
    //     }
    // }

}