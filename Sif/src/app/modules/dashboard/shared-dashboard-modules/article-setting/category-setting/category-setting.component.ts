import { Component, inject, signal } from '@angular/core';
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
export class CategorySettingComponent {
  private categoryService = inject(CategoryService);
  private articleEditor = inject(ArticleEditorService);


  public readonly categories = this.categoryService.getCategoryList();
  public readonly selectedCategory = signal('');
  public readonly contectedCategories = this.articleEditor.getCategories();


  public onChange(event: any): void {
    const category = this.categories().find(item => item.name === this.selectedCategory());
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
    category.name = this.selectedCategory();
    this.categoryService.createCategory(category);
    const createdCategory = this.categories().find(item => item.name === this.selectedCategory());
    if (createdCategory) {
      this.addCategory(createdCategory);
    }
  }

  private addCategory(category: Category) {
    if (this.articleEditor.addCategory(category)) {
      this.selectedCategory.set('');
    }
  }
}
