import { Component, inject } from '@angular/core';
import { UserService } from '@app/core/services';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
    selector: 'app-side-bar-meta',
    templateUrl: './side-bar-meta.component.html',
    styleUrls: ['./side-bar-meta.component.scss'],
    imports: [RouterLink, DatePipe]
})
export class SideBarMetaComponent {
  private userService = inject(UserService);

  public isAuthenticated = this.userService.isAuthenticated;
  public user = this.userService.user;

  logout() {
    this.userService.logout();
  }

  login() {
    this.userService.loginWithRedirect();
  }

  isAdmin() {
    return this.userService.hasUserPermission('author');
  }
}
