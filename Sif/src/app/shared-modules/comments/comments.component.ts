import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Comment } from 'src/app/core';
import { CommentService } from './services';

@Component({
    selector: 'app-comments',
    templateUrl: './comments.component.html',
    styleUrls: ['./comments.component.scss'],
    standalone: false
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
