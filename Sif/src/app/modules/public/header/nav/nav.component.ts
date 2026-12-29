import { Component, OnInit, inject } from '@angular/core';
import { RestService } from 'src/app/core/services';
import { NavMenu } from 'src/app/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-nav',
    templateUrl: './nav.component.html',
    styleUrls: ['./nav.component.scss'],
    imports: [RouterLink, RouterLinkActive, NgClass]
})
export class NavComponent implements OnInit {
  private restService = inject(RestService);


  public isHover = false;
  public navMenu: NavMenu[] = [];

  
  constructor() {

  }

  ngOnInit() {
    this.restService.getNavMenu().subscribe(response => {
      this.navMenu = response;
    });
  }

  public onHover() {
    this.isHover = !this.isHover;
  }
}
