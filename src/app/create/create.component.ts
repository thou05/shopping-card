import { Component } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {BlogService} from '../../services/BlogService';
import {NgIf} from '@angular/common';
import {BlogItem} from '../shared/types/product-item';
import {Router} from '@angular/router';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css', '../app.component.css'],
})
export class CreateComponent {
  product = new FormGroup({
      name: new FormControl(''),
      price: new FormControl(''),
    })

  get name(){
    return this.product.get('name');
  }

  get price(){
    return this.product.get('price');
  }

  constructor(private blocService: BlogService, private router: Router) {
  }

  handleAddCart(){
    if(this.name?.hasError('required') || this.name?.hasError('required')){
      console.log("error");
      return;
    }

    const blogItem: BlogItem = {
      id: Math.random(),
      title: String(this.name?.value),
      body: String(this.price?.value),
      author: 'mario',
    };
    this.blocService.postBlog(blogItem).subscribe(({ data }: any) => {
      if (data.id) {
        this.router.navigate(['/']);
      }
    });

    console.log(this.name?.value);
    console.log(this.price?.value);
  }
}
