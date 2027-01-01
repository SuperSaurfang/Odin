import { Component, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

export type HintType = 'ok' | 'warn' | 'danger' | 'info';

@Component({
    selector: 'app-hintbox',
    templateUrl: './hintbox.component.html',
    styleUrls: ['./hintbox.component.scss'],
    imports: [FontAwesomeModule]
})
export class HintboxComponent {

  public readonly hintType = input<HintType>('info');

  

}
