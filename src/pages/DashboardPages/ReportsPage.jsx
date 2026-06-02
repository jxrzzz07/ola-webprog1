import {
  Box,
  Card,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';

import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';

const cardStyles = {
  border: '2px solid #18181b',
  borderRadius: 3,
  height: '100%',
  minHeight: 430,
  boxShadow: '6px 6px 0 #18181b',
};

const ReportsPage = () => {
  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 950 }}>
          Reports
        </Typography>
        <Typography sx={{ color: '#71717a', mt: 0.8 }}>
          Visual reports for member performance, workout completion, and program
          engagement.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            lg: '1.1fr 0.9fr',
          },
          gap: 3,
          alignItems: 'stretch',
        }}
      >
        <Card elevation={0} sx={cardStyles}>
          <CardContent sx={{ height: '100%', p: 3 }}>
            <Stack spacing={0.5} sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 950 }}>
                Monthly Member Growth
              </Typography>
              <Typography variant="body2" sx={{ color: '#71717a' }}>
                New and returning members per month.
              </Typography>
            </Stack>

            <Box sx={{ width: '100%', height: 330 }}>
              <LineChart
                height={330}
                margin={{ top: 35, right: 35, bottom: 40, left: 45 }}
                xAxis={[
                  {
                    scaleType: 'point',
                    data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                  },
                ]}
                series={[
                  {
                    data: [40, 48, 57, 70, 92, 128],
                    label: 'Active Members',
                  },
                  {
                    data: [12, 18, 20, 27, 33, 46],
                    label: 'New Members',
                  },
                ]}
              />
            </Box>
          </CardContent>
        </Card>

        <Card elevation={0} sx={cardStyles}>
          <CardContent sx={{ height: '100%', p: 3 }}>
            <Stack spacing={0.5} sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 950 }}>
                Program Distribution
              </Typography>
              <Typography variant="body2" sx={{ color: '#71717a' }}>
                Members grouped by selected fitness goal.
              </Typography>
            </Stack>

            <Box sx={{ width: '100%', height: 330 }}>
              <PieChart
                height={330}
                margin={{ top: 20, right: 120, bottom: 20, left: 20 }}
                series={[
                  {
                    data: [
                      { id: 0, value: 42, label: 'Muscle Gain' },
                      { id: 1, value: 30, label: 'Fat Loss' },
                      { id: 2, value: 20, label: 'Strength' },
                      { id: 3, value: 8, label: 'Mobility' },
                    ],
                    innerRadius: 50,
                    outerRadius: 115,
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

        <Card
          elevation={0}
          sx={{
            ...cardStyles,
            gridColumn: {
              xs: 'auto',
              lg: '1 / -1',
            },
            minHeight: 470,
          }}
        >
          <CardContent sx={{ height: '100%', p: 3 }}>
            <Stack spacing={0.5} sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 950 }}>
                Workout Completion Report
              </Typography>
              <Typography variant="body2" sx={{ color: '#71717a' }}>
                Comparison of assigned workouts and completed workouts.
              </Typography>
            </Stack>

            <Box sx={{ width: '100%', height: 370 }}>
              <BarChart
                height={370}
                margin={{ top: 35, right: 35, bottom: 50, left: 55 }}
                xAxis={[
                  {
                    scaleType: 'band',
                    data: [
                      'Chest',
                      'Back',
                      'Legs',
                      'Shoulders',
                      'Arms',
                      'Core',
                      'Cardio',
                    ],
                  },
                ]}
                series={[
                  {
                    data: [56, 48, 62, 38, 44, 30, 52],
                    label: 'Assigned',
                  },
                  {
                    data: [49, 42, 55, 34, 39, 26, 47],
                    label: 'Completed',
                  },
                ]}
              />
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default ReportsPage;