import type { AbstractControl, FormGroup } from "@angular/forms";

export function isFormArrayLike(control){
    return control && Array.isArray((control as any)?.controls);
}
        
export function getFormControlName(control: AbstractControl): string | null {
  let group = control?.parent as FormGroup;

  if (!group) {
    return null;
  }

  let name: string;

  Object.keys(group.controls).forEach(key => {
    let childControl = group.get(key);

    if (childControl !== control) {
      return;
    }

    name = key;
  });

  return name;
}
