import { Component, OnInit, inject } from '@angular/core';
import { Article, Category, NavMenu } from '@app/core/models';
import { NavmenuService, RestNavmenuService } from '@app/modules/dashboard/services';
import { Validators, FormGroup, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { createNavMenuLink, MenuType } from './navmenu-factory';
import { NestedDragDropDatasource } from '@app/shared/nested-drag-drop-list/nested-drag-drop-datasource';
import { NgClass } from '@angular/common';
import { NestedDragDropListComponent } from '@app/shared/nested-drag-drop-list/nested-drag-drop-list.component';
import { DashboardNavmenuEntryComponent } from './dashboard-navmenu-entry/dashboard-navmenu-entry.component';

@Component({
    selector: 'app-dashboard-navmenu-editor',
    templateUrl: './dashboard-navmenu-editor.component.html',
    styleUrls: ['./dashboard-navmenu-editor.component.scss'],
    imports: [FormsModule, ReactiveFormsModule, NgClass, NestedDragDropListComponent, DashboardNavmenuEntryComponent]
})
export class DashboardNavmenuEditorComponent implements OnInit {
  private restNavmenuService = inject(RestNavmenuService);
  private navMenuService = inject(NavmenuService);

  


  constructor() {
  }

  public articles: Article[] = [];
  public categories: Category[] = [];
  public navMenuList: NavMenu[] = [];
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
    this.navMenuService.getNavMenuList().subscribe(navMenuList => {
      this.navMenuList = navMenuList;
      this.dataSource = [];
      this.navMenuList.forEach(element => {
        this.dataSource.push(new NestedDragDropDatasource(element));
      });
    });
  }

  public saveMenu(type: MenuType) {
    let navMenu = new NavMenu();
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
        return this.addPageForm.value['selectedArticle'];
      case 'category':
        return this.addCategoryForm.value['selectedCategory'];
      case 'label':
        return this.addLabelForm.value['label'];
    }
  }

  private resetAll() {
    this.addCategoryForm.reset();
    this.addLabelForm.reset();
    this.addPageForm.reset();
  }

}
