
import type { FormControl} from "@angular/forms";
import moment from "moment";
import { getFormControlName } from "../../utils";

export class DateValidators {
  constructor() { }

  static isDate(format?, validateKeyValue?) {
        validateKeyValue = validateKeyValue || false;
        format = format || false;
        return function (formControl: FormControl) {
            let isDate;
            if (validateKeyValue) {
                isDate = momentIsDate(getFormControlName(formControl), format);
            } else {
                isDate = momentIsDate(formControl.value, format)
            }

            if (isDate) {
                return null
            } else {
                return { 'isDate': true }
            }

            function momentIsDate(date, format) {
                return ((moment(date) as any)._d != 'Invalid Date') && (format ? ((moment(date) as any)._f == format) || (moment(date)).format(format) == date : true);
            }

        }
    }
    
}