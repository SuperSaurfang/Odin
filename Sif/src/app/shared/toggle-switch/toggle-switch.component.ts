import { Component, OnInit, OnChanges, SimpleChanges, input, output } from '@angular/core';
import { faToggleOff, faToggleOn } from '@fortawesome/free-solid-svg-icons';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-toggle-switch',
    templateUrl: './toggle-switch.component.html',
    styleUrls: ['./toggle-switch.component.scss'],
    imports: [FormsModule, FontAwesomeModule, NgClass]
})
export class ToggleSwitchComponent implements OnInit, OnChanges {

  
  
  public currentIcon = faToggleOff.iconName;

  public readonly isToggleOn = input(false);

  public readonly label = input<string>('none');

  public readonly isToggleOnChange = output<boolean>();

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(this.isToggleOn()) {
      this.currentIcon = faToggleOn.iconName;
    }
  }

  public toggle(event: MouseEvent) {
    const value = event.target['checked']
    if(value) {
      this.currentIcon = faToggleOn.iconName;
    } else {
      this.currentIcon = faToggleOff.iconName;
    }

    this.isToggleOnChange.emit(event.target['checked']);
  }
}
