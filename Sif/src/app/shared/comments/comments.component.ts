import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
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

  @Input()
  public articleId: number;

  public isNotAnswer = true;

  public comments: Comment[] = [];

  constructor(private commentService: CommentService) { }

  ngOnChanges(changes: SimpleChanges) {
    if (this.articleId) {
      this.commentService.loadComments(this.articleId).subscribe(comments => {
        this.comments = comments;
      });
      this.commentService.isAnswerTo().subscribe(id => {
        this.isNotAnswer = id === null ? true : false;
      });
    }
  }
}
