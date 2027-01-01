import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AnimationProp, FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faCheck, faExclamationCircle, faExclamationTriangle, faCircleInfo, faSpinner, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { Subscription } from 'rxjs';
import { Status } from '@app/core';
import { NotificationService } from '@app/modules/dashboard/services/notification/notification.service';
import { TooltipComponent } from '@app/shared/tooltip/tooltip.component';
import { DashboardNotificationLogComponent } from './dashboard-notification-log/dashboard-notification-log.component';

@Component({
    selector: 'app-dashboard-notification',
    templateUrl: './dashboard-notification.component.html',
    styleUrls: ['./dashboard-notification.component.scss'],
    imports: [FontAwesomeModule, TooltipComponent, DashboardNotificationLogComponent, DatePipe]
})
export class DashboardNotificationComponent implements OnInit, OnDestroy {
  private notificationService = inject(NotificationService);


  public spinnerIcon = faCheck.iconName;
  public isSpinning: AnimationProp | undefined = 'spin';
  public processingMessage = 'Keine Daten zu verarbeiten';

  public statusIcon = faCircleCheck.iconName;
  public notificationMessage = 'Keine Statusmeldung vorhanden';
  public date = new Date();
  public statusClass = 'info';

  public isNotificationLogOpen = false;

  private subscriptions: Subscription[] = [];

  
  

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscription => {
      subscription.unsubscribe();
    });
  }

  ngOnInit() {
    this.subscriptions.push(this.notificationService.getNotification().subscribe(notification => {
      this.mapStatus(notification.status);
      this.notificationMessage = notification.message;
      this.date = notification.date;
    }));
    this.subscriptions.push(this.notificationService.getProcessState().subscribe(dataProcessState => {
      this.isSpinning = dataProcessState.isProcessing ? 'spin' : undefined;
      this.spinnerIcon = dataProcessState.isProcessing ? faSpinner.iconName : faCheck.iconName;
      this.processingMessage = dataProcessState.message;
    }));
  }

  public onNotificationLogOpen(): void {
    this.isNotificationLogOpen = !this.isNotificationLogOpen;
  }

  private mapStatus(status: Status) {
    switch (status) {
      case Status.Error:
        this.statusIcon = faExclamationTriangle.iconName;
        this.statusClass = 'danger';
        break;
      case Status.Info:
        this.statusIcon = faCircleInfo.iconName;
        this.statusClass = 'info';
        break;
      case Status.Ok:
        this.statusIcon = faCircleCheck.iconName;
        this.statusClass = 'ok';
        break;
      case Status.Warning:
        this.statusIcon = faExclamationCircle.iconName;
        this.statusClass = 'warn';
        break;
    }
  }

}
