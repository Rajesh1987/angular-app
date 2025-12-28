import { Component, inject } from '@angular/core';
import { SharedDataService } from './shared-data.service'; 

@Component({
  selector: 'app-component-a',
  standalone: true,
  template: `
    <h3>Component A</h3>
    <button (click)="send()">Send Data</button>
  `
})
export class ComponentA {
  private shared = inject(SharedDataService);

  send() {
    this.shared.setMessage('Hello from Component A');
  }
}
