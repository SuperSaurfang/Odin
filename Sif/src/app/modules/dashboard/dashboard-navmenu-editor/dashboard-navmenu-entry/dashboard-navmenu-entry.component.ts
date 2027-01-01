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


  readonly navMenuEntry = input<NavMenu>(undefined);

  public parentSelectionList: NavMenu[] = [];

  public children: NavMenu[] = [];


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
    const displayText = '' || this.navMenuEntry().displayText;
    this.navMenuForm.controls['displayText'].setValue(displayText);

    const parentId = this.navMenuEntry().parentId;
    this.navMenuForm.controls['selectedParent'].setValue(parentId);
  }


  ngOnInit() {
    this.navMenuService.getNavMenuChildren(this.navMenuEntry().navmenuId).subscribe(children => {
      this.children = children;
    });
    this.navMenuService.getNavMenuParent(this.navMenuEntry().navmenuId).subscribe(list => {
      this.parentSelectionList = list;
    });
  }

  public saveChanges() {
    this.navMenuService.updateNavMenuEntry(this.navMenuEntry());
  }

  public deleteEntry() {
    this.navMenuService.deleteNavMenuEnty(this.navMenuEntry().navmenuId);
  }

  public abortEdit() {
    this.navMenuService.abortEdit(this.navMenuEntry().navmenuId);
  }

  public removeParent() {
    this.navMenuService.removeParent(this.navMenuEntry().navmenuId);
  }

  public setParent() {
    const parentId = this.navMenuForm.controls['selectedParent'].value;
    this.navMenuService.setParent(this.navMenuEntry().navmenuId, parentId);
  }

  public onDisplayTextChange(event: any) {
    this.navMenuEntry().displayText = event.target.value;
  }


}
