import { Directive, effect, input, Type, ViewContainerRef, inject, signal } from '@angular/core';
import { DashboardItemComponent } from '@app/core/baseClass';

@Directive({ selector: '[dashboardItem]' })
export class DashboardItemDirective {
  private viewContainerRef = inject(ViewContainerRef);
  public readonly dashboardItem = input.required<Type<DashboardItemComponent>>();

  constructor() {
    effect(() => {
      const component = this.dashboardItem();
      this.viewContainerRef.clear();
      this.viewContainerRef.createComponent(component);
    });
  }
}
