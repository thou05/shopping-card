// import { Component } from '@angular/core';
//
// @Component({
//   selector: 'app-home',
//   standalone: true,
//   imports: [],
//   templateUrl: './home.component.html',
//   styleUrl: './home.component.css'
// })
// export class HomeComponent {
//
// }


import { CommonModule, NgIf } from '@angular/common';
import { Component, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BlogService } from '../../services/BlogService';
import { ProductItemComponent } from '../shared/product-item/product-item.component';
import { ProductItems } from '../shared/types/product-item';
import { filter, map, Observable, Subscription } from 'rxjs';
// import { Store } from '@ngrx/store';
// import { AppState } from '../store/app.state';
// import { setBlogList } from '../store/BlogStore/blog.action';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet, ProductItemComponent, NgIf],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy {
  nameBtn = 'Click Me!';

  clickMessage = '';

  bindingMessage = '';

  isVisible = true;

  getBlogApi: Subscription;

  products: ProductItems[] = [

  ];

  // blogs$: Observable<ProductItems[]>;

  constructor(private blogService: BlogService) {
    console.log('Initalize Component');
    this.getBlogApi = new Subscription();
  }

  // ngOnInit(): void {
  //   this.getBlogApi = this.blogService.getBlogs().pipe(
  //       map(({ data }) =>
  //         data.map((item: any) => {
  //             return {
  //               ...item,
  //               name: item.title,
  //               price: Number(item.body),
  //               image: 'assets/images/samba-og.webp',
  //             };
  //           })
  //           .filter((product) => product.price > 300000)
  //       )
  //     )
  //
  // }

  ngOnInit(): void {
    this.getBlogApi = this.blogService.getBlogs().subscribe(({ data }) => {
      this.products = data.map((item: any) => {
        return {
          ...item,
          name: item.title,
          price: Number(item.body),
          image: 'assets/images/pepe.jpg',
        };
      });
    });
  }

  ngOnDestroy(): void {
    if (this.getBlogApi) {
      this.getBlogApi.unsubscribe();
      console.log('getBlogApi unsubscribed');
    }
  }

  handleClickMe(): void {
    this.clickMessage = 'Click Me Hello World';
  }

  handleDelete = (id: number) => {
    this.blogService.deleteBlog(id).subscribe(({ data }: any) => {
      if (data == 1) {
        this.products = this.products.filter((item) => item.id !== id);
      }
    });
  };

  handleChangeVisible = () => {
    this.isVisible = false;
  };

  updateField(): void {
    console.log('Hello world');
  }
}
