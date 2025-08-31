// import { Injectable, NotFoundException } from '@nestjs/common';
// import { CreateProductDTO } from './dto/product.dto';

// export interface Iproduct {
//   id: number;
//   name: string;
//   description: string;
//   price: number;
//   stock: number;
//   imgUrl: string;
// }

// @Injectable()
// export class ProductsRepository {
//   products: Iproduct[] = [
//     {
//       id: 1,
//       name: 'Olive Green Bracelet',
//       description:
//         'Elegante pulsera de cristales en tono verde oliva, perfecta para añadir un toque de color natural a cualquier atuendo. Ideal para uso diario o como accesorio sofisticado.',
//       price: 40,
//       stock: 100,
//       imgUrl:
//         'https://www.vadavas.com/cdn/shop/files/Friendship-Crystal-Olive-Green-Bracelet-12680.jpg?v=1704399636&width=1800',
//     },

//     {
//       id: 2,
//       name: 'Friendship Crystal Metallic Ocean Blue Bracelet',
//       description:
//         'Pulsera de amistad con cristales que capturan la esencia del océano en un deslumbrante tono azul metálico. Un accesorio vibrante y significativo para celebrar la conexión.',
//       price: 45,
//       stock: 20,
//       imgUrl:
//         'https://www.vadavas.com/cdn/shop/files/Friendship-Crystal-Metallic-Blue-Bracelet-12670.jpg?v=1704415065&width=1800',
//     },
//   ];
//   identificador: number = 3;

//   getProducts(): Iproduct[] {
//     return this.products;
//   }

//   getProductById(id: number): Iproduct | undefined {
//     const product = this.products.find((product) => product.id === id);
//     if (!product) {
//       throw new NotFoundException(`Producto con ID ${id} no encontrado.`);
//     }
//     return product;
//   }

//   createProduct(productData: CreateProductDTO): Iproduct {
//     const newProduct: Iproduct = {
//       id: this.identificador++,
//       ...productData,
//     };
//     this.products.push(newProduct);
//     return newProduct;
//   }

//   updateProduct(id: number, productData: Partial<Iproduct>): Iproduct {
//     const productIndex = this.products.findIndex(
//       (product) => product.id === id,
//     );

//     if (productIndex === -1) {
//       throw new NotFoundException(
//         `Producto con ID ${id} no encontrado para actualizar.`,
//       );
//     }

//     this.products[productIndex] = {
//       ...this.products[productIndex],
//       ...productData,
//     };

//     return this.products[productIndex];
//   }

//   deleteProduct(id: number): Iproduct {
//     const productIndex = this.products.findIndex(
//       (product) => product.id === id,
//     );

//     if (productIndex === -1) {
//       throw new NotFoundException(
//         `Producto con ID ${id} no encontrado para eliminar.`,
//       );
//     }

//     const deletedProduct = this.products[productIndex];
//     this.products.splice(productIndex, 1);
//     return deletedProduct;
//   }
// }
