
import type { AbstractControl, FormArray, ValidatorFn} from "@angular/forms";
import { isFormArrayLike } from "../../utils";


export class ArrayValidators {
  constructor() { }

  static minElements(min: number): ValidatorFn {
        return (control: AbstractControl) => {

            const isFormArray = isFormArrayLike(control);//control instanceof FormArray
    
            if (isFormArray) {
                const isValid = (control as FormArray).controls.length >= min;
                return isValid ? null : { minElements: { required: min, actual: (control as FormArray).controls.length } };
            }
            return null;
        };
    }
    
}