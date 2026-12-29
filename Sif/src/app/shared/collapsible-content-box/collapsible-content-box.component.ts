import { Component, Directive, Input, OnInit } from '@angular/core';
import { faAngleDown, faAngleUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TooltipComponent } from '../tooltip/tooltip.component';
import { NgClass } from '@angular/common';

const COLLAPSE = "Einklappen";
const SHOW = "Ausklappen"


@Component({
    selector: 'app-collapsible-content-box',
    templateUrl: './collapsible-content-box.component.html',
    styleUrls: ['./collapsible-content-box.component.scss'],
    imports: [FontAwesomeModule, TooltipComponent, NgClass]
})
export class CollapsibleContentBoxComponent implements OnInit {

  @Input()
  set initialState(value: boolean) 
  {
    if(value) {
      this.isOpen = value;
      this.updateValuesBoxOpen();
    }
  }

  public isOpen = false;
  public currentAngleIcon = faAngleDown.iconName;
  public currentTooltip = SHOW;
  constructor() { }

  
  ngOnInit() {
  }

  public onShowContent() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.updateValuesBoxOpen();
    } else {
      this.currentAngleIcon = faAngleDown.iconName;
      this.currentTooltip = SHOW;
    }
  }

  private updateValuesBoxOpen() {
    this.currentAngleIcon = faAngleUp.iconName;
    this.currentTooltip = COLLAPSE;
  }

}

@Directive({ selector: 'content-box-header' })
export class ContentBoxHeader {}

@Directive({ selector: 'content-box-body' })
export class ContentBoxBody {}
