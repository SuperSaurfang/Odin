import { HttpEventType } from "@angular/common/http";
import { signal } from "@angular/core";
import { Subscription } from "rxjs";
import { ImageUploadService } from "@app/core/services/image-upload/image-upload.service";
import { FileUploadResponse } from "@app/core/models";

export class ImageUploadAdapter {

  private readonly subscription = signal<Subscription | null>(null);
  constructor(private loader: any, private uploadService: ImageUploadService) {}

  upload() {
    return this.loader.file
      .then((file: File) => new Promise((resolve, reject) => {
        this.sendRequest(file, resolve, reject);
      }));
  }

  abort() {
    if(this.subscription()) {
      this.subscription()?.unsubscribe();
      this.subscription.set(null);
    }
  }

  private sendRequest(file: File, resolve: Function, reject: Function) {
    const formData = new FormData();
    formData.append('file', file);
    this.subscription.set(this.uploadService.imageUpload(formData).subscribe(event => {
      if(event.type === HttpEventType.UploadProgress) {
        this.loader.uploadTotal = event.total;
        this.loader.uploaded = event.loaded;
      }
      if(event.type === HttpEventType.Response) {
        const body = event.body as FileUploadResponse | null;
        if (body?.path) {
          resolve({ default: body.path });
        } else {
          reject(new Error('Die Datei konnte nicht hochgeladen werden.'));
        }
      }
    },
    (err: Error) => {
      if (err) {
        reject(err.message);
      }
    }));
  }
}

