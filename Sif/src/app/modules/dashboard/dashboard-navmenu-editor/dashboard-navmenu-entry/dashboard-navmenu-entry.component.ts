import { Component, OnChanges, OnInit, SimpleChanges, input, inject } from '@angular/core';
import { NavMenu } from '@app/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NavmenuService } from '@app/modules/dashboard/services';
import { CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody } from '@app/shared/collapsible-content-box/collapsible-content-box.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
    selector: 'app-dashboard-navmenu-entry',
    templateUrl: './dashboard-navmenu-entry.component.html',
    styleUrls: ['./dashboard-navmenu-entry.component.scss'],
    imports: [CollapsibleContentBoxComponent, ContentBoxHeader, ContentBoxBody, FormsModule, ReactiveFormsModule, FontAwesomeModule]
})
export class DashboardNavmenuEntryComponent implements OnInit, OnChanges {
  private navMenuService = inject(NavmenuService);


  readonly navMenuEntry = input<NavMenu>({ children: [] });

  public readonly children = this.navMenuService.getNavMenuChildren(this.navMenuEntry().navmenuId ?? -1);

  public readonly parentSelectionList = this.navMenuService.getNavMenuParent(this.navMenuEntry().navmenuId ?? -1);


  public navMenuForm = new FormGroup({
    displayText: new FormControl(''),
    selectedParent: new FormControl(0)
  });

  

  constructor() {

  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['navMenuEntry'] && changes['navMenuEntry'].firstChange) {
      this.setFormValue();
    }
  }

  private setFormValue() {
    const displayText = this.navMenuEntry().displayText ?? '';
    this.navMenuForm.controls['displayText'].setValue(displayText);

    const parentId = this.navMenuEntry().parentId ?? 0;
    this.navMenuForm.controls['selectedParent'].setValue(parentId);
  }


  ngOnInit() {}

  public saveChanges() {
    this.navMenuService.updateNavMenuEntry(this.navMenuEntry());
  }

  public deleteEntry() {
    const navmenuId = this.navMenuEntry().navmenuId;
    if (navmenuId !== undefined) {
      this.navMenuService.deleteNavMenuEnty(navmenuId);
    }
  }

  public abortEdit() {
    const navmenuId = this.navMenuEntry().navmenuId;
    if (navmenuId !== undefined) {
      this.navMenuService.abortEdit(navmenuId);
    }
  }

  public removeParent() {
    const navmenuId = this.navMenuEntry().navmenuId;
    if (navmenuId !== undefined) {
      this.navMenuService.removeParent(navmenuId);
    }
  }

  public setParent() {
    const parentId = this.navMenuForm.controls['selectedParent'].value;
    const navmenuId = this.navMenuEntry().navmenuId;
    if (navmenuId !== undefined && parentId !== null) {
      this.navMenuService.setParent(navmenuId, parentId);
    }
  }

  public onDisplayTextChange(event: any) {
    this.navMenuEntry().displayText = event.target.value;
  }


}
