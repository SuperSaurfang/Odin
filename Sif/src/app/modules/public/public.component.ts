import { Component, OnInit, inject } from '@angular/core';
import { UserService } from 'src/app/core/services';
import { ApplicationBarComponent } from '../../shared/application-bar/application-bar.component';
import { HeaderComponent } from './header/header.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './footer/footer.component';

@Component({
    selector: 'app-public',
    templateUrl: './public.component.html',
    styleUrls: ['./public.component.scss'],
    imports: [ApplicationBarComponent, HeaderComponent, RouterOutlet, FooterComponent]
})
export class PublicComponent implements OnInit {
  private userService = inject(UserService);

  


  

  public isAuthenticated = false;

  ngOnInit() {
    this.userService.isAuthenticated().subscribe(isAuthenticated => {
      this.isAuthenticated = isAuthenticated;
    });
  }

}
