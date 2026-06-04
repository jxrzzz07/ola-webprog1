import { useEffect, useMemo, useState } from 'react';


import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

import { DataGrid } from '@mui/x-data-grid';

import {
  createArticle,
  deleteArticle,
  fetchDashboardArticles,
  updateArticle,
} from '../../services/ArticleService';

const emptyForm = {
  title: '',
  slug: '',
  preview: '',
  paragraphs: '',
  author: 'MJ Lifting Club',
  status: 'active',
};

const makeSlug = (text) =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const DashArticleListPage = () => {
  const [articles, setArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [open, setOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const loadArticles = async () => {
    try {
      setError('');

      const { data } = await fetchDashboardArticles();

      setArticles(
        data.map((article) => ({
          id: article._id,
          ...article,
        }))
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load articles.');
    }
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const filteredArticles = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesSearch =
        keyword === '' ||
        article.title?.toLowerCase().includes(keyword) ||
        article.slug?.toLowerCase().includes(keyword) ||
        article.preview?.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === 'all' || article.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [articles, searchTerm, statusFilter]);

  const handleOpenAdd = () => {
    setEditingArticle(null);
    setForm(emptyForm);
    setError('');
    setOpen(true);
  };

  const handleOpenEdit = (article) => {
    setEditingArticle(article);
    setForm({
      title: article.title || '',
      slug: article.slug || '',
      preview: article.preview || '',
      paragraphs: Array.isArray(article.paragraphs)
        ? article.paragraphs.join('\n')
        : '',
      author: article.author || 'MJ Lifting Club',
      status: article.status || 'active',
    });
    setError('');
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingArticle(null);
    setForm(emptyForm);
    setError('');
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;

    setForm((current) => {
      const next = {
        ...current,
        [field]: value,
      };

      if (field === 'title' && !editingArticle) {
        next.slug = makeSlug(value);
      }

      return next;
    });
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.preview.trim()) {
      setError('Title and preview are required.');
      return;
    }

    try {
      const payload = {
        ...form,
        slug: makeSlug(form.slug || form.title),
        paragraphs: form.paragraphs
          .split('\n')
          .map((item) => item.trim())
          .filter(Boolean),
      };

      if (editingArticle) {
        await updateArticle(editingArticle.id, payload);
      } else {
        await createArticle(payload);
      }

      await loadArticles();
      handleClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save article.');
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this article?');

    if (!confirmed) return;

    try {
      await deleteArticle(id);
      await loadArticles();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete article.');
    }
  };

  const columns = [
    {
      field: 'title',
      headerName: 'Title',
      flex: 1.3,
      minWidth: 250,
    },
    {
      field: 'slug',
      headerName: 'Slug',
      flex: 1,
      minWidth: 220,
    },
    {
      field: 'preview',
      headerName: 'Preview',
      flex: 1.6,
      minWidth: 320,
    },
{
  field: 'actions',
  headerName: 'Actions',
  width: 240,
  headerAlign: 'center',
  align: 'center',
  sortable: false,
  renderCell: (params) => (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        justifyContent="center"
      >
        <Button
          size="small"
          variant="outlined"
          onClick={() => handleOpenEdit(params.row)}
          sx={{
            borderRadius: '8px',
            fontWeight: 900,
            borderColor: '#18181b',
            color: '#18181b',
            minWidth: 70,
          }}
        >
          Edit
        </Button>

        <Button
          size="small"
          variant="contained"
          color="error"
          startIcon={<DeleteRoundedIcon />}
          onClick={() => handleDelete(params.row.id)}
          sx={{
            borderRadius: '8px',
            fontWeight: 900,
            minWidth: 95,
          }}
        >
          Delete
        </Button>
      </Stack>
    </Box>
  ),
},
  ];

  return (
    <Box sx={{ width: '100%' }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        gap={2}
        sx={{ mb: 3, width: '100%' }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 950 }}>
            Articles
          </Typography>

          <Typography sx={{ color: '#71717a', mt: 0.8 }}>
            Manage dashboard articles. Active articles appear on the public
            Article List page.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={handleOpenAdd}
          sx={{
            ml: { xs: 0, sm: 'auto' },
            backgroundColor: '#18181b',
            borderRadius: '10px',
            px: 3,
            py: 1.2,
            fontWeight: 900,
            boxShadow: '4px 4px 0 #71717a',
            '&:hover': {
              backgroundColor: '#27272a',
            },
          }}
        >
          Add Article
        </Button>
      </Stack>

      {error && (
        <Box
          sx={{
            mb: 2,
            border: '2px solid #dc2626',
            borderRadius: '10px',
            backgroundColor: '#fee2e2',
            color: '#991b1b',
            p: 2,
            fontWeight: 900,
          }}
        >
          {error}
        </Box>
      )}

      <Card
        elevation={0}
        sx={{
          border: '2px solid #18181b',
          borderRadius: '14px',
          overflow: 'hidden',
          boxShadow: '6px 6px 0 #18181b',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                md: '2fr 1fr',
              },
              gap: 2,
              mb: 3,
            }}
          >
            <TextField
              label="Search articles"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by title, slug, or preview"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon />
                  </InputAdornment>
                ),
              }}
            />

            <FormControl>
              <InputLabel>Status</InputLabel>
              <Select
                label="Status"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ width: '100%', minHeight: 620 }}>
            <DataGrid
              rows={filteredArticles}
              columns={columns}
              rowHeight={72}
              columnHeaderHeight={58}
              pageSizeOptions={[5, 10]}
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 5,
                  },
                },
              }}
              disableRowSelectionOnClick
              sx={{
                width: '100%',
                minHeight: 620,
                border: '2px solid #e4e4e7',
                borderRadius: '10px',
                overflow: 'hidden',
                '& .MuiDataGrid-columnHeaderTitle': {
                  fontWeight: 950,
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontWeight: 950 }}>
          {editingArticle ? 'Edit Article' : 'Add Article'}
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Title"
              value={form.title}
              onChange={handleChange('title')}
              required
            />

            <TextField
              label="Slug"
              value={form.slug}
              onChange={handleChange('slug')}
              helperText="Example: strength-training-basics"
              required
            />

            <TextField
              label="Preview"
              value={form.preview}
              onChange={handleChange('preview')}
              multiline
              minRows={2}
              required
            />

            <TextField
              label="Paragraphs"
              value={form.paragraphs}
              onChange={handleChange('paragraphs')}
              multiline
              minRows={5}
              helperText="Put each paragraph on a new line."
            />

            <TextField
              label="Author"
              value={form.author}
              onChange={handleChange('author')}
            />

            <FormControl>
              <InputLabel>Status</InputLabel>
              <Select
                label="Status"
                value={form.status}
                onChange={handleChange('status')}
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} sx={{ color: '#18181b', fontWeight: 900 }}>
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSave}
            sx={{
              backgroundColor: '#18181b',
              borderRadius: '8px',
              fontWeight: 900,
              '&:hover': {
                backgroundColor: '#27272a',
              },
            }}
          >
            {editingArticle ? 'Save Changes' : 'Add Article'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DashArticleListPage;