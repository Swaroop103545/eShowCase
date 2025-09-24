import axios from 'axios';
import { Product } from '../types';

const BASE = 'https://fakestoreapi.com';

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await axios.get<Product[]>(`${BASE}/products`);
  return res.data;
};

export const fetchProductById = async (id: number): Promise<Product> => {
  const res = await axios.get<Product>(`${BASE}/products/${id}`);
  return res.data;
};

export const fetchCategories = async (): Promise<string[]> => {
  const res = await axios.get<string[]>(`${BASE}/products/categories`);
  return res.data;
};

export const fetchProductsByCategory = async (category: string): Promise<Product[]> => {
  const res = await axios.get<Product[]>(`${BASE}/products/category/${encodeURIComponent(category)}`);
  return res.data;
};