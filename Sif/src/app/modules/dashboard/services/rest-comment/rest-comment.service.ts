import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { StatusResponse, Comment, StatusResponseType } from '@app/core';
import { RestBase } from '@app/core/baseClass';

@Injectable()
export class RestCommentService extends RestBase {
  protected httpClient = inject(HttpClient);

  


  constructor() {
    super('dashboard/comment');
  }

  public getCommentList(): Observable<Comment[]> {
    return this.httpClient.get<Comment[]>(`${this.basePath}`).pipe(
      map(comments => this.restoreDate(comments)),
      catchError(this.handleError<Comment[]>('Unable load Comments', []))
    );
  }

  public putComment(comment: Comment): Observable<StatusResponse<Comment>> {
    return this.httpClient.put<StatusResponse<Comment>>(`${this.basePath}`, comment).pipe(
      catchError(this.handleError<StatusResponse<Comment>>('Unable to update comment', this.errorResponse(StatusResponseType.Update, { replies: [] })))
    );
  }

  public postComment(comment: Comment): Observable<StatusResponse<Comment>> {
    return this.httpClient.post<StatusResponse<Comment>>(`${this.basePath}`, comment).pipe(
      catchError(this.handleError<StatusResponse<Comment>>('Unable to create comment', this.errorResponse(StatusResponseType.Create, { replies: [] })))
    );
  }

  public deleteComments(): Observable<StatusResponse<Comment[]>> {
    return this.httpClient.delete<StatusResponse<Comment[]>>(`${this.basePath}`).pipe(
      map(response => {
        response.model = this.restoreDate(response.model);
        return response;
      }),
      catchError(this.handleError<StatusResponse<Comment[]>>('Unable to delete comment', this.errorResponse(StatusResponseType.Delete, [])))
    );
  }

  private restoreDate(comments: Comment[]): Comment[] {
    comments.forEach(comment => {
      if (comment.creationDate) {
        comment.creationDate = new Date(comment.creationDate);
      }
    });
    return comments;
  }

  public getArticleList() {

  }
}
