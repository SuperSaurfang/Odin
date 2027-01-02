import { Component, OnInit, inject, signal } from '@angular/core';
import { DashboardItemComponent } from '@app/core/baseClass';
import { RestCommentService } from '@app/modules/dashboard/services';
import { ChangeResponse, Comment, CommentStatus, Status } from '@app/core/models';
import { map, take } from 'rxjs';
import { NotificationService } from '@app/modules/dashboard/services/notification/notification.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { DatePipe } from '@angular/common';
import { TooltipComponent } from '@app/shared/tooltip/tooltip.component';
import { MenuComponent } from '@app/shared/menu/menu.component';
import { MenuContentDirective } from '@app/shared/menu/directives/menu-content.directive';
import { CommentStatusPipe } from '@app/core/pipes/comment-status/comment-status.pipe';

@Component({
    selector: 'app-dashboard-newest-comments',
    templateUrl: './dashboard-newest-comments.component.html',
    styleUrls: ['./dashboard-newest-comments.component.scss'],
    imports: [FontAwesomeModule, TooltipComponent, MenuComponent, MenuContentDirective, DatePipe, CommentStatusPipe]
})
export class DashboardNewestCommentsComponent extends DashboardItemComponent implements OnInit {
  private commentService = inject(RestCommentService);
  private notificationService = inject(NotificationService);
  public comments = signal<Comment[]>([]);
  public statusmenuopen = signal<number>(-1);

  ngOnInit() {
    this.commentService.getCommentList().pipe(
      map(comments => {
        comments.forEach(comment => {
          if (comment.creationDate) {
            comment.creationDate = new Date(comment.creationDate);
          }
        })
        comments.sort(this.sortByDate)
        return comments;
      }),
      take(5)
    ).subscribe(comments => {
      this.comments.set(comments);
    })
  }

  openMenu(index: number) {
    if(this.statusmenuopen() === index) {
      this.onClose();
      return;
    }
    this.statusmenuopen.set(index);
  }

  onClose(): void {
    this.statusmenuopen.set(-1);
  }

  updateStatus(index: number, status: CommentStatus): void {
    this.comments()[index].status = status;
    this.onClose();
    this.commentService.putComment(this.comments()[index]).subscribe(response => {
      switch (response.change) {
        case ChangeResponse.Change:
          this.pushNotification('Der Status wurde aktualisiert.', Status.Ok);
          break;
        case ChangeResponse.Error:
          this.pushNotification('Fehler beim aktualisieren des Status.', Status.Error);
          break;
        case ChangeResponse.NoChange:
          this.pushNotification('Der Status konnte nicht aktualisiert werden.', Status.Info);
          break;
      }
    });
  }

  private sortByDate(a: Comment, b: Comment) {
    const aTime = a.creationDate?.getTime() ?? 0;
    const bTime = b.creationDate?.getTime() ?? 0;
    return bTime - aTime;
  }

  private pushNotification(message: string, status: Status) {
    this.notificationService.pushNotification({
      date: new Date(Date.now()),
      message: message,
      status: status
    });
  }

}
