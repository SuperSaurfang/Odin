import { Component, computed, input, output } from '@angular/core';
import { faToggleOff, faToggleOn } from '@fortawesome/free-solid-svg-icons';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

@Component({
    selector: 'app-toggle-switch',
    templateUrl: './toggle-switch.component.html',
    styleUrls: ['./toggle-switch.component.scss'],
    imports: [FormsModule, FontAwesomeModule]
})
export class ToggleSwitchComponent {
  public readonly isToggleOn = input(false);

  public readonly label = input<string>('none');

  public readonly isToggleOnChange = output<boolean>();

  public readonly currentIcon = computed<IconDefinition>(() =>
    this.isToggleOn() ? faToggleOn : faToggleOff
  );

  public toggle(event: Event): void {
    if (!(event.currentTarget instanceof HTMLInputElement)) {
      return;
    }

    const value = event.currentTarget.checked;
    this.isToggleOnChange.emit(value);
  }
}
