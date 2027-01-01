import { Component, OnInit, input, output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-menu',
    templateUrl: './menu.component.html',
    styleUrls: ['./menu.component.scss'],
    imports: [FontAwesomeModule]
})
export class MenuComponent {

  public readonly menuTitle = input('Mein Menu');

  public readonly isOpen = input<boolean | undefined>(undefined);
  
  public readonly close = output<boolean>();

  public onClose() {
    this.close.emit(false);
  }

}
