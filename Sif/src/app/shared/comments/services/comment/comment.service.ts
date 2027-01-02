import { Injectable, inject, signal } from "@angular/core";
import { rxResource } from "@angular/core/rxjs-interop";
import { RestService } from "@app/core/services";
import { Comment } from "@app/core/models";
import { of } from "rxjs";

@Injectable()
export class CommentService {
  private restService = inject(RestService);
  private readonly commentId = signal<number | null>(null);
  private readonly articleId = signal<number | null>(null);

  commentsResource = rxResource({
    params: () => this.articleId(),
    stream: ({ params: id }) => id ? this.restService.getComment(id) : of([]),
  });

  constructor() {}

  public saveComment(comment: Comment) {
    this.restService.postComment(comment).subscribe(() => {
      this.commentId.set(null);
    });
  }

  public setAnswer(commentId: number | null) {
    this.commentId.set(commentId);
  }

  public setArticleId(id: number | null): void {
    this.articleId.set(id);
  }

  public isAnswerTo() {
    return this.commentId.asReadonly();
  }
}
