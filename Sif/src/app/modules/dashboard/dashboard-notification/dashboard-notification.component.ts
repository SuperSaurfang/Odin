import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AnimationProp, FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faCheck, faExclamationCircle, faExclamationTriangle, faCircleInfo, faSpinner, faCircleCheck } from '@fortawesome/free-solid-svg-icons';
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
export class DashboardNotificationComponent {
  private notificationService = inject(NotificationService);
  private readonly notification = this.notificationService.getNotification();
  private readonly processState = this.notificationService.getProcessState();

  public readonly spinnerIcon = computed(() => this.processState().isProcessing ? faSpinner.iconName : faCheck.iconName);
  public readonly isSpinning = computed<AnimationProp | undefined>(() => this.processState().isProcessing ? 'spin' : undefined);
  public readonly processingMessage = computed(() => this.processState().message);
  public readonly notificationMessage = computed(() => this.notification().message);
  public readonly date = computed(() => this.notification().date);
  public readonly statusIcon = computed(() => this.mapStatus(this.notification().status).icon);
  public readonly statusClass = computed(() => this.mapStatus(this.notification().status).className);
  public readonly isNotificationLogOpen = signal(false);

  public onNotificationLogOpen(): void {
    this.isNotificationLogOpen.update(value => !value);
  }

  private mapStatus(status: Status) {
    switch (status) {
      case Status.Error:
        return { icon: faExclamationTriangle.iconName, className: 'danger' };
      case Status.Info:
        return { icon: faCircleInfo.iconName, className: 'info' };
      case Status.Ok:
        return { icon: faCircleCheck.iconName, className: 'ok' };
      case Status.Warning:
        return { icon: faExclamationCircle.iconName, className: 'warn' };
    }
  }

}
