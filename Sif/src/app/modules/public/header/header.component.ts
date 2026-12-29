import { Component, OnInit, ViewChild, ElementRef, OnDestroy, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { WindowsScrollService } from 'src/app/core/services';
import { NavComponent } from './nav/nav.component';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss'],
    imports: [NavComponent, NgClass]
})
export class HeaderComponent implements OnInit, OnDestroy {
  private windowsScrollService = inject(WindowsScrollService);


  public isFixed = false;

  @ViewChild('navMenu', { static: true }) 
  public navElement: ElementRef;
  
  private subscription: Subscription

  

  
  
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  ngOnInit() {
    this.subscription = this.windowsScrollService.scrolled().subscribe(event => {
      this.isFixed = event.scrollY >= this.navElement.nativeElement.offsetTop;
    });
  }

}
