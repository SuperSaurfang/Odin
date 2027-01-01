import { Type } from "@angular/core";
import { GridsterItemConfig } from "angular-gridster2";
import { DashboardItemComponent } from "@app/core/baseClass";

export interface GridsterItemWithComponent extends GridsterItemConfig {
    component: Type<DashboardItemComponent>;
}