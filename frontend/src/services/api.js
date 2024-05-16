import axios from 'axios';

const API_URL = 'http://localhost:3000';

export const api = axios.create({ baseURL: API_URL });



export const getProducts = async () => {
    try {
        const response = await api.get('/products');
        return response.data;
        
    } catch (error) {
        console.error('Error fetching products', error);
        
    }
};



export const searchProducts = async (name) => {
  try {
    const response = await axios.get('products/search?name=${name}`');
    return response.data;
  } catch (error) {
    console.error('Error searching for products:', error);
    throw error;
  }
};


export const createProduct = async (product) => {
    try {
        const response = await api.post('/products', product);
        return response.data;
    } catch (error) {
        console.error('Error creating product:', error);
        throw error;
    }


}
export const updateProduct = async (id, product) => {
    try {
        const response = await api.put(`/products/${id}`, product);
        return response.data;
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
}


export const deleteProduct = async (id) => {
    try {
        const response = await api.delete(`/products/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
}


export const login = async (params) => {
    try {
        const response = await api.post('/api/login', params);
        return response.data;
    } catch (error) {
        console.error('Error logging in:', error);
        throw error;
    }
}


export const register = async (info) => {
    try {
        const response = await api.post('/register', info);
        return response.data;
    } catch (error) {
        console.error('Error registering:', error);
        throw error;
    }
}



export const getOrders = async (info) => {
    try {
        const response = await api.get('/order',info);
        return response.data;
    } catch (error) {
        console.error('Error fetching orders:', error);
        throw error;
    }
}

export const updateOrder = async ( order) => {
    try {
        const response = await api.put('/order',order);
        return response.data;
    } catch (error) {
        console.error('Error updating order:', error);
        throw error;
    }
}





