
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Ecom DevOps</h1>
        <p>Hi... Discover Our Products</p>
      </header>

      <main className="products">
        {loading && <p>Loading products...</p>}

        {error && <p>{error}</p>}

        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={
                {
                  1: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
                  2: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
                  3: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
                  4: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'
                }[product.id]
              }
              alt={product.name}
            />

            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <strong>${product.price}</strong>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;

