import { Component, OnInit, input, inject } from '@angular/core';
import { FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Comment, User } from '@app/core';
import { UserService } from '@app/core/services';
import { CommentService } from '@app/shared/comments/services';
import { faInfo } from '@fortawesome/free-solid-svg-icons';
import { HintboxComponent } from '@app/shared/hintbox/hintbox.component';

@Component({
    selector: 'app-comment-form',
    templateUrl: './comment-form.component.html',
    styleUrls: ['./comment-form.component.scss'],
    imports: [FormsModule, HintboxComponent, ReactiveFormsModule]
})
export class CommentFormComponent implements OnInit {
  private commentService = inject(CommentService);
  private userService = inject(UserService);


  public readonly articleId = input<number | undefined>(undefined);

  public readonly commentId = input<number | null>(null);

  public isAuthenticated = this.userService.isAuthenticated;
  public user = this.userService.user;
  public infoIcon = faInfo;

  public comment = new FormControl('', Validators.required)

  

  

  ngOnInit() {
    // this.userService.getUser().subscribe(user => {
    //   if (user) {
    //     this.isAuthenticated = true;
    //     this.user = user;
    //   } else {
    //     this.isAuthenticated = false;
    //     this.user = null;
    //   }
    // });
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
      answerOfId: this.commentId() ?? undefined,
      commentText: this.comment.value ?? '',
      creationDate: new Date(Date.now()),
      userId: this.isAuthenticated() && this.user() ? this.user()!.sub : 'guest',
      replies: []
    };
    this.commentService.saveComment(comment);
  }

}
