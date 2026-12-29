import { Component, OnInit, input, inject } from '@angular/core';
import { FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Comment, User } from 'src/app/core';
import { UserService } from 'src/app/core/services';
import { CommentService } from '../services';
import { faInfo } from '@fortawesome/free-solid-svg-icons';
import { HintboxComponent } from '../../hintbox/hintbox.component';

@Component({
    selector: 'app-comment-form',
    templateUrl: './comment-form.component.html',
    styleUrls: ['./comment-form.component.scss'],
    imports: [FormsModule, HintboxComponent, ReactiveFormsModule]
})
export class CommentFormComponent implements OnInit {
  private commentService = inject(CommentService);
  private userService = inject(UserService);


  public readonly articleId = input<number>(undefined);

  public readonly commentId = input<number>(null);

  public isAuthenticated = false;
  public user: User = null;
  public infoIcon = faInfo;

  public comment = new FormControl('', Validators.required)

  

  

  ngOnInit() {
    this.userService.getUser().subscribe(user => {
      if (user) {
        this.isAuthenticated = true;
        this.user = user;
      } else {
        this.isAuthenticated = false;
        this.user = user;
      }
    });
  }

  public abortComment() {
    this.commentService.setAnswer(null);
  }

  public logout() {
    this.userService.logout();
  }

  public login() {
    this.userService.loginWithRedirect();
  }

  public saveComment() {
    if (this.comment.invalid) {
      return;
    }

    const comment: Comment = {
      articleId: this.articleId(),
      answerOfId: this.commentId(),
      commentText: this.comment.value,
      creationDate: new Date(Date.now()),
      userId: this.isAuthenticated && this.user ? this.user.sub : 'guest'
    };
    this.commentService.saveComment(comment);
  }

}
