import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ComponentA } from './component-a.component';
import { ComponentB } from './component-b.component';
import { CommonModule } from '@angular/common';
import { ProductService } from './services/product-service';

@Component({    
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive, 
    ReactiveFormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //protected readonly title = signal('angular-21-tutorial');

  constructor(private productService: ProductService) {}

  products: any[] = [];
  users: User[] = [];
  
  ngOnInit() {
     this.productService.getProducts().subscribe((data) => {
      console.log('Products:', data);
      this.products = data as any[];
      });

      this.productService.getUsers().subscribe((data: User[]) => {  
        console.log('Users:', data);
        this.users = data;
      });
  }
  
  today = new Date();
  count = 0
  val = 11;
  name = 'Angular 21'
  
  items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'] 
  students = [
    {name: 'Student 1', age: 20},
    {name: 'Student 2', age: 21},
    {name: 'Student 3', age: 22},
    {name: 'Student 4', age: 23},
    {name: 'Student 5', age: 24},
  ]


  handleCounter(val : string) {
    if (val === 'inc') {
      this.count++
    } else if (val === 'dec') {
      this.count--
    } else {
      this.count = 0
    } 
  }

  userName = 'Test User'

  getUserName(event: Event) {
    this.userName = (event.target as HTMLInputElement).value
  }

  setUserName() {
    this.userName = 'Test User'
  }

  // Signal to hold shared data
  private messageSignal = signal<string>('Initial Message');

  // Expose as readonly signal
  message = this.messageSignal.asReadonly();

  // Update method
  setMessage(value: string) {
    this.messageSignal.set(value);
  }

  firstName = new FormControl('Angular 21',[Validators.required, Validators.pattern('^[a-zA-Z]+$')]);
  middleName = new FormControl('Tutorial'); 
  lastName = new FormControl('Angular 21'); 

  submitForm() {  
    alert('Form Submitted')
  }

  getFullName() {
    return this.firstName.value + ' ' + this.middleName.value  + ' ' + this.lastName.value;
  }
}