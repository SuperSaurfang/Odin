import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

export type HintType = 'ok' | 'warn' | 'danger' | 'info';

@Component({
    selector: 'app-hintbox',
    templateUrl: './hintbox.component.html',
    styleUrls: ['./hintbox.component.scss'],
    imports: [NgClass, FontAwesomeModule]
})
export class HintboxComponent {

  @Input()
  public hintType: HintType = 'info';

  constructor() { }

}
