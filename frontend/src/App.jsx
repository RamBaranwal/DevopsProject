import { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

// Using relative path for API calls assuming Nginx proxy or similar, 
// but for local dev this will be an absolute URL if needed.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/products';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', stock: '', category: '' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(API_URL);
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, {
        name: form.name,
        price: Number(form.price),
        stock: Number(form.stock),
        category: form.category || 'General' // ensuring default category since it's required
      });
      setForm({ name: '', price: '', stock: '', category: '' });
      fetchProducts();
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Modern Inventory Dashboard</h1>
      </header>

      <div className="main-content">
        <div className="card">
          <h2>Add New Product</h2>
          <form onSubmit={handleAddProduct} className="add-form">
            <input 
              type="text" 
              name="name" 
              placeholder="Product Name" 
              value={form.name} 
              onChange={handleInputChange} 
              required 
            />
            <input 
              type="number" 
              name="price" 
              placeholder="Price" 
              value={form.price} 
              onChange={handleInputChange} 
              required 
            />
            <input 
              type="number" 
              name="stock" 
              placeholder="Stock Quantity" 
              value={form.stock} 
              onChange={handleInputChange} 
              required 
            />
            <input 
              type="text" 
              name="category" 
              placeholder="Category" 
              value={form.category} 
              onChange={handleInputChange} 
              required 
            />
            <button type="submit" className="btn-primary">Add Product</button>
          </form>
        </div>

        <div className="card">
          <h2>Inventory Overview</h2>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center">No products found. Add some!</td>
                  </tr>
                ) : (
                  products.map(product => (
                    <tr key={product._id}>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>${product.price}</td>
                      <td>{product.stock}</td>
                      <td>
                        <button 
                          onClick={() => handleDeleteProduct(product._id)} 
                          className="btn-danger"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
