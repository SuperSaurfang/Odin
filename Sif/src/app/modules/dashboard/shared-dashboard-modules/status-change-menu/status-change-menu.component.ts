import { Component, input, output } from '@angular/core';
import { ArticleStatus } from '@app/core';
import { MenuComponent } from '@app/shared/menu/menu.component';
import { MenuContentDirective } from '@app/shared/menu/directives/menu-content.directive';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';


@Component({
    selector: 'app-status-change-menu',
    templateUrl: './status-change-menu.component.html',
    styleUrls: ['./status-change-menu.component.scss'],
    imports: [MenuComponent, MenuContentDirective, FontAwesomeModule]
})
export class StatusChangeMenuComponent {
  public readonly isOpen = input(true);
  public readonly isOpenChange = output<boolean>();
  public readonly updateStatus = output<ArticleStatus>();

  public onClose(event: boolean) {
    this.isOpenChange.emit(event);
  }

}
