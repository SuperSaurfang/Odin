import { Component, OnChanges, OnInit, SimpleChanges, input, inject } from '@angular/core';
import { Comment } from 'src/app/core';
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


  public readonly articleId = input<number>(undefined);

  public isNotAnswer = true;

  public comments: Comment[] = [];

  

  

  ngOnChanges(changes: SimpleChanges) {
    const articleId = this.articleId();
    if (articleId) {
      this.commentService.loadComments(articleId).subscribe(comments => {
        this.comments = comments;
      });
      this.commentService.isAnswerTo().subscribe(id => {
        this.isNotAnswer = id === null ? true : false;
      });
    }
  }
}
