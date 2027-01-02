import { Component, OnInit, effect, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ckeditorConfig } from '@app/core/ckeditor-config';
import { BlurEvent, CKEditorComponent, CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { ClassicEditor, Editor } from 'ckeditor5';

import { UserService } from '@app/core/services';
import { ArticleEditorService } from '@app/core/baseClass';
import { ImageUploadAdapter } from '@app/core/adapters/upload-adapter';
import { ImageUploadService } from '@app/core/services/image-upload/image-upload.service';
import { ArticleSettingComponent } from '@app/modules/dashboard/shared-dashboard-modules/article-setting/article-setting.component';
import { PostEditorService } from '@app/modules/dashboard/services';

@Component({
    selector: 'app-dashboard-post-editor',
    templateUrl: './dashboard-post-editor.component.html',
    styleUrls: ['./dashboard-post-editor.component.scss'],
    imports: [FormsModule, ArticleSettingComponent, CKEditorModule],
    providers: [
      { provide: ArticleEditorService, useClass: PostEditorService }
    ]
})
export class DashboardPostEditorComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private articleService = inject(ArticleEditorService);
  private imageUploadService = inject(ImageUploadService);

  public readonly title = signal('');
  public readonly editor = ClassicEditor;
  public readonly config = ckeditorConfig;

  public readonly blogEditor = viewChild<CKEditorComponent>('blogEditor');

  constructor() {
    effect(() => {
      const article = this.articleService.getArticle()();
      this.title.set(article.title ?? '');
      this.blogEditor()?.editorInstance?.setData(article.articleText ?? '');
    });
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['title']) {
        this.articleService.setArticleByTitle(params['title']);
      } else {
        // this.userService.getUser().subscribe(user => {
        //   if (user) {
        //     this.articleService.createArticle(user);
        //   }
        // });
      }
    });
  }

  public onUpdateArticleTitle() {
    this.articleService.updateTitle(this.title());
  }

  public onUpdateArticleText({editor}: BlurEvent) {
    this.articleService.updateText(editor.getData());
  }

  public onReady(editor: Editor) {
    editor.plugins.get('FileRepository').createUploadAdapter = (loader) => {
      return new ImageUploadAdapter(loader, this.imageUploadService);
    };
  }
}
