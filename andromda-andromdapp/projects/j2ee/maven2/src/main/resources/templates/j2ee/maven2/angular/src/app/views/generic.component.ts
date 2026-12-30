import { Component, Input, signal } from "@angular/core";

import { FieldTree, form, PathKind, SchemaPathTree } from '@angular/forms/signals';

@Component({
  selector: "app-generic",
  template: "",
  styleUrls: [],
  standalone: true,
  imports: []
})
export abstract class GenericComponent<D> {
  formSignal = signal<D>(this.createNewFormObject());

  // Inputs are set after field initialisation, so push the bound value into the form signal
  @Input() set formData(value: D | null | undefined) {
    if (value != null) {
      this.formSignal.set(value);
    }
  }
  get formData(): D {
    return this.formSignal();
  }

  formObject: FieldTree<D> = form(this.formSignal, path => this.createValidators(path));

  constructor() {
  }

  abstract createValidators(path: SchemaPathTree<D, PathKind.Root>): void;

  abstract createNewFormObject(): D;
}
