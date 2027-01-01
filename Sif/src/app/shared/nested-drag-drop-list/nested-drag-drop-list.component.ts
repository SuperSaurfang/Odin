import { CdkDragDrop, moveItemInArray, transferArrayItem, CdkDropList, CdkDrag, CdkDragPreview } from '@angular/cdk/drag-drop';
import { Component, input, output, TemplateRef, OnChanges, SimpleChanges, signal } from '@angular/core';
import { BaseNode, NestedDragDropDatasource } from './nested-drag-drop-datasource';
import { NgTemplateOutlet } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-nested-drag-drop-list',
    templateUrl: './nested-drag-drop-list.component.html',
    styleUrls: ['./nested-drag-drop-list.component.scss'],
    imports: [NgTemplateOutlet, CdkDropList, CdkDrag, CdkDragPreview, FontAwesomeModule]
})
export class NestedDragDropListComponent<T extends BaseNode<T>> implements OnChanges {

  private readonly restoreValue = signal<NestedDragDropDatasource<T>[] | undefined>(undefined);

  public readonly dataSource = input<NestedDragDropDatasource<T>[]>([]);
  public readonly content = input<TemplateRef<{ $implicit: T }>>();
  public readonly previewContent = input<TemplateRef<{ $implicit: T }>>();
  public readonly onSaveNestedList = output<T[]>();

  public get connectedIds() {
    return this.resolveConnectedIds(this.dataSource(), 'root');
  }

  constructor() {

  }
  
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dataSource']) {
      this.restoreValue.set(structuredClone(this.dataSource()));
    }
  }

  public onDragDrop(event: CdkDragDrop<NestedDragDropDatasource<T>[]>) {
    if (event.container === event.previousContainer) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }

    this.updateData(this.dataSource());
  }

  public saveNestedList() {
    const data: T[] = [];
    this.dataSource().forEach((element) => {
      data.push(element.data);
    });

    this.onSaveNestedList.emit(data);
  }

  public resetNestedList() {
    const restoreValue = this.restoreValue();
    if (restoreValue) {
      const dataSource = this.dataSource();
      dataSource.splice(0, dataSource.length, ...structuredClone(restoreValue));
      this.updateData(dataSource);
    }
  }

  public getTemplateContext(item: NestedDragDropDatasource<T>): { $implicit: T } {
    return { $implicit: item.data };
  }

  private updateData(dataSource: NestedDragDropDatasource<T>[]) {
    dataSource.forEach((element) => {
      if(!element.data.children) {
        element.data.children = [];
      }

      if (element.children.length !== element.data.children.length) {
        element.data.children = [];
        element.children.forEach((elementChildren) => {
          element.data.children.push(elementChildren.data);
        });
      }

      if(element.children.length > 0) {
        this.updateData(element.children);
      }
    });
  }

  private resolveConnectedIds(currentDataSource: NestedDragDropDatasource<T>[], rootId?: string) {
    const ids: string[] = [];
    if(rootId) {
      ids.push(rootId);
    }

    currentDataSource.forEach(item => {
      ids.push(item.id);
      if(item.children && item.children.length > 0) {
        ids.push(...this.resolveConnectedIds(item.children));
      }
    });
    return ids;
  }

}
