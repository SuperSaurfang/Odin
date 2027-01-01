import { Injectable, signal } from '@angular/core';
import { fromEvent } from 'rxjs';

export interface Position {
  scrollY: number,
  scrollX: number,
}


@Injectable()
export class WindowsScrollService {

  private readonly position = signal<Position>({ scrollY: 0, scrollX: 0 });

  constructor() {
    fromEvent(window, 'scroll').subscribe(() => {
      this.position.set(this.getPosition());
    });
  }

  public scrolled() {
    return this.position.asReadonly();
  }

  getPosition(): Position {
    return {
      scrollY: window.scrollY,
      scrollX: window.scrollX
    }
  }

}
