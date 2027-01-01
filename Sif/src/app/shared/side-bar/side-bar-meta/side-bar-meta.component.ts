import { Component, OnInit, inject } from '@angular/core';
import { UserService } from '@app/core/services';
import { AuthService } from '@auth0/auth0-angular';
import { User } from '@app/core';
import { RouterLink } from '@angular/router';

type DisplayUser = User & { updatedAt?: string };

@Component({
    selector: 'app-side-bar-meta',
    templateUrl: './side-bar-meta.component.html',
    styleUrls: ['./side-bar-meta.component.scss'],
    imports: [RouterLink]
})
export class SideBarMetaComponent implements OnInit {
  private userService = inject(UserService);

  


  constructor() {

  }

  public isAuthor = false;
  public isAuthenticated = false;
  public user: DisplayUser | null | undefined = undefined;

  ngOnInit() {
    this.userService.getUser().subscribe(user => {
      this.isAuthenticated = false;
      if (user) {
        this.isAuthenticated = true;
        this.user = user;
        if (user.updated_at) {
          this.user = {
            ...user,
            updatedAt: new Date(user.updated_at).toLocaleString()
          };
        }
      } else {
        this.user = null;
      }
    });
  }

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
