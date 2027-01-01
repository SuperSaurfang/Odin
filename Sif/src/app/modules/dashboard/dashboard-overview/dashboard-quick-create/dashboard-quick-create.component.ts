import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ArticleEditorService, DashboardItemComponent } from '@app/core';
import { UserService } from '@app/core/services';
import { PostEditorService } from '@app/modules/dashboard/services';

@Component({
    selector: 'app-dashboard-quick-create',
    templateUrl: './dashboard-quick-create.component.html',
    styleUrls: ['./dashboard-quick-create.component.scss'],
    providers: [
        { provide: ArticleEditorService, useClass: PostEditorService }
    ],
    imports: [FormsModule, ReactiveFormsModule]
})
export class DashboardQuickCreateComponent extends DashboardItemComponent implements OnInit {
  private postEditor = inject(ArticleEditorService);
  private formBuilder = inject(FormBuilder);
  private userService = inject(UserService);


  public quickCreateForm = this.formBuilder.group({
    title: ['', Validators.required],
    text: ['']
  })

  

  constructor() {
    super()
   }

  public ngOnInit() {
    this.initArticle();
  }


  public submit() {
    const value = this.quickCreateForm.value;
    this.postEditor.quickDraftCreate(value).subscribe(isCreated => {
      if(isCreated) {
        this.initArticle();
      }
    });
  }

  private initArticle() {
    this.userService.getUser().subscribe(user => {
      this.postEditor.createArticle(user);
    })
  }
}
