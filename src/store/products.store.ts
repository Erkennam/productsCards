import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type Product, type CreateProductResponse } from '../types/product.types';
import { getProducts, getProductById } from '../services/products.service';

interface ProductsState {
  favorites: string[];
  products: Product[];
  loading: boolean;
  error: string | null;

  toggleFavorite: (id: string) => void;
  includeInFavorites: (id: string) => boolean;

  fetchProducts: (page?: number) => Promise<void>;
  fetchProductById: (id: string) => Promise<Product | null>;
  addProduct: (data: CreateProductResponse) => void;
  deleteProduct: (id: string) => void;
}

export const useProductsStore = create<ProductsState>()(
  persist(
    (set, get) => ({
      favorites: [],
      products: [],
      page: 1,
      loading: false,
      error: null,

      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((el) => el !== id)
            : [...state.favorites, id],
        })),

      includeInFavorites: (id) => {
        return get().favorites.includes(id);
      },

      fetchProducts: async () => {
        set({ loading: true, error: null });
        try {
          const products = await getProducts();
          set({
            products,
            loading: false,
          });
        } catch (err: unknown) {
          if (err instanceof Error) {
            set({
              error: err.message || 'Ошибка загрузки',
              loading: false,
            });
          }
        }
      },

      fetchProductById: async (id: string) => {
        set({ loading: true, error: null });

        try {
          const product = await getProductById(id);
          set({ loading: false });
          return product;
        } catch (err: unknown) {
          if (err instanceof Error) {
            set({
              error: err.message || 'Ошибка загрузки',
              loading: false,
            });
          }
          return null;
        }
      },

      addProduct: (data: CreateProductResponse) => {
        const newProduct: Product = {
          id: (get().products.length + 1).toString(),
          ...data,
        };

        set((state) => ({
          products: [...state.products, newProduct],
        }));
      },

      deleteProduct: (id: string) => {
        set((state) => ({
          products: state.products.filter((el) => el.id !== id),
          favorites: state.favorites.filter((el) => el !== id),
        }));
      },
    }),
    {
      name: 'products-storage', 
    }
  )
);