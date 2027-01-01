import { Component, computed, inject, input, signal } from '@angular/core';
import { faAngleUp, faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { Article } from '@app/core';
import { ArticleEditorService } from '@app/core/baseClass';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchComponent } from '@app/shared/toggle-switch/toggle-switch.component';
import { CategorySettingComponent } from './category-setting/category-setting.component';
import { TagSettingComponent } from './tag-setting/tag-setting.component';

type SettingType = 'status' | 'allowComments' | 'showDateAuthor' | 'createDate' | 'category' | 'tag';

@Component({
    selector: 'app-article-setting',
    templateUrl: './article-setting.component.html',
    styleUrls: ['./article-setting.component.scss'],
    imports: [FontAwesomeModule, FormsModule, ToggleSwitchComponent, CategorySettingComponent, TagSettingComponent]
})
export class ArticleSettingComponent {
  private articleEditor = inject(ArticleEditorService);


  public readonly isSettingOpen = signal(true);
  public readonly iconStatus = computed(() => this.isSettingOpen() ? faAngleUp.iconName : faAngleDown.iconName);
  public readonly article = this.articleEditor.getArticle();
  public readonly displayedDate = signal('');

  

  

  public readonly type = input<SettingType>('status');

  public readonly name = input<string>('');

  public readonly label = input<string>('');

  public openStatusSettings() {
    this.isSettingOpen.update(value => !value);
  }

  public updateStatus(status: Article['status']) {
    if (status) {
      this.articleEditor.updateStatus(status);
    }
  }

  public updateToggle() {
    switch (this.type()) {
      case 'allowComments':
        this.articleEditor.updateCommentsEnabled(!!this.article().hasCommentsEnabled);
        break;
      case 'showDateAuthor':
        this.articleEditor.updateDateAuthorEnabled(!!this.article().hasDateAuthorEnabled);
        break;
    }
  }

  public updateCreationDate() {
    let date: Date;
    if (!this.displayedDate()) {
      const creationDate = this.article().creationDate;
      if (!creationDate) {
        return;
      }
      date = new Date(creationDate);
      this.displayedDate.set(this.parseDate(date));
    } else {
      date = new Date(Date.parse(this.displayedDate()));
      console.log(date);
    }
    this.articleEditor.updateCreationDate(date);
  }

  private parseDate(date: Date): string {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    let monthString = `${month}`;
    let dayString = `${day}`;
    if (month < 10) {
      monthString = `0${month}`;
    }
    if (day < 10) {
      dayString = `0${day}`;
    }
    return `${date.getFullYear()}-${monthString}-${dayString}`;

  }

}
