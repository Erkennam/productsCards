export interface Product {
    id: string,
    title: string,
    brand: string,
    category: string,
    description: string,
    price: number,
    images: string[],
}

export type CreateProductForm = Omit<Product, "id"> & {
    images: FileList;
}

export type CreateProductResponse = Omit<Product, "id">;