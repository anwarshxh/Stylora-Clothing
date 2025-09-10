import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Api {
  async getClothingProductsCombined() {
    const categories = [
      'womens-dresses',
      'tops',
      'mens-shirts',
      'womens-shoes',
      'mens-shoes',
      'womens-bags',
      'womens-watches',
      'mens-watches',
      'sunglasses',
      'womens-jewellery',
      'beauty',

    ];
    const results = await Promise.all(
      categories.map(cat =>
        fetch(`https://dummyjson.com/products/category/${cat}`).then(res => res.json())
      )
    );
    return results.flatMap(r => r.products);
  }

  async getProduct(id: string) {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    return await res.json();
  }


}


