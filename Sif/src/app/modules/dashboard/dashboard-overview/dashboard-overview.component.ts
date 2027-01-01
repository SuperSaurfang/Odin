import { Component, signal } from '@angular/core';
import { GridsterItem, GridsterConfig, Gridster, GridsterItemConfig } from 'angular-gridster2';
import { GridsterItemWithComponent } from '@app/core';
import { DashboardQuickCreateComponent } from './dashboard-quick-create/dashboard-quick-create.component';
import { DashboardNewestCommentsComponent } from './dashboard-newest-comments/dashboard-newest-comments.component';
import { DashboardNoticesComponent } from './dashboard-notices/dashboard-notices.component';
import { DashboardItemDirective } from '@app/core/directive/dashboard-item.directive';

@Component({
    selector: 'app-dashboard-overview',
    templateUrl: './dashboard-overview.component.html',
    styleUrls: ['./dashboard-overview.component.scss'],
    imports: [DashboardItemDirective, Gridster, GridsterItem]
})
export class DashboardOverviewComponent {
  public readonly config: GridsterConfig = {
    displayGrid: 'none',
    initCallback: (gridster) => this.init(gridster),
    maxCols: 5,
    minCols: 2,
    margin: 8,
    itemChangeCallback: (item, itemComponent) => this.itemChanged(item, itemComponent),
    draggable: {
      enabled: true
    },
    resizable: {
      enabled: true
    },
    swapWhileDragging: true
  };

  public readonly items = signal<GridsterItemWithComponent[]>([
      {
        cols: 1, 
        rows: 3, 
        y: 0, 
        x: 0,
        component: DashboardQuickCreateComponent,
      },
      {
        cols: 1, 
        rows: 3, 
        y: 0, 
        x: 1,
        component: DashboardNewestCommentsComponent
      },
      {
        cols: 1,
        rows: 6, 
        y: 0, 
        x: 2,
        component: DashboardNoticesComponent
      },
  ]);

  private init(gridster: Gridster): void {
    console.log(gridster);
  }

  private itemChanged(item: GridsterItemConfig, itemComponent: GridsterItem): void {
    console.log('item:');
    console.log(item);
    console.log('itemComponent:');
    console.log(itemComponent);
  }

}
