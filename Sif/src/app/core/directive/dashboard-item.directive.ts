import { Directive, effect, input, Type, ViewContainerRef, inject } from '@angular/core';
import { DashboardItemComponent } from '@app/core/baseClass';

@Directive({ selector: '[dashboardItem]' })
export class DashboardItemDirective {
  private viewContainerRef = inject(ViewContainerRef);

  private isViewCreated = false;

  public readonly dashboardItem = input<Type<DashboardItemComponent> | undefined>(undefined);

  constructor() {
    effect(() => {
      const component = this.dashboardItem();
      if (!component) {
        return;
      }

      if (!this.isViewCreated) {
        this.viewContainerRef.createComponent(component);
        this.isViewCreated = true;
      }
    });
  }
}
