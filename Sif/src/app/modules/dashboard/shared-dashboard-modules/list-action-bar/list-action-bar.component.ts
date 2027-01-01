import { Component, OnInit, output } from '@angular/core';
import { ArticleStatus } from '@app/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TooltipComponent } from '@app/shared/tooltip/tooltip.component';

export enum FilterType {
  Status,
  SearchTerm,
  Date,
  Reset
}

export class ListFilterModel {
  public selectedStatus = 'all';
  public searchTerm = '';
  public startDate?: Date;
  public endDate?: Date;
}

export class ListFilterEvent {
  public filterType!: FilterType;
  public listFilterModel!: ListFilterModel;
}


@Component({
    selector: 'app-list-action-bar',
    templateUrl: './list-action-bar.component.html',
    styleUrls: ['./list-action-bar.component.scss'],
    imports: [FormsModule, FontAwesomeModule, TooltipComponent]
})
export class ListActionBarComponent implements OnInit {

  

  public selectedAction?: ArticleStatus;
  public listAction: ListFilterModel = new ListFilterModel();

  public readonly ListFilterUpdate = output<ListFilterEvent>();

  public readonly ExecuteAction = output<ArticleStatus>();

  public readonly ClearTrash = output();

  ngOnInit() {
  }

  public executeAction() {
    if (this.selectedAction) {
      this.ExecuteAction.emit(this.selectedAction);
    }
  }

  public changeDateFilter() {
    const event = new ListFilterEvent();
    event.filterType = FilterType.Date;
    event.listFilterModel = this.listAction;
    this.ListFilterUpdate.emit(event);
  }

  public changeStatusFilter() {
    const event = new ListFilterEvent();
    event.filterType = FilterType.Status;
    event.listFilterModel = this.listAction;
    this.ListFilterUpdate.emit(event);
  }

  public changeSearchterm() {
    const event = new ListFilterEvent();
    event.filterType = FilterType.SearchTerm;
    event.listFilterModel = this.listAction;
    this.ListFilterUpdate.emit(event);
  }

  public resetFilter() {
    this.listAction = new ListFilterModel();
    const event = new ListFilterEvent();
    event.filterType = FilterType.Reset;
    event.listFilterModel = this.listAction;
    this.ListFilterUpdate.emit(event);
  }

  public clearTrash() {
    this.ClearTrash.emit();
  }

}
