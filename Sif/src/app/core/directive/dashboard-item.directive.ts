import { Directive, Input, Type, ViewContainerRef, inject } from '@angular/core';
import { DashboardItemComponent } from '@app/core/baseClass';

@Directive({ selector: '[dashboardItem]' })
export class DashboardItemDirective {
  private viewContainerRef = inject(ViewContainerRef);

  private isViewCreated = false;

  

  

    @Input('dashboardItem') set Component(component: Type<DashboardItemComponent>) {
      if(!component) {
        return;
      }

      if(!this.isViewCreated) {
        this.viewContainerRef.createComponent(component);
        this.isViewCreated = true;
      }
    }
}
