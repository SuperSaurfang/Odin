import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { Notification } from '@app/core';
import { NotificationService } from '@app/modules/dashboard/services/notification/notification.service';
import { TooltipComponent } from '@app/shared/tooltip/tooltip.component';

@Component({
    selector: 'app-dashboard-notification-log',
    templateUrl: './dashboard-notification-log.component.html',
    styleUrls: ['./dashboard-notification-log.component.scss'],
    imports: [FontAwesomeModule, TooltipComponent, DatePipe]
})
export class DashboardNotificationLogComponent implements OnInit, OnDestroy {
  private notificationService = inject(NotificationService);


  public history: Notification[] = [];

  private subscription: Subscription;

  
  

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  ngOnInit() {
    this.history = this.notificationService.getNotificationHistory();

    this.subscription = this.notificationService.getNotification()
      .pipe(filter(notification => !this.notificationService.filterDefaultNotfication(notification)))
      .subscribe(notification => {
        this.history.push(notification);
      });
  }

  public onDeleteNotifications() {
    this.history = [];
    this.notificationService.clearNotifications();
  }

}
