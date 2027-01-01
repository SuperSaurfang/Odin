import { Component, OnInit, effect, inject } from '@angular/core';
import { Article, Category, NavMenu } from '@app/core/models';
import { NavmenuService, RestNavmenuService } from '@app/modules/dashboard/services';
import { Validators, FormGroup, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { createNavMenuLink, MenuType } from './navmenu-factory';
import { NestedDragDropDatasource } from '@app/shared/nested-drag-drop-list/nested-drag-drop-datasource';
import { NestedDragDropListComponent } from '@app/shared/nested-drag-drop-list/nested-drag-drop-list.component';
import { DashboardNavmenuEntryComponent } from './dashboard-navmenu-entry/dashboard-navmenu-entry.component';

@Component({
    selector: 'app-dashboard-navmenu-editor',
    templateUrl: './dashboard-navmenu-editor.component.html',
    styleUrls: ['./dashboard-navmenu-editor.component.scss'],
    imports: [FormsModule, ReactiveFormsModule, NestedDragDropListComponent, DashboardNavmenuEntryComponent]
})
export class DashboardNavmenuEditorComponent implements OnInit {
  private restNavmenuService = inject(RestNavmenuService);
  private navMenuService = inject(NavmenuService);

  


  constructor() {
    effect(() => {
      const navMenuList = this.navMenuList();
      this.dataSource = navMenuList.map(entry => new NestedDragDropDatasource(entry));
    });
  }

  public articles: Article[] = [];
  public categories: Category[] = [];
  public readonly navMenuList = this.navMenuService.getNavMenuList();
  public dataSource: NestedDragDropDatasource<NavMenu>[] = [];

  public addPageForm = new FormGroup({
    selectedArticle: new FormControl('', { validators: Validators.required })
  });

  public addCategoryForm = new FormGroup({
    selectedCategory: new FormControl('', { validators: Validators.required })
  });

  public addLabelForm = new FormGroup({
    label: new FormControl('', { validators: Validators.required })
  });

  ngOnInit() {
    this.navMenuService.loadNavMenu();

    this.restNavmenuService.getArticleList().subscribe(articles => {
      this.articles = articles;
    });
    this.restNavmenuService.getCategoryList().subscribe(categories => {
      this.categories = categories;
    });
  }

  public saveMenu(type: MenuType) {
    let navMenu: NavMenu = { children: [] };
    navMenu.navmenuOrder = this.navMenuService.getNextOrderValue();
    navMenu.displayText = this.getFormValue(type);
    navMenu = createNavMenuLink(type, navMenu);
    this.navMenuService.createNavMenuEntry(navMenu);
    this.resetAll();
  }

  public updateNavMenu(menu: NavMenu[]) {
    this.navMenuService.updateNavMenuStructure(menu);
  }

  private getFormValue(type: MenuType) {
    switch (type) {
      case 'page':
        return this.addPageForm.value['selectedArticle'] ?? '';
      case 'category':
        return this.addCategoryForm.value['selectedCategory'] ?? '';
      case 'label':
        return this.addLabelForm.value['label'] ?? '';
    }
  }

  private resetAll() {
    this.addCategoryForm.reset();
    this.addLabelForm.reset();
    this.addPageForm.reset();
  }

}
