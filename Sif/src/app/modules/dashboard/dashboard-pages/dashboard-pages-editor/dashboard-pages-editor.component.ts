import { Component, OnDestroy, OnInit, inject, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

// import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import * as ClassicEditor from '@app/core/ckeditor';
import { BlurEvent, CKEditorComponent } from '@ckeditor/ckeditor5-angular';
import { Subscription } from 'rxjs';

import { UserService } from '@app/core/services';
import { ArticleEditorService } from '@app/core';
import { ImageUploadAdapter } from '@app/core/adapters/upload-adapter';
import { ImageUploadService } from '@app/core/services/image-upload/image-upload.service';
import { ArticleSettingComponent } from '@app/modules/dashboard/shared-dashboard-modules/article-setting/article-setting.component';


@Component({
    selector: 'app-dashboard-pages-editor',
    templateUrl: './dashboard-pages-editor.component.html',
    styleUrls: ['./dashboard-pages-editor.component.scss'],
    imports: [FormsModule, ArticleSettingComponent]
})
export class DashboardPagesEditorComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private userService = inject(UserService);
  private articleEditor = inject(ArticleEditorService);
  private imageUploadService = inject(ImageUploadService);

  public title = '';
  public editor = ClassicEditor;

  public isSaved = false;

  public readonly pageEditor = viewChild<CKEditorComponent>('pageEditor');

  private subscriptions: Subscription[] = [];

  

  

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscription => {
      subscription.unsubscribe();
    });
  }

  ngOnInit() {
    this.subscriptions.push(this.articleEditor.getArticle().subscribe(article => {
      this.title = article.title;

      if (article.articleText) {
        this.pageEditor().editorInstance.setData(article.articleText);
      }
    }));

    this.activatedRoute.params.subscribe(params => {
      if (params['title']) {
        this.articleEditor.setArticleByTitle(params['title']);
      } else {
        this.userService.getUser().subscribe(user => {
          if (user) {
            this.articleEditor.createArticle(user);
          }
        });
      }
    });
  }

  public onUpdateArticleTitle() {
    this.articleEditor.updateTitle((this.title));
  }

  public onUpdateArticleText({ editor }: BlurEvent) {
    this.articleEditor.updateText(editor.getData());
  }

  public onReady(editor: ClassicEditor) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
      return new ImageUploadAdapter(loader, this.imageUploadService);
    };
  }
}
