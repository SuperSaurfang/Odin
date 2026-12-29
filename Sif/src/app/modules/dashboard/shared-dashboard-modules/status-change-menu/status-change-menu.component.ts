import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ArticleStatus } from 'src/app/core';
import { MenuComponent } from '../../../../shared/menu/menu.component';
import { MenuContentDirective } from '../../../../shared/menu/directives/menu-content.directive';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';


@Component({
    selector: 'app-status-change-menu',
    templateUrl: './status-change-menu.component.html',
    styleUrls: ['./status-change-menu.component.scss'],
    imports: [MenuComponent, MenuContentDirective, FontAwesomeModule]
})
export class StatusChangeMenuComponent implements OnInit {

  constructor() { }

  @Input()
  public isOpen = true;
  @Output()
  public isOpenChange = new EventEmitter<boolean>();

  @Output()
  public updateStatus = new EventEmitter<ArticleStatus>();

  ngOnInit() {

  }

  public onClose(event: boolean) {
    this.isOpen = event;
    this.isOpenChange.emit(this.isOpen);
  }

}
