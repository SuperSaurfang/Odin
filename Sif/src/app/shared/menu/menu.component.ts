import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { NgClass } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-menu',
    templateUrl: './menu.component.html',
    styleUrls: ['./menu.component.scss'],
    imports: [NgClass, FontAwesomeModule]
})
export class MenuComponent {

  @Input()
  public menuTitle = 'Mein Menu';

  @Input()
  public isOpen: boolean;
  
  @Output()
  public close = new EventEmitter<boolean>();

  public onClose() {
    this.isOpen = false;
    this.close.emit(this.isOpen);
  }

}
