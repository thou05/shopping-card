// import { Component } from '@angular/core';
//
// @Component({
//   selector: 'app-detail',
//   standalone: true,
//   imports: [],
//   templateUrl: './detail.component.html',
//   styleUrl: './detail.component.css'
// })
// export class DetailComponent {
//
// }

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { BlogService } from '../../services/BlogService';
import { ProductItems } from '../shared/types/product-item';
import { CurrencyPipe } from '../shared/pipes/CurrencyPipe.pipe';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [RouterOutlet, CurrencyPipe, NgIf],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css',
})
export class DetailComponent implements OnInit {
  id = '';
  productItem: ProductItems = {
    id: 0,
    image: '',
    name: '',
    price: 0,
  };

  constructor(private route: ActivatedRoute, private blogService: BlogService) {
    this.id = String(route.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    this.blogService.detailBlog(+this.id).subscribe(({ data }: any) => {
      this.productItem.id = data.id;
      (this.productItem.image = 'assets/images/pepe.jpg'),
        (this.productItem.name = data.title);
      this.productItem.price = data.body;
    });
  }
}
