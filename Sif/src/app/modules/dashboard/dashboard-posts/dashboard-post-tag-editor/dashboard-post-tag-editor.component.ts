import { Component, inject, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tag } from '@app/core';
import { TagService } from '@app/modules/dashboard/services';



const DEFAULT_EDITING_INDEX = -1;
@Component({
    selector: 'app-dashboard-post-tag-editor',
    templateUrl: './dashboard-post-tag-editor.component.html',
    styleUrls: ['./dashboard-post-tag-editor.component.scss'],
    imports: [FontAwesomeModule, FormsModule, ReactiveFormsModule]
})
export class DashboardPostTagEditorComponent {
  private tagService = inject(TagService);
  private formBuilder = inject(FormBuilder);


  public readonly tagList = this.tagService.getTagList();
  public readonly currentEditing = signal(DEFAULT_EDITING_INDEX);

  public createTagForm = this.formBuilder.group({
    name: ['', Validators.required],
    description: ['', Validators.required]
  });
  
  private readonly restoreValue = signal<Tag | undefined>(undefined);

  public createTag() {
    const tag = this.createTagForm.value as Tag;
    this.createTagForm.reset();
    this.tagService.createTag(tag);
  }

  public setCurrentEditing(index: number) {
    if (this.currentEditing() !== DEFAULT_EDITING_INDEX) {
      return;
    }

    this.restoreValue.set(structuredClone(this.tagList()[index]));
    this.currentEditing.set(index);
  }

  public deleteTag(index: number) {
    const item = this.tagList()[index];
    if (item === undefined) {
      return;
    }

    this.tagService.deleteTag(item.tagId);
    this.reset();
  }

  public updateTag(index: number) {
    const item = this.tagList()[index];
    if (item === undefined) {
      return;
    }

    this.tagService.updateTag(item);
    this.reset();
  }

  public clearCurrentEditing(): void {
    const restoreValue = this.restoreValue();
    if (!restoreValue || this.currentEditing() === DEFAULT_EDITING_INDEX) {
      return;
    }

    // set the restore value to the current editing item, when the user don't want to save the changes
    this.tagService.restoreTag(this.currentEditing(), restoreValue);
    this.reset();
  }

  private reset(): void {
    this.currentEditing.set(DEFAULT_EDITING_INDEX);
    this.restoreValue.set(undefined);
  }

}
