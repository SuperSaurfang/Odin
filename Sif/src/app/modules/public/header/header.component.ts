import { Component, ElementRef, computed, inject, viewChild } from '@angular/core';
import { WindowsScrollService } from '@app/core/services';
import { NavComponent } from './nav/nav.component';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    imports: [NavComponent]
})
export class HeaderComponent {
  private windowsScrollService = inject(WindowsScrollService);


  public readonly isFixed = computed(() =>
    this.windowsScrollService.scrolled()().scrollY >=
    (this.navElement()?.nativeElement?.offsetTop ?? 0)
  );

  public readonly navElement = viewChild<ElementRef>('navMenu');
  

}
