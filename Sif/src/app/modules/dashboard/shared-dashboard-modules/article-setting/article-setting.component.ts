import { Component, OnInit, OnDestroy, input, inject } from '@angular/core';
import { faAngleUp, faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { Subscription } from 'rxjs';
import { Article } from 'src/app/core';
import { ArticleEditorService } from 'src/app/core/baseClass';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchComponent } from '../../../../shared/toggle-switch/toggle-switch.component';
import { CategorySettingComponent } from './category-setting/category-setting.component';
import { TagSettingComponent } from './tag-setting/tag-setting.component';

type SettingType = 'status' | 'allowComments' | 'showDateAuthor' | 'createDate' | 'category' | 'tag';

@Component({
    selector: 'app-article-setting',
    templateUrl: './article-setting.component.html',
    styleUrls: ['./article-setting.component.scss'],
    imports: [FontAwesomeModule, NgClass, FormsModule, ToggleSwitchComponent, CategorySettingComponent, TagSettingComponent]
})
export class ArticleSettingComponent implements OnInit, OnDestroy {
  private articleEditor = inject(ArticleEditorService);


  public isSettingOpen = true;
  public iconStatus = faAngleUp.iconName;
  public article: Article = new Article();
  public displayedDate: string;

  private subscription: Subscription;

  

  

  public readonly type = input<SettingType>(undefined);

  public readonly name = input<string>(undefined);

  public readonly label = input<string>(undefined);

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  ngOnInit() {
    this.subscription = this.articleEditor.getArticle().subscribe(article => {
      this.article = article;
      if (this.type() === 'createDate' && this.displayedDate === undefined) {
        this.displayedDate = this.parseDate(article.creationDate);
      }
    });
  }

  public openStatusSettings() {
    this.isSettingOpen = !this.isSettingOpen;
    if (this.isSettingOpen) {
      this.iconStatus = faAngleUp.iconName;
    } else {
      this.iconStatus = faAngleDown.iconName;
    }
  }

  public updateStatus() {
    this.articleEditor.updateStatus(this.article.status);
  }

  public updateToggle() {
    switch (this.type()) {
      case 'allowComments':
        this.articleEditor.updateCommentsEnabled(this.article.hasCommentsEnabled);
        break;
      case 'showDateAuthor':
        this.articleEditor.updateDateAuthorEnabled(this.article.hasDateAuthorEnabled);
        break;
    }
  }

  public updateCreationDate() {
    let date: Date;
    if (!this.displayedDate) {
      date = new Date(this.article.creationDate);
      this.displayedDate = this.parseDate(date);
    } else {
      date = new Date(Date.parse(this.displayedDate));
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
