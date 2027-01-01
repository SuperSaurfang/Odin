import { Injectable, signal } from '@angular/core';
import { timer } from 'rxjs';
import { DataProcessState, Notification, Status } from '@app/core';

const LOCALSTORAGE_KEY = 'notifications';

const DEFAULT_NOTIFICATION = {
  date: new Date(Date.now()),
  status: Status.Info,
  message: 'Status in Ordung.'
};
@Injectable()
export class NotificationService {
  private readonly notification = signal<Notification>(DEFAULT_NOTIFICATION);
  private readonly processState = signal<DataProcessState>({
    isProcessing: false,
    message: 'Keine Daten zu verarbeiten'
  });
  private readonly notificationHistory = signal<Notification[]>(this.getNotifications());

  constructor() {

  }

  public getNotification() {
    return this.notification.asReadonly();
  }

  public getProcessState() {
    return this.processState.asReadonly();
  }

  public getNotificationHistory() {
    return this.notificationHistory.asReadonly();
  }

  public pushNotification(notification: Notification): void {
    this.notification.set(notification);
    this.notificationHistory.update(history => [...history, notification]);

    this.updateNotifications(notification);
    this.resetNotfication();
  }

  public startProcess(message: string) {
    this.processState.set({
      isProcessing: true,
      message: message
    });
  }

  public stopProcess(message: string) {
    this.processState.set({
      isProcessing: false,
      message: message
    });
  }

  public clearNotifications() {
    localStorage.removeItem(LOCALSTORAGE_KEY);
    this.notificationHistory.set([]);
  }

  public filterDefaultNotfication(notification: Notification) {
    return DEFAULT_NOTIFICATION === notification;
  }

  private updateNotifications(notification: Notification) {
    const notifications = this.getNotifications();
    notifications.push(notification);

    localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(notifications));
  }

  private  getNotifications() {
    const data = localStorage.getItem(LOCALSTORAGE_KEY);
    let notifications: Notification[] = [];
    if (data !== null) {
      notifications = JSON.parse(data);
      notifications.forEach(notification => {
        notification.date = new Date(notification.date);
      });
    }
    return notifications;
  }

  private resetNotfication() {
    const resetTimer = timer(2500);
    resetTimer.subscribe(_ => {
      DEFAULT_NOTIFICATION.date = new Date(Date.now());
      this.notification.set(DEFAULT_NOTIFICATION);
    });
  }
}
