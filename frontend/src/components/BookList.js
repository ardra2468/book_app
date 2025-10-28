import React, { useState, useEffect, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Box,
  Typography,
  CircularProgress,
  Chip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import { deleteBook, getBooks } from '../services/api';
import EditBookModal from './EditBookModal';
import DeleteConfirmationDialog from './DeleteConfirmationDialog';

const BookList = ({ books, setBooks, loading, onUpdate }) => {
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('');
  
  // Get unique genres for filter options
  const uniqueGenres = [...new Set(books.map(book => book.genre))];

  const fetchBooks = useCallback(async () => {
    try {
      const response = await getBooks();
      setBooks(response);
    } catch (error) {
      toast.error('Error fetching books!');
    }
  }, [setBooks]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setOpenEditModal(true);
  };

  const handleDeleteClick = (book) => {
    setSelectedBook(book);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteBook(selectedBook._id);
      setBooks(books.filter(book => book._id !== selectedBook._id));
      toast.success('Book deleted successfully!');
      onUpdate(); // Refresh the book list
    } catch (error) {
      toast.error(error.message || 'Error deleting book!');
    }
    setOpenDeleteDialog(false);
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = filterGenre ? book.genre.toLowerCase() === filterGenre.toLowerCase() : true;
    return matchesSearch && matchesGenre;
  });

  const outOfStockCount = books.filter(book => book.stock === 0).length;

  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            Total Books: {books.length} | Out of Stock: {outOfStockCount}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            label="Search by Title or Author"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ flexGrow: 1, minWidth: '200px' }}
          />
          <TextField
            label="Filter by Genre"
            variant="outlined"
            size="small"
            value={filterGenre}
            onChange={(e) => setFilterGenre(e.target.value)}
            select
            SelectProps={{
              native: true,
            }}
            sx={{ minWidth: '150px' }}
          >
            <option value="">All Genres</option>
            {uniqueGenres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </TextField>
        </Box>
      </Box>
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Author</TableCell>
                <TableCell>Genre</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Published Year</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBooks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No books found
                  </TableCell>
                </TableRow>
              ) : (
                filteredBooks.map((book) => (
                  <TableRow key={book._id}>
                    <TableCell>{book.title}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell>
                      <Chip label={book.genre} size="small" />
                    </TableCell>
                    <TableCell>${book.price}</TableCell>
                    <TableCell>
                      <Chip 
                        label={book.stock}
                        color={book.stock === 0 ? 'error' : book.stock < 5 ? 'warning' : 'success'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{book.publishedYear}</TableCell>
                    <TableCell>
                      <IconButton onClick={() => handleEditClick(book)} color="primary" size="small">
                        <EditIcon />
                      </IconButton>
                      <IconButton onClick={() => handleDeleteClick(book)} color="error" size="small">
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      <EditBookModal
        open={openEditModal}
        handleClose={() => setOpenEditModal(false)}
        book={selectedBook}
        setBooks={setBooks}
        onSuccess={onUpdate}
      />

      <DeleteConfirmationDialog
        open={openDeleteDialog}
        handleClose={() => setOpenDeleteDialog(false)}
        handleConfirm={handleDeleteConfirm}
      />
      </>
      )}
    </Box>
  );
};

export default BookList;