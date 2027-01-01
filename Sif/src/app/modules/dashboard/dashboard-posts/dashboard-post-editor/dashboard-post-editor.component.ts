import { Component, OnDestroy, OnInit, inject, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

// import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import * as ClassicEditor from '@app/core/ckeditor';
import { BlurEvent, CKEditorComponent } from '@ckeditor/ckeditor5-angular';

import { UserService } from '@app/core/services';
import { ArticleEditorService } from '@app/core/baseClass';
import { Subscription } from 'rxjs';
import { ImageUploadAdapter } from '@app/core/adapters/upload-adapter';
import { ImageUploadService } from '@app/core/services/image-upload/image-upload.service';
import { ArticleSettingComponent } from '@app/modules/dashboard/shared-dashboard-modules/article-setting/article-setting.component';

@Component({
    selector: 'app-dashboard-post-editor',
    templateUrl: './dashboard-post-editor.component.html',
    styleUrls: ['./dashboard-post-editor.component.scss'],
    imports: [FormsModule, ArticleSettingComponent]
})
export class DashboardPostEditorComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private articleService = inject(ArticleEditorService);
  private imageUploadService = inject(ImageUploadService);

  public title = '';
  public editor = ClassicEditor;

  public isSaved = false;

  public readonly blogEditor = viewChild<CKEditorComponent>('blogEditor');

  private subscriptions: Subscription[] = [];

  

  constructor() {
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscription => {
      subscription.unsubscribe();
    });
  }


  ngOnInit() {
    this.subscriptions.push(this.articleService.getArticle().subscribe(article => {
      this.title = article.title;

      if (article.articleText) {
        this.blogEditor().editorInstance.setData(article.articleText);
      }
    }));

    this.route.params.subscribe(params => {
      if (params['title']) {
        this.articleService.setArticleByTitle(params['title']);
      } else {
        this.userService.getUser().subscribe(user => {
          if (user) {
            this.articleService.createArticle(user);
          }
        });
      }
    });
  }

  public onUpdateArticleTitle() {
    this.articleService.updateTitle(this.title);
  }

  public onUpdateArticleText({editor}: BlurEvent) {
    this.articleService.updateText(editor.getData());
  }

  public onReady(editor: ClassicEditor) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
      return new ImageUploadAdapter(loader, this.imageUploadService);
    };
  }
}
