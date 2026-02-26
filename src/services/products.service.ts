import { apiClient } from '../api/client';

export const getProducts = async (page: number)=>{
    try{
        const resp = await apiClient.get(`/products`);
        return resp.data;
    } catch (err) {
        throw new Error('ошибка получения данных')
    }
}

export const getProductById = async (id: string)=>{
    try{
        const resp = await apiClient.get(`/products/${id}`);
        return resp.data;
    } catch {
        throw new Error('ошибка получения данных')
    }
}
