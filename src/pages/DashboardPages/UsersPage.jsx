import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from '@mui/material';

import { DataGrid } from '@mui/x-data-grid';

const rows = [
  {
    id: 1,
    name: 'Mark Joriz Ola',
    email: 'mjorizola@example.com',
    role: 'Admin',
    membership: 'Owner',
    goal: 'Strength',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Josh Ramirez',
    email: 'josh.ramirez@example.com',
    role: 'Coach',
    membership: 'Staff',
    goal: 'Hypertrophy',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Aira Santos',
    email: 'aira.santos@example.com',
    role: 'Member',
    membership: 'Premium',
    goal: 'Weight Loss',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Carlo Reyes',
    email: 'carlo.reyes@example.com',
    role: 'Member',
    membership: 'Basic',
    goal: 'Muscle Gain',
    status: 'Review',
  },
  {
    id: 5,
    name: 'Mika Flores',
    email: 'mika.flores@example.com',
    role: 'Member',
    membership: 'Premium',
    goal: 'Endurance',
    status: 'Active',
  },
  {
    id: 6,
    name: 'Lance Cruz',
    email: 'lance.cruz@example.com',
    role: 'Member',
    membership: 'Basic',
    goal: 'Powerlifting',
    status: 'Pending',
  },
  {
    id: 7,
    name: 'Bianca Dela Cruz',
    email: 'bianca.delacruz@example.com',
    role: 'Member',
    membership: 'Premium',
    goal: 'Cardio',
    status: 'Active',
  },
  {
    id: 8,
    name: 'Renz Villanueva',
    email: 'renz.villanueva@example.com',
    role: 'Coach',
    membership: 'Staff',
    goal: 'Strength',
    status: 'Active',
  },
];

const getInitials = (name) =>
  name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('');

const columns = [
  {
    field: 'name',
    headerName: 'User',
    flex: 1.4,
    minWidth: 300,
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
          sx={{
            width: 220,
            justifyContent: 'flex-start',
          }}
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
            {getInitials(params.value)}
          </Avatar>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 950,
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                textAlign: 'left',
              }}
            >
              {params.value}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                color: '#71717a',
                lineHeight: 1.2,
                display: 'block',
                mt: 0.5,
                textAlign: 'left',
              }}
            >
              ID #{params.row.id}
            </Typography>
          </Box>
        </Stack>
      </Box>
    ),
  },
  {
    field: 'email',
    headerName: 'Email',
    flex: 1.2,
    minWidth: 230,
  },
  {
    field: 'role',
    headerName: 'Role',
    width: 140,
    headerAlign: 'center',
    align: 'center',
    renderCell: (params) => (
      <Chip
        label={params.value}
        size="small"
        color={
          params.value === 'Admin'
            ? 'secondary'
            : params.value === 'Coach'
              ? 'primary'
              : 'default'
        }
        sx={{ fontWeight: 800 }}
      />
    ),
  },
  {
    field: 'membership',
    headerName: 'Membership',
    width: 150,
    headerAlign: 'center',
    align: 'center',
  },
  {
    field: 'goal',
    headerName: 'Fitness Goal',
    width: 170,
    headerAlign: 'center',
    align: 'center',
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 140,
    headerAlign: 'center',
    align: 'center',
    renderCell: (params) => (
      <Chip
        label={params.value}
        size="small"
        color={
          params.value === 'Active'
            ? 'success'
            : params.value === 'Review'
              ? 'warning'
              : 'default'
        }
        sx={{ fontWeight: 800 }}
      />
    ),
  },
];

const UsersPage = () => {
  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 950 }}>
          Users
        </Typography>

        <Typography sx={{ color: '#71717a', mt: 0.8 }}>
          User list for MJ Lifting Club members, coaches, and administrators.
        </Typography>
      </Box>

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
                Sample user data prepared for the next activity.
              </Typography>
            </Box>

            <Chip
              label={`${rows.length} Users`}
              sx={{
                border: '2px solid #18181b',
                backgroundColor: '#ffffff',
                fontWeight: 950,
              }}
            />
          </Stack>

          <Box sx={{ width: '100%', minHeight: 710 }}>
            <DataGrid
              rows={rows}
              columns={columns}
              rowHeight={72}
              columnHeaderHeight={58}
              pageSizeOptions={[8]}
              initialState={{
                pagination: {
                  paginationModel: {
                    pageSize: 8,
                  },
                },
              }}
              disableRowSelectionOnClick
              sx={{
                width: '100%',
                minHeight: 710,
                border: '2px solid #e4e4e7',
                borderRadius: '10px',
                overflow: 'hidden',

                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: '#f4f4f5',
                },

                '& .MuiDataGrid-columnHeaderTitle': {
                  fontWeight: 950,
                },

                '& .MuiDataGrid-cell': {
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: 14,
                  outline: 'none',
                },

                '& .MuiDataGrid-row': {
                  maxHeight: '72px !important',
                  minHeight: '72px !important',
                },

                '& .MuiDataGrid-footerContainer': {
                  minHeight: 58,
                },
              }}
            />
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default UsersPage;