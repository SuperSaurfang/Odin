import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NotificationService } from '@app/modules/dashboard/services/notification/notification.service';
import { TooltipComponent } from '@app/shared/tooltip/tooltip.component';

@Component({
    selector: 'app-dashboard-notification-log',
    templateUrl: './dashboard-notification-log.component.html',
    styleUrls: ['./dashboard-notification-log.component.scss'],
    imports: [FontAwesomeModule, TooltipComponent, DatePipe]
})
export class DashboardNotificationLogComponent {
  private notificationService = inject(NotificationService);
  public readonly history = this.notificationService.getNotificationHistory();

  public onDeleteNotifications() {
    this.notificationService.clearNotifications();
  }

}
