import { useRef } from 'react';

import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';

import PrintRoundedIcon from '@mui/icons-material/PrintRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';

import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';

const cardStyles = {
  border: '2px solid #18181b',
  borderRadius: '14px',
  height: '100%',
  minHeight: 430,
  boxShadow: '6px 6px 0 #18181b',
};

const ReportsPage = () => {
  const reportRef = useRef(null);

  const handlePrintReport = () => {
    const printContent = reportRef.current;

    if (!printContent) {
      return;
    }

    const printWindow = window.open('', '_blank', 'width=1200,height=900');

    if (!printWindow) {
      return;
    }

    const styleMarkup = Array.from(
      document.querySelectorAll('style, link[rel="stylesheet"]')
    )
      .map((node) => node.outerHTML)
      .join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>MJ Lifting Club Reports</title>
          ${styleMarkup}
          <style>
            @page {
              size: A4;
              margin: 14mm;
            }

            * {
              box-sizing: border-box;
            }

            body {
              margin: 0;
              font-family: Arial, sans-serif;
              color: #18181b;
              background: #ffffff;
            }

            .print-wrapper {
              padding: 24px;
            }

            .print-header {
              margin-bottom: 24px;
              border-bottom: 2px solid #18181b;
              padding-bottom: 16px;
            }

            .print-header h1 {
              margin: 0;
              font-size: 28px;
              font-weight: 900;
            }

            .print-header p {
              margin: 8px 0 0;
              color: #52525b;
              font-size: 14px;
            }

            .no-print {
              display: none !important;
            }

            .MuiCard-root {
              box-shadow: none !important;
              break-inside: avoid;
              page-break-inside: avoid;
            }
          </style>
        </head>

        <body>
          <div class="print-wrapper">
            <div class="print-header">
              <h1>MJ Lifting Club Reports Summary</h1>
              <p>
                Printable report for monthly member growth, program distribution,
                and workout completion performance.
              </p>
            </div>

            ${printContent.innerHTML}
          </div>

          <script>
            window.onload = function () {
              setTimeout(function () {
                window.focus();
                window.print();
              }, 600);
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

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
      Reports
    </Typography>

    <Typography sx={{ color: '#71717a', mt: 0.8 }}>
      Visual reports for member performance, workout completion, and
      program engagement.
    </Typography>
  </Box>

  <Button
    variant="contained"
    startIcon={<PrintRoundedIcon />}
    onClick={handlePrintReport}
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
    Print Report
  </Button>
</Stack>

      <Box ref={reportRef}>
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

        <Stack
          className="no-print"
          direction="row"
          alignItems="center"
          gap={1}
          sx={{
            mt: 3,
            color: '#71717a',
            fontSize: 14,
          }}
        >
          <DownloadRoundedIcon fontSize="small" />
          <Typography variant="body2">
            Click Print Report, then choose “Save as PDF” if you want a PDF copy.
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
};

export default ReportsPage;