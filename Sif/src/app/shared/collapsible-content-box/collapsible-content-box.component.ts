import { Component, Directive, effect, input, signal } from '@angular/core';
import { faAngleDown, faAngleUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TooltipComponent } from '@app/shared/tooltip/tooltip.component';

const COLLAPSE = "Einklappen";
const SHOW = "Ausklappen"


@Component({
    selector: 'app-collapsible-content-box',
    templateUrl: './collapsible-content-box.component.html',
    styleUrls: ['./collapsible-content-box.component.scss'],
    imports: [FontAwesomeModule, TooltipComponent]
})
export class CollapsibleContentBoxComponent {
  public readonly initialState = input(false);
  public readonly isOpen = signal(false);
  public readonly currentAngleIcon = signal(faAngleDown.iconName);
  public readonly currentTooltip = signal(SHOW);

  constructor() {
    effect(() => {
      if (this.initialState()) {
        this.isOpen.set(true);
        this.updateValuesBoxOpen();
      }
    });
  }

  public onShowContent() {
    this.isOpen.update(value => !value);
    if (this.isOpen()) {
      this.updateValuesBoxOpen();
    } else {
      this.currentAngleIcon.set(faAngleDown.iconName);
      this.currentTooltip.set(SHOW);
    }
  }

  private updateValuesBoxOpen() {
    this.currentAngleIcon.set(faAngleUp.iconName);
    this.currentTooltip.set(COLLAPSE);
  }

}

@Directive({ selector: 'content-box-header' })
export class ContentBoxHeader {}

@Directive({ selector: 'content-box-body' })
export class ContentBoxBody {}
