import { Injectable, inject, signal } from '@angular/core';
import { RestService } from '@app/core/services';
import { Comment, StatusResponseType } from '@app/core/models';

@Injectable()
export class CommentService {
  private restService = inject(RestService);


  private readonly commentId = signal<number | null>(null);
  private readonly comments = signal<Comment[]>([]);

  

  constructor() {}


  public loadComments(articleId: number) {
    this.restService.getComment(articleId).subscribe(comments => {
      this.comments.set(comments);
    });
    return this.comments.asReadonly();
  }

  public saveComment(comment: Comment) {
    this.restService.postComment(comment).subscribe(() => {
      this.commentId.set(null);
    });
  }

  public setAnswer(commentId: number | null) {
    this.commentId.set(commentId);
  }

  public isAnswerTo() {
    return this.commentId.asReadonly();
  }

}
