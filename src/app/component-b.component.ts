import { Component, inject } from '@angular/core';
import { SharedDataService } from './shared-data.service';

@Component({
  selector: 'app-component-b',
  standalone: true,
  template: `
    <h3>Component B</h3>
    <p>Received: {{ message() }}</p>
  `
})
export class ComponentB {
  private shared = inject(SharedDataService);

  // Directly bind the signal
  message = this.shared.message;
}
