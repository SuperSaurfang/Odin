import { Component, OnInit, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-menu',
    templateUrl: './menu.component.html',
    styleUrls: ['./menu.component.scss'],
    imports: [NgClass, FontAwesomeModule]
})
export class MenuComponent {

  public readonly menuTitle = input('Mein Menu');

  public readonly isOpen = input<boolean>(undefined);
  
  public readonly close = output<boolean>();

  public onClose() {
    this.isOpen = false;
    this.close.emit(this.isOpen());
  }

}
