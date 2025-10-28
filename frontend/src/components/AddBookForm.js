import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Paper,
  Grid,
  InputAdornment,
  Fade,
  MenuItem,
  CircularProgress
} from '@mui/material';
import { toast } from 'react-toastify';
import { createBook } from '../services/api';
import LibraryAddIcon from '@mui/icons-material/LibraryAdd';

const AddBookForm = ({ setBooks }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
    publishedYear: ''
  });
  const [errors, setErrors] = useState({});

  const genres = [
    'Fiction',
    'Non-Fiction',
    'Science Fiction',
    'Mystery',
    'Romance',
    'Fantasy',
    'Biography',
    'History',
    'Technology',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    const processedValue = type === 'number' ? (value === '' ? '' : Number(value)) : value;
    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));
    // Clear error when field is edited
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.author.trim()) newErrors.author = 'Author is required';
    if (!formData.genre) newErrors.genre = 'Genre is required';
    if (!formData.price) newErrors.price = 'Price is required';
    if (formData.price < 0) newErrors.price = 'Price cannot be negative';
    if (!formData.stock) newErrors.stock = 'Stock is required';
    if (formData.stock < 0) newErrors.stock = 'Stock cannot be negative';
    if (formData.publishedYear) {
      const year = Number(formData.publishedYear);
      if (year < 1800 || year > new Date().getFullYear()) {
        newErrors.publishedYear = 'Invalid publication year';
      }
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please fix the errors in the form');
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      // Convert string values to appropriate types
      const bookData = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        publishedYear: formData.publishedYear ? Number(formData.publishedYear) : null
      };

      const response = await createBook(bookData);
      setBooks(prevBooks => [...prevBooks, response]);
      
      // Reset form
      setFormData({
        title: '',
        author: '',
        genre: '',
        price: '',
        stock: '',
        publishedYear: ''
      });
      
      toast.success('Book added successfully! 📚');
    } catch (error) {
      console.error('Error adding book:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Error adding book!';
      toast.error(errorMessage);

      // Handle validation errors from backend
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <Container maxWidth="sm">
      <Fade in={true}>
        <Paper 
          elevation={3} 
          sx={{ 
            p: 4, 
            mt: 3, 
            borderRadius: 2,
            background: 'linear-gradient(to right bottom, #ffffff, #fafafa)'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <LibraryAddIcon sx={{ mr: 2, color: 'primary.main', fontSize: 30 }} />
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Add New Book
            </Typography>
          </Box>
          <Box 
            component="form" 
            onSubmit={handleSubmit} 
            sx={{ mt: 2 }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  error={!!errors.title}
                  helperText={errors.title}
                  disabled={loading}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Author"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  error={!!errors.author}
                  helperText={errors.author}
                  disabled={loading}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Genre"
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  error={!!errors.genre}
                  helperText={errors.genre}
                  disabled={loading}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                >
                  {genres.map((genre) => (
                    <MenuItem key={genre} value={genre}>
                      {genre}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Price"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  error={!!errors.price}
                  helperText={errors.price}
                  disabled={loading}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    inputProps: { min: 0, step: 0.01 }
                  }}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Stock"
                  name="stock"
                  type="number"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  error={!!errors.stock}
                  helperText={errors.stock}
                  disabled={loading}
                  InputProps={{
                    inputProps: { min: 0 }
                  }}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Published Year"
                  name="publishedYear"
                  type="number"
                  value={formData.publishedYear}
                  onChange={handleChange}
                  variant="outlined"
                  error={!!errors.publishedYear}
                  helperText={errors.publishedYear}
                  disabled={loading}
                  InputProps={{
                    inputProps: { 
                      min: 1800,
                      max: currentYear
                    }
                  }}
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <LibraryAddIcon />}
                  sx={{
                    mt: 2,
                    height: 48,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #1976D2 30%, #00BCD4 90%)',
                    }
                  }}
                >
                  {loading ? 'Adding Book...' : 'Add Book'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Fade>
    </Container>
  );
};

export default AddBookForm;