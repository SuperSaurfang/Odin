import { Component, OnInit, input } from '@angular/core';

export type Position = 'left' | 'right' | 'top' | 'bottom' | 'topLeft';

@Component({
    selector: 'app-tooltip',
    templateUrl: './tooltip.component.html',
    styleUrls: ['./tooltip.component.scss']
})
export class TooltipComponent implements OnInit {

  public readonly position = input<Position>('bottom');

  public readonly triggerElement = input<HTMLElement | undefined>(undefined);

  public isShown = false;

  

  ngOnInit() {
    const triggerElement = this.triggerElement();
    if (!triggerElement) {
      return;
    }
    triggerElement.addEventListener('mouseover', () => {
      this.isShown = true;
    })

    triggerElement.addEventListener('mouseleave', () => {
      this.isShown = false;
    })
  }

}
