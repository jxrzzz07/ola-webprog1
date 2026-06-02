import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';

import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';

import { BarChart } from '@mui/x-charts/BarChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { DataGrid } from '@mui/x-data-grid';

const summaryCards = [
  {
    title: 'Active Members',
    value: '128',
    note: '+12 new members this month',
    icon: <GroupsRoundedIcon />,
  },
  {
    title: 'Workout Plans',
    value: '36',
    note: 'Updated training programs',
    icon: <FitnessCenterRoundedIcon />,
  },
  {
    title: 'Class Attendance',
    value: '84%',
    note: '+8% attendance improvement',
    icon: <EventAvailableRoundedIcon />,
  },
  {
    title: 'Progress Rate',
    value: '91%',
    note: 'Strong member consistency',
    icon: <TrendingUpRoundedIcon />,
  },
];

const rows = [
  {
    id: 1,
    member: 'Josh Ramirez',
    plan: 'Strength Program',
    status: 'Active',
    progress: 92,
  },
  {
    id: 2,
    member: 'Aira Santos',
    plan: 'Weight Loss Plan',
    status: 'Active',
    progress: 78,
  },
  {
    id: 3,
    member: 'Carlo Reyes',
    plan: 'Muscle Gain Plan',
    status: 'Review',
    progress: 64,
  },
  {
    id: 4,
    member: 'Mika Flores',
    plan: 'Beginner Routine',
    status: 'Active',
    progress: 88,
  },
  {
    id: 5,
    member: 'Lance Cruz',
    plan: 'Powerlifting Basics',
    status: 'Pending',
    progress: 52,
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
    field: 'member',
    headerName: 'Member',
    flex: 1.2,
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
            width: 230,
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
              {params.value}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                display: 'block',
                color: '#71717a',
                mt: 0.5,
              }}
            >
              Member ID #{params.row.id}
            </Typography>
          </Box>
        </Stack>
      </Box>
    ),
  },
  {
    field: 'plan',
    headerName: 'Workout Plan',
    flex: 1.1,
    minWidth: 210,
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
  {
    field: 'progress',
    headerName: 'Progress',
    flex: 1,
    minWidth: 220,
    renderCell: (params) => (
      <Box sx={{ width: '100%' }}>
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.8 }}>
          <Typography variant="caption" sx={{ fontWeight: 900 }}>
            {params.value}%
          </Typography>
        </Stack>

        <LinearProgress
          variant="determinate"
          value={params.value}
          sx={{
            height: 9,
            borderRadius: '999px',
            backgroundColor: '#e4e4e7',
            '& .MuiLinearProgress-bar': {
              borderRadius: '999px',
              backgroundColor: '#18181b',
            },
          }}
        />
      </Box>
    ),
  },
];

const cardStyle = {
  border: '2px solid #18181b',
  borderRadius: '14px',
  height: '100%',
  boxShadow: '6px 6px 0 #18181b',
};

const DashboardPage = () => {
  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 950 }}>
          Dashboard
        </Typography>

        <Typography sx={{ color: '#71717a', mt: 0.8 }}>
          Overview of MJ Lifting Club members, workout plans, attendance, and
          training progress.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            xl: 'repeat(4, 1fr)',
          },
          gap: 3,
          mb: 3,
        }}
      >
        {summaryCards.map((card) => (
          <Card elevation={0} sx={cardStyle} key={card.title}>
            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: '10px',
                    display: 'grid',
                    placeItems: 'center',
                    backgroundColor: '#18181b',
                    color: '#ffffff',
                    flexShrink: 0,
                  }}
                >
                  {card.icon}
                </Box>

                <Box>
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#71717a',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                    }}
                  >
                    {card.title}
                  </Typography>

                  <Typography variant="h4" sx={{ fontWeight: 950 }}>
                    {card.value}
                  </Typography>
                </Box>
              </Stack>

              <Typography sx={{ mt: 2, color: '#52525b', fontSize: 14 }}>
                {card.note}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            lg: '1.3fr 0.7fr',
          },
          gap: 3,
          mb: 3,
          alignItems: 'stretch',
        }}
      >
        <Card elevation={0} sx={{ ...cardStyle, minHeight: 430 }}>
          <CardContent sx={{ p: 3, height: '100%' }}>
            <Stack spacing={0.5} sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 950 }}>
                Weekly Check-ins
              </Typography>

              <Typography variant="body2" sx={{ color: '#71717a' }}>
                Comparison of gym check-ins and completed workouts.
              </Typography>
            </Stack>

            <Box sx={{ width: '100%', height: 330 }}>
              <BarChart
                height={330}
                margin={{ top: 35, right: 35, bottom: 45, left: 55 }}
                xAxis={[
                  {
                    scaleType: 'band',
                    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                  },
                ]}
                series={[
                  {
                    data: [18, 24, 21, 30, 34, 42, 39],
                    label: 'Gym Check-ins',
                  },
                  {
                    data: [10, 14, 12, 19, 21, 25, 23],
                    label: 'Completed Workouts',
                  },
                ]}
              />
            </Box>
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ ...cardStyle, minHeight: 430 }}>
          <CardContent sx={{ p: 3, height: '100%' }}>
            <Stack spacing={0.5} sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 950 }}>
                Training Focus
              </Typography>

              <Typography variant="body2" sx={{ color: '#71717a' }}>
                Member training categories.
              </Typography>
            </Stack>

            <Box sx={{ width: '100%', height: 330 }}>
              <PieChart
                height={330}
                margin={{ top: 20, right: 120, bottom: 20, left: 20 }}
                series={[
                  {
                    data: [
                      { id: 0, value: 35, label: 'Strength' },
                      { id: 1, value: 25, label: 'Cardio' },
                      { id: 2, value: 22, label: 'Hypertrophy' },
                      { id: 3, value: 18, label: 'Mobility' },
                    ],
                    innerRadius: 50,
                    outerRadius: 110,
                    paddingAngle: 4,
                    cornerRadius: 6,
                  },
                ]}
                slotProps={{
                  legend: {
                    direction: 'column',
                    position: {
                      vertical: 'middle',
                      horizontal: 'right',
                    },
                  },
                }}
              />
            </Box>
          </CardContent>
        </Card>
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
                Member Progress Overview
              </Typography>

              <Typography variant="body2" sx={{ color: '#71717a' }}>
                Sample member progress data for the MJ Lifting Club dashboard.
              </Typography>
            </Box>

            <Chip
              label={`${rows.length} Records`}
              sx={{
                border: '2px solid #18181b',
                backgroundColor: '#ffffff',
                fontWeight: 950,
              }}
            />
          </Stack>

          <Box sx={{ width: '100%', minHeight: 480 }}>
            <DataGrid
              rows={rows}
              columns={columns}
              rowHeight={72}
              columnHeaderHeight={58}
              pageSizeOptions={[5]}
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
                minHeight: 480,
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

export default DashboardPage;