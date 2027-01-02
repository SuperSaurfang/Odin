import { Component, inject } from '@angular/core';
import { UserService } from '@app/core/services';
import { ApplicationBarComponent } from '@app/shared/application-bar/application-bar.component';
import { HeaderComponent } from './header/header.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './footer/footer.component';

@Component({
    selector: 'app-public',
    templateUrl: './public.component.html',
    styleUrls: ['./public.component.scss'],
    imports: [ApplicationBarComponent, HeaderComponent, RouterOutlet, FooterComponent]
})
export class PublicComponent {
  private userService = inject(UserService);

  public isAuthenticated = this.userService.isAuthenticated;
}
