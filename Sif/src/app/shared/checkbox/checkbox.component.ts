import { Component, OnInit, forwardRef, input, output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-checkbox',
    templateUrl: './checkbox.component.html',
    styleUrls: ['./checkbox.component.scss'],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => CheckboxComponent),
            multi: true
        }
    ],
    imports: [FontAwesomeModule]
})
export class CheckboxComponent implements OnInit, ControlValueAccessor {

  public readonly isIndeterminate = input(false);

  public readonly isChecked = input(false);

  public readonly label = input('');

  public readonly change = output<boolean>();

  controlValueAccessorChangeFn = (_: any) => { };
  controlValueAccessorOnTouchedFn = (_: any) => { };

  

  ngOnInit() {
  }

  writeValue(value: any): void {
    if (value) {
      this.isChecked = value;
    }
  }

  registerOnChange(fn: any): void {
    this.controlValueAccessorChangeFn = fn;
  }
  registerOnTouched(fn: any): void {
    this.controlValueAccessorOnTouchedFn = fn;
  }

  public onClick(event: MouseEvent) {
    this.isChecked = !this.isChecked();
    event.stopPropagation();
    const isChecked = this.isChecked();
    this.controlValueAccessorChangeFn(isChecked);
    this.change.emit(isChecked);
  }

  public onChange(event: Event) {
    event.stopPropagation();
  }
}
