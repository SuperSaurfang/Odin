import { Component, OnInit, effect, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ckeditorConfig } from '@app/core/ckeditor-config';
import { BlurEvent, CKEditorModule, CKEditorComponent } from '@ckeditor/ckeditor5-angular';
import { Editor, ClassicEditor } from 'ckeditor5';

import { UserService } from '@app/core/services';
import { ArticleEditorService } from '@app/core';
import { ImageUploadAdapter } from '@app/core/adapters/upload-adapter';
import { ImageUploadService } from '@app/core/services/image-upload/image-upload.service';
import { ArticleSettingComponent } from '@app/modules/dashboard/shared-dashboard-modules/article-setting/article-setting.component';


@Component({
    selector: 'app-dashboard-pages-editor',
    templateUrl: './dashboard-pages-editor.component.html',
    styleUrls: ['./dashboard-pages-editor.component.scss'],
    imports: [FormsModule, ArticleSettingComponent, CKEditorModule]
})
export class DashboardPagesEditorComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private userService = inject(UserService);
  private articleEditor = inject(ArticleEditorService);
  private imageUploadService = inject(ImageUploadService);

  public readonly title = signal('');
  public readonly editor = ClassicEditor;
  public readonly config = ckeditorConfig;

  public readonly pageEditor = viewChild<CKEditorComponent>('pageEditor');

  constructor() {
    effect(() => {
      const article = this.articleEditor.getArticle()();
      this.title.set(article.title ?? '');
      this.pageEditor()?.editorInstance?.setData(article.articleText ?? '');
    });
  }

  ngOnInit() {

    this.activatedRoute.params.subscribe(params => {
      if (params['title']) {
        this.articleEditor.setArticleByTitle(params['title']);
      } else {
        // this.userService.getUser().subscribe(user => {
        //   if (user) {
        //     this.articleEditor.createArticle(user);
        //   }
        // });
      }
    });
  }

  public onUpdateArticleTitle() {
    this.articleEditor.updateTitle(this.title());
  }

  public onUpdateArticleText({ editor }: BlurEvent) {
    this.articleEditor.updateText(editor.getData());
  }

  public onReady(editor: Editor) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
      return new ImageUploadAdapter(loader, this.imageUploadService);
    };
  }
}
