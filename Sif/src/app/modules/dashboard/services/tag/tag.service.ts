import { Injectable, inject, signal } from '@angular/core';
import { ChangeResponse, Notification, Status, StatusResponseType, Tag } from '@app/core';
import { NotificationService } from '@app/modules/dashboard/services/notification/notification.service';
import { RestTagService } from '@app/modules/dashboard/services/rest-tag/rest-tag.service';

@Injectable()
export class TagService {
  private restService = inject(RestTagService);
  private notificationService = inject(NotificationService);


  private readonly tagList = signal<Tag[]>([]);
  private readonly created = signal<boolean | null>(null);

  
  

  public getTagList() {
    this.restService.getTagList().subscribe(tagList => {
      this.tagList.set(tagList);
      this.notificationService.pushNotification({
        date: new Date(Date.now()),
        message: 'Tags wurden geladen.',
        status: Status.Ok
      });
    });
    return this.tagList.asReadonly();
  }

  public restoreTag(index: number, tag: Tag): void {
    this.tagList.update(tagList => tagList.map((item, itemIndex) =>
      itemIndex === index ? structuredClone(tag) : item
    ));
  }

  public updateTag(tag: Tag) {
    this.restService.updateTag(tag).subscribe(response => {
      const notification = this.notification;
      if (response.responseType !== StatusResponseType.Update) {
        this.handleInvlidResponse(response.responseType, StatusResponseType.Update);
        return;
      }

      switch (response.change) {
        case ChangeResponse.Change:
          this.tagList.update(list => this.update(list, tag));
          notification.message = 'Der Tag wurde aktualisiert.';
          notification.status = Status.Ok;
          break;
        case ChangeResponse.NoChange:
          notification.message = 'Der Tag konnte nicht aktualisiert werden.';
          notification.status = Status.Info;
          break;
        case ChangeResponse.Error:
          notification.message = 'Fehler beim aktualisieren des Tags.';
          notification.status = Status.Error;
          break;
      }
      this.notificationService.pushNotification(notification);
    });
  }

  public deleteTag(id: number) {
    this.restService.deleteTag(id).subscribe(response => {
      const notification = this.notification;
      if (response.responseType !== StatusResponseType.Update) {
        this.handleInvlidResponse(response.responseType, StatusResponseType.Update);
        return;
      }

      switch (response.change) {
        case ChangeResponse.Change:
          this.tagList.set(response.model);
          notification.message = 'Der Tag wurde erfolgreich gelöscht.';
          notification.status = Status.Ok;
          break;
        case ChangeResponse.NoChange:
          notification.message = 'Der Tag konnte nicht gelöscht werden.';
          notification.status = Status.Info;
          break;
        case ChangeResponse.Error:
          notification.message = 'Fehler beim löschen des Tags.';
          notification.status = Status.Error;
          break;
      }
      this.notificationService.pushNotification(notification);
    });
  }

  public createTag(tag: Tag): void {
    this.restService.createTag(tag).subscribe(response => {
      const notification = this.notification;
      if (response.responseType !== StatusResponseType.Create) {
        this.handleInvlidResponse(response.responseType, StatusResponseType.Create);
        return;
      }

      switch (response.change) {
        case ChangeResponse.Change:
            this.tagList.update(list => [...list, response.model]);
            notification.message = 'Neuer Tag wurde erstellt.';
            notification.status = Status.Ok;
            this.created.set(true);
          break;
        case ChangeResponse.NoChange:
          notification.message = 'Es konnte kein Tag erstellt werden.';
          notification.status = Status.Info;
          this.created.set(false);
          break;
        case ChangeResponse.Error:
          notification.message = 'Fehler beim erstellen des Tags';
          notification.status = Status.Ok;
          this.created.set(false);
          break;
      }
      this.notificationService.pushNotification(notification);
    });
  }

  private update(tagList: Tag[], tag: Tag): Tag[] {
    tagList.map(item => {
      if (item.tagId === tag.tagId) {
        item.name = tag.name;
        item.description = tag.description;
        item.articleCount = tag.articleCount;
      }
    });
    return tagList;
  }


  private get notification(): Notification {
    return {
      date: new Date(Date.now()),
      message: '',
      status: Status.Info
    };
  }

  private handleInvlidResponse(currentResponseType: StatusResponseType, expectedResponseType: StatusResponseType) {
    this.notificationService.pushNotification({
      date: new Date(Date.now()),
      message: `Der aktuelle Status Response Type ${currentResponseType} entspricht nicht ${expectedResponseType}`,
      status: Status.Warning
    });
  }
}
