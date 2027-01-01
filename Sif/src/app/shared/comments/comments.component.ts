import { Component, OnChanges, SimpleChanges, computed, inject, input, signal } from '@angular/core';
import { Comment } from '@app/core';
import { CommentService } from './services';
import { CommentComponent } from './comment/comment.component';
import { CommentFormComponent } from './comment-form/comment-form.component';

@Component({
    selector: 'app-comments',
    templateUrl: './comments.component.html',
    styleUrls: ['./comments.component.scss'],
    imports: [CommentComponent, CommentFormComponent]
})
export class CommentsComponent implements OnChanges {
  private commentService = inject(CommentService);


  public readonly articleId = input<number | undefined>(undefined);

  public readonly isNotAnswer = computed(() => this.commentService.isAnswerTo()() === null);
  public readonly comments = signal<Comment[]>([]);

  

  

  ngOnChanges(changes: SimpleChanges) {
    const articleId = this.articleId();
    if (articleId) {
      this.commentService.loadComments(articleId).subscribe(comments => {
        this.comments.set(comments);
      });
    }
  }
}
