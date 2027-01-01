import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { Category } from '@app/core';
import { ArticleEditorService } from '@app/core/baseClass';
import { CategoryService } from '@app/modules/dashboard/services/category/category.service';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-category-setting',
    templateUrl: './category-setting.component.html',
    styleUrls: ['./category-setting.component.scss'],
    imports: [FormsModule, FontAwesomeModule]
})
export class CategorySettingComponent implements OnInit, OnDestroy {
  private categoryService = inject(CategoryService);
  private articleEditor = inject(ArticleEditorService);


  public categories: Category[] = [];
  public selectedCategory: string;

  public contectedCategories: Category[] = [];

  // easier to manage the subscriptions as list
  private subscriptions: Subscription[] = [];

  

  constructor() {
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscribtion => {
      subscribtion.unsubscribe();
    });
  }

  ngOnInit() {
    this.subscriptions.push(this.categoryService.getCategoryList().subscribe(categories => {
      this.categories = categories;
    }));

    this.subscriptions.push(this.articleEditor.getCategories().subscribe(categories => {
      this.contectedCategories = categories;
    }));
  }


  public onChange(event: any): void {
    const category = this.categories.find(item => item.name === this.selectedCategory);
    if (category === undefined) {
      this.createNewCategory();
    } else {
      this.addCategory(category);
    }
  }

  public remove(category: Category): void {
    this.articleEditor.removeCategory(category);
  }

  private createNewCategory(): void {
    let category: Category = {
      categoryId: 0,
      name: '',
      description: '',
      articleCount: 0
    };
    category.name = this.selectedCategory;
    this.categoryService.createCategory(category).subscribe(result => {
      if (result) {
        category = this.categories.find(item => item.name === this.selectedCategory);
        this.addCategory(category);
      }
    });
  }

  private addCategory(category: Category) {
    if (this.articleEditor.addCategory(category)) {
      this.selectedCategory = undefined;
    }
  }
}
