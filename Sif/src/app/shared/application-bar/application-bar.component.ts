import { Component, OnInit, inject } from '@angular/core';
import { UserService } from 'src/app/core/services';
import { Router, RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-application-bar',
    templateUrl: './application-bar.component.html',
    styleUrls: ['./application-bar.component.scss'],
    imports: [RouterLink, FontAwesomeModule]
})
export class ApplicationBarComponent implements OnInit {
  private userService = inject(UserService);
  private route = inject(Router);

  


  

  public isAdmin = false;
  public showStartpageLink = false;
  public showAdminpageLink = false;

  ngOnInit() {
    this.isAdmin = this.userService.hasUserPermission('author');
    if (this.route.url.includes('/dashboard')) {
      this.showStartpageLink = true;
    } else if (this.route.url.includes('/blog') || this.route.url.includes('/page')) {
      this.showAdminpageLink = true;
    }
  }

}
