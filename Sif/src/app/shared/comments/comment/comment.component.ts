import { Component, computed, input, inject } from '@angular/core';
import { Comment } from '@app/core/models';
import { CommentService } from '@app/shared/comments/services';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommentFormComponent } from '@app/shared/comments/comment-form/comment-form.component';


@Component({
    selector: 'app-comment',
    templateUrl: './comment.component.html',
    styleUrls: ['./comment.component.scss'],
    imports: [FontAwesomeModule, CommentFormComponent]
})
export class CommentComponent {
  private commentService = inject(CommentService);


  public readonly comment = input<Comment | undefined>(undefined);

  public readonly isAnswerTo = computed(() =>
    this.commentService.isAnswerTo()() === this.comment()?.commentId
  );

  public onShowCommentForm() {
    const commentId = this.comment()?.commentId;
    if (commentId !== undefined) {
      this.commentService.setAnswer(commentId);
    }
  }

  public get userName() {
    const comment = this.comment();
    if (!comment?.user) {
      return "Gast"
    }
    return comment.user.nickname;
  }

  public get isUser(): boolean {
    return this.comment()?.userId !== 'guest'
  }

}
