import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { ArticleEditorService, Tag } from '@app/core';
import { TagService } from '@app/modules/dashboard/services';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-tag-setting',
    templateUrl: './tag-setting.component.html',
    styleUrls: ['./tag-setting.component.scss'],
    imports: [FormsModule, FontAwesomeModule]
})
export class TagSettingComponent implements OnInit, OnDestroy {
  private tagService = inject(TagService);
  private articleEditor = inject(ArticleEditorService);

  public selectedTag: string;
  public tagList: Tag[] = [];
  public connectedTagList: Tag[] = [];

  private subscriptions: Subscription[] = [];

  

  

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscription => {
      subscription.unsubscribe();
    });
  }

  ngOnInit(): void {
    this.subscriptions.push(this.tagService.getTagList().subscribe(tagList => {
      this.tagList = tagList;
    }));

    this.subscriptions.push(this.articleEditor.getTagList().subscribe(tagList => {
      this.connectedTagList = tagList;
    }));
  }

  public onChange(event: any): void {
    const tag = this.tagList.find(item => item.name === this.selectedTag);
    if (tag === undefined) {
      this.createNewCategory();
    } else {
      this.addTag(tag);
    }
  }

  public remove(tag: Tag): void {
    this.articleEditor.removeTag(tag);
  }

  private createNewCategory(): void {
    let tag: Tag = {
      tagId: 0,
      name: '',
      description: ''
    };
    tag.name = this.selectedTag;
    this.tagService.createTag(tag).subscribe(result => {
      if (result) {
        tag = this.tagList.find(item => item.name === this.selectedTag);
        this.addTag(tag);
      }
    });
  }

  private addTag(tag: Tag) {
    if (this.articleEditor.addTag(tag)) {
      this.selectedTag = undefined;
    }
  }
}
