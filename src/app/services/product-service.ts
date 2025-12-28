import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}    
  
  getProducts() {
    const url = 'https://fakestoreapi.com/products';
    return this.http.get(url); 

    } 

  getUsers() {
    const url = 'http://localhost:3000/users';
    return this.http.get<User[]>(url);
  }

  saveUser(user: User): Observable<User> {
    const url = 'http://localhost:3000/users';
    return this.http.post<User>(url, user);
  }
} 