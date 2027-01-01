import { Component, inject, signal } from '@angular/core';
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
export class TagSettingComponent {
  private tagService = inject(TagService);
  private articleEditor = inject(ArticleEditorService);

  public readonly selectedTag = signal('');
  public readonly tagList = this.tagService.getTagList();
  public readonly connectedTagList = this.articleEditor.getTagList();

  public onChange(event: any): void {
    const tag = this.tagList().find(item => item.name === this.selectedTag());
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
    tag.name = this.selectedTag();
    this.tagService.createTag(tag);
    const createdTag = this.tagList().find(item => item.name === this.selectedTag());
    if (createdTag) {
      this.addTag(createdTag);
    }
  }

  private addTag(tag: Tag) {
    if (this.articleEditor.addTag(tag)) {
      this.selectedTag.set('');
    }
  }
}
