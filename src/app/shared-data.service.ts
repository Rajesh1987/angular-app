import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedDataService {
  // Signal to hold shared data
  private messageSignal = signal<string>('Initial Message');

  // Expose as readonly signal
  message = this.messageSignal.asReadonly();

  // Update method
  setMessage(value: string) {
    this.messageSignal.set(value);
  }
}
