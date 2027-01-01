import { HttpClient, HttpEvent } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { RestBase } from '@app/core/baseClass';
import { FileUploadResponse } from '@app/core/models';

@Injectable()
export class ImageUploadService extends RestBase {
  private httpClient = inject(HttpClient);

  


  constructor() {
    super();
  }

  public imageUpload(formData: FormData): Observable<HttpEvent<FileUploadResponse>> {
    return this.httpClient.post<FileUploadResponse>(`${this.basePath}/dashboard/FileUpload`, formData, {
      observe: 'events',
      reportProgress: true
    });
  }

}
