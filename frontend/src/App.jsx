import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Grid, Button, TextField } from '@mui/material';
import axios from 'axios';

// Configure axios base URL to point to the Gateway (via Vite proxy)
const api = axios.create({
  baseURL: '/api' // This will be proxied to http://localhost:8080 by Vite
});

function App() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: 0 });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleCreateProduct = async () => {
    try {
      await api.post('/products', newProduct);
      setNewProduct({ name: '', description: '', price: 0 });
      fetchProducts(); // Refresh list (cache should be evicted)
    } catch (error) {
      console.error('Error creating product:', error);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Electronic Store
        </Typography>

        <Paper sx={{ p: 2, mb: 4 }}>
            <Typography variant="h5" gutterBottom>Add Product</Typography>
            <Box component="form" sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                    label="Name"
                    variant="outlined"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                />
                <TextField
                    label="Description"
                    variant="outlined"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                />
                <TextField
                    label="Price"
                    variant="outlined"
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                />
                <Button variant="contained" onClick={handleCreateProduct}>Create</Button>
            </Box>
        </Paper>

        <Typography variant="h5" gutterBottom>Products</Typography>
        <Grid container spacing={2}>
            {products.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6">{product.name}</Typography>
                        <Typography color="textSecondary">{product.description}</Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>${product.price}</Typography>
                    </Paper>
                </Grid>
            ))}
        </Grid>
      </Box>
    </Container>
  );
}

export default App;
