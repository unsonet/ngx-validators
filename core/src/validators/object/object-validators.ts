
import type { FormControl} from "@angular/forms";
import { getFormControlName } from "../../utils";

export class ObjectValidators {
  constructor() { }

  static hasKeyValue(formControl: FormControl) {
        if (getFormControlName(formControl)) {
            return null
        } else {
            return { 'hasKeyValue': true }
        }
    }
    
}