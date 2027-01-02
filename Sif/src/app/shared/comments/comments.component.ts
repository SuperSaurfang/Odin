import { Component, computed, effect, inject, input, } from '@angular/core';
import { CommentService } from './services';
import { CommentComponent } from './comment/comment.component';
import { CommentFormComponent } from './comment-form/comment-form.component';

@Component({
    selector: 'app-comments',
    templateUrl: './comments.component.html',
    styleUrls: ['./comments.component.scss'],
    imports: [CommentComponent, CommentFormComponent]
})
export class CommentsComponent{
  private commentService = inject(CommentService);

  public readonly articleId = input<number | undefined>(undefined);

  public readonly isNotAnswer = computed(() => this.commentService.isAnswerTo()() === null);
  
  public readonly comments = this.commentService.commentsResource.value.asReadonly();

  constructor() {
    effect(() => {
      // Immer wenn sich der Input ändert, wird das Signal im Service aktualisiert
      this.commentService.setArticleId(this.articleId() ?? null);
    });
  }
}

