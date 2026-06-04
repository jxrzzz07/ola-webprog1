import { useEffect, useMemo, useState } from 'react';

import {
  Avatar,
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
  Switch,
  TextField,
  Typography,
} from '@mui/material';

import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

import { DataGrid } from '@mui/x-data-grid';

import {
  createUser,
  deleteUser,
  fetchUsers,
  updateUser,
} from '../../services/UserService';

const roles = ['admin', 'editor', 'viewer'];
const genders = ['male', 'female', 'other'];

const emptyForm = {
  firstName: '',
  lastName: '',
  age: '',
  gender: 'male',
  contactNumber: '',
  email: '',
  role: 'editor',
  username: '',
  password: '',
  address: '',
  isActive: true,
};

const labelize = (value) =>
  value ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : '';

const getInitials = (firstName, lastName) =>
  `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase();

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [open, setOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [pageError, setPageError] = useState('');

  const loadUsers = async () => {
    try {
      setPageError('');

      const { data } = await fetchUsers();

      setUsers(
        data.map((user) => ({
          id: user._id,
          ...user,
        }))
      );
    } catch (error) {
      setPageError(error.response?.data?.message || 'Failed to load users.');
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        keyword === '' ||
        user.firstName?.toLowerCase().includes(keyword) ||
        user.lastName?.toLowerCase().includes(keyword) ||
        user.email?.toLowerCase().includes(keyword) ||
        user.username?.toLowerCase().includes(keyword);

      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesGender =
        genderFilter === 'all' || user.gender === genderFilter;

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && user.isActive) ||
        (statusFilter === 'inactive' && !user.isActive);

      return matchesSearch && matchesRole && matchesGender && matchesStatus;
    });
  }, [users, searchTerm, roleFilter, genderFilter, statusFilter]);

  const validateForm = () => {
    const nextErrors = {};

    if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (!form.email.trim()) nextErrors.email = 'Email is required.';

    if (!form.username.trim()) {
      nextErrors.username = 'Username is required.';
    } else if (form.username.includes(' ')) {
      nextErrors.username = 'Username must not contain spaces.';
    }

    if (!editingUser || form.password) {
      if (!form.password.trim()) {
        nextErrors.password = 'Password is required.';
      } else if (form.password.length < 8) {
        nextErrors.password = 'Password must be at least 8 characters.';
      }
    }

    if (!/^\d{11}$/.test(form.contactNumber)) {
      nextErrors.contactNumber = 'Contact number must be exactly 11 digits.';
    }

    if (!/^\d+$/.test(form.age)) {
      nextErrors.age = 'Age must be a number only.';
    }

    if (!form.address.trim()) nextErrors.address = 'Address is required.';

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleOpenAdd = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setErrors({});
    setOpen(true);
  };

  const handleOpenEdit = (user) => {
    setEditingUser(user);
    setForm({
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      age: user.age || '',
      gender: user.gender || 'male',
      contactNumber: user.contactNumber || '',
      email: user.email || '',
      role: user.role || 'editor',
      username: user.username || '',
      password: '',
      address: user.address || '',
      isActive: Boolean(user.isActive),
    });
    setErrors({});
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingUser(null);
    setForm(emptyForm);
    setErrors({});
  };

  const handleChange = (field) => (event) => {
    const value =
      field === 'isActive' ? event.target.checked : event.target.value;

    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: '',
    }));
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      const payload = { ...form };

      if (editingUser && !payload.password) {
        delete payload.password;
      }

      if (editingUser) {
        await updateUser(editingUser.id, payload);
      } else {
        await createUser(payload);
      }

      await loadUsers();
      handleClose();
    } catch (error) {
      setPageError(error.response?.data?.message || 'Failed to save user.');
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this user?');

    if (!confirmed) return;

    try {
      await deleteUser(id);
      await loadUsers();
    } catch (error) {
      setPageError(error.response?.data?.message || 'Failed to delete user.');
    }
  };

  const handleToggleStatus = async (user) => {
    try {
      await updateUser(user.id, {
        isActive: !user.isActive,
      });

      await loadUsers();
    } catch (error) {
      setPageError(error.response?.data?.message || 'Failed to update status.');
    }
  };

  const columns = [
    {
      field: 'fullName',
      headerName: 'Full Name',
      flex: 1.5,
      minWidth: 280,
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => (
        <Box
          sx={{
            height: '100%',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{ width: 230, justifyContent: 'flex-start' }}
          >
            <Avatar
              sx={{
                width: 42,
                height: 42,
                backgroundColor: '#18181b',
                fontSize: 13,
                fontWeight: 950,
                flexShrink: 0,
              }}
            >
              {getInitials(params.row.firstName, params.row.lastName)}
            </Avatar>

            <Box sx={{ minWidth: 0, textAlign: 'left' }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 950,
                  lineHeight: 1.2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {params.row.firstName} {params.row.lastName}
              </Typography>

              <Typography
                variant="caption"
                sx={{ color: '#71717a', display: 'block', mt: 0.5 }}
              >
                @{params.row.username}
              </Typography>
            </Box>
          </Stack>
        </Box>
      ),
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1.3,
      minWidth: 230,
    },
    {
      field: 'role',
      headerName: 'Role',
      width: 130,
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => (
        <Chip
          label={labelize(params.value)}
          size="small"
          color={
            params.value === 'admin'
              ? 'secondary'
              : params.value === 'editor'
                ? 'primary'
                : 'default'
          }
          sx={{ fontWeight: 800 }}
        />
      ),
    },
    {
      field: 'gender',
      headerName: 'Gender',
      width: 130,
      headerAlign: 'center',
      align: 'center',
      valueFormatter: (value) => labelize(value),
    },
    {
      field: 'isActive',
      headerName: 'Status',
      width: 130,
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => (
        <Chip
          label={params.value ? 'Active' : 'Inactive'}
          size="small"
          color={params.value ? 'success' : 'default'}
          sx={{ fontWeight: 800 }}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 290,
      headerAlign: 'center',
      align: 'center',
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            variant="outlined"
            onClick={() => handleOpenEdit(params.row)}
            sx={{
              borderRadius: '8px',
              fontWeight: 900,
              borderColor: '#18181b',
              color: '#18181b',
            }}
          >
            Edit
          </Button>

          <Button
            size="small"
            variant="contained"
            color={params.row.isActive ? 'warning' : 'success'}
            onClick={() => handleToggleStatus(params.row)}
            sx={{ borderRadius: '8px', fontWeight: 900 }}
          >
            {params.row.isActive ? 'Deactivate' : 'Activate'}
          </Button>

          <Button
            size="small"
            variant="contained"
            color="error"
            startIcon={<DeleteRoundedIcon />}
            onClick={() => handleDelete(params.row.id)}
            sx={{ borderRadius: '8px', fontWeight: 900 }}
          >
            Delete
          </Button>
        </Stack>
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
            Users
          </Typography>

          <Typography sx={{ color: '#71717a', mt: 0.8 }}>
            Search, filter, add, and manage users from MongoDB.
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
          Add User
        </Button>
      </Stack>

      {pageError && (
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
          {pageError}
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
                md: '2fr repeat(3, 1fr)',
              },
              gap: 2,
              mb: 3,
            }}
          >
            <TextField
              label="Search users"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by name, email, or username"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon />
                  </InputAdornment>
                ),
              }}
            />

            <FormControl>
              <InputLabel>Role</InputLabel>
              <Select
                label="Role"
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
              >
                <MenuItem value="all">All Roles</MenuItem>
                {roles.map((role) => (
                  <MenuItem key={role} value={role}>
                    {labelize(role)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl>
              <InputLabel>Gender</InputLabel>
              <Select
                label="Gender"
                value={genderFilter}
                onChange={(event) => setGenderFilter(event.target.value)}
              >
                <MenuItem value="all">All Genders</MenuItem>
                {genders.map((gender) => (
                  <MenuItem key={gender} value={gender}>
                    {labelize(gender)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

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

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1.5}
            sx={{ mb: 2.5 }}
          >
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 950 }}>
                Registered Users
              </Typography>

              <Typography variant="body2" sx={{ color: '#71717a' }}>
                Showing {filteredUsers.length} out of {users.length} users.
              </Typography>
            </Box>

            <Chip
              label={`${filteredUsers.length} Result${
                filteredUsers.length === 1 ? '' : 's'
              }`}
              sx={{
                border: '2px solid #18181b',
                backgroundColor: '#ffffff',
                fontWeight: 950,
              }}
            />
          </Stack>

          <Box sx={{ width: '100%', minHeight: 650 }}>
            <DataGrid
              rows={filteredUsers}
              columns={columns}
              rowHeight={72}
              columnHeaderHeight={58}
              pageSizeOptions={[5, 8]}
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
                minHeight: 650,
                border: '2px solid #e4e4e7',
                borderRadius: '10px',
                overflow: 'hidden',
                '& .MuiDataGrid-columnHeaderTitle': {
                  fontWeight: 950,
                },
                '& .MuiDataGrid-cell': {
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: 14,
                  outline: 'none',
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle sx={{ fontWeight: 950 }}>
          {editingUser ? 'Edit User' : 'Add User'}
        </DialogTitle>

        <DialogContent dividers>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
              },
              gap: 2,
              pt: 1,
            }}
          >
            <TextField
              label="First Name"
              value={form.firstName}
              onChange={handleChange('firstName')}
              error={Boolean(errors.firstName)}
              helperText={errors.firstName}
            />

            <TextField
              label="Last Name"
              value={form.lastName}
              onChange={handleChange('lastName')}
              error={Boolean(errors.lastName)}
              helperText={errors.lastName}
            />

            <TextField
              label="Age"
              value={form.age}
              onChange={handleChange('age')}
              error={Boolean(errors.age)}
              helperText={errors.age}
            />

            <FormControl>
              <InputLabel>Gender</InputLabel>
              <Select
                label="Gender"
                value={form.gender}
                onChange={handleChange('gender')}
              >
                {genders.map((gender) => (
                  <MenuItem key={gender} value={gender}>
                    {labelize(gender)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Contact Number"
              value={form.contactNumber}
              onChange={handleChange('contactNumber')}
              error={Boolean(errors.contactNumber)}
              helperText={errors.contactNumber || 'Must be exactly 11 digits'}
            />

            <TextField
              label="Email"
              value={form.email}
              onChange={handleChange('email')}
              error={Boolean(errors.email)}
              helperText={errors.email}
            />

            <FormControl>
              <InputLabel>Role</InputLabel>
              <Select
                label="Role"
                value={form.role}
                onChange={handleChange('role')}
              >
                {roles.map((role) => (
                  <MenuItem key={role} value={role}>
                    {labelize(role)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="Username"
              value={form.username}
              onChange={handleChange('username')}
              error={Boolean(errors.username)}
              helperText={errors.username || 'Username must not contain spaces'}
            />

            <TextField
              label="Password"
              type="password"
              value={form.password}
              onChange={handleChange('password')}
              error={Boolean(errors.password)}
              helperText={
                editingUser
                  ? errors.password || 'Leave blank to keep current password'
                  : errors.password || 'Password must be at least 8 characters'
              }
            />

            <TextField
              label="Address"
              value={form.address}
              onChange={handleChange('address')}
              error={Boolean(errors.address)}
              helperText={errors.address}
            />

            <Stack direction="row" alignItems="center" spacing={1}>
              <Switch
                checked={form.isActive}
                onChange={handleChange('isActive')}
              />

              <Typography fontWeight={800}>
                {form.isActive ? 'Active user' : 'Inactive user'}
              </Typography>
            </Stack>
          </Box>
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
            {editingUser ? 'Save Changes' : 'Add User'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UsersPage;