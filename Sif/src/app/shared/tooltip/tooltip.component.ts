import { Component, OnInit, input } from '@angular/core';

export type Position = 'left' | 'right' | 'top' | 'bottom' | 'topLeft';

@Component({
    selector: 'app-tooltip',
    templateUrl: './tooltip.component.html',
    styleUrls: ['./tooltip.component.scss']
})
export class TooltipComponent implements OnInit {

  public readonly position = input<Position>('bottom');

  public readonly triggerElement = input<HTMLElement>(undefined);

  public isShown = false;

  

  ngOnInit() {
    this.triggerElement().addEventListener('mouseover', () => {
      this.isShown = true;
    })

    this.triggerElement().addEventListener('mouseleave', () => {
      this.isShown = false;
    })
  }

}
