import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Avatar,
  IconButton,
  Stack,
  Paper,
  Button,
  alpha,
  Dialog,
  DialogContent,
  DialogTitle,
} from '@mui/material';

import {
  School,
  Group,
  Analytics,
  Psychology,
  Timeline,
  GitHub,
  Language,
  LinkedIn,
  Email,
  Verified,
  Visibility,
  Close,
} from '@mui/icons-material';

import Plot from 'react-plotly.js';
import sureshAvatar from '../assets/images/pp_suresh.png';

// ================= COLORS =================
const NOVIA_RED = '#C4161C';
const NOVIA_RED_DARK = '#8F1115';
const GOOGLE_BLUE = '#4285F4';

// ================= DASHBOARD =================
const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const [activeCert, setActiveCert] = useState(null);

  const googleCertificates = [
    {
      id: 1,
      title: 'Foundations of Project Management',
      year: '2021',
      pdf: '/certificates/foundation.pdf',
      verify: 'https://coursera.org/verify/QRQRGTLYNDNE',
    },
    {
      id: 2,
      title: 'Project Initiation',
      year: '2021',
      pdf: '/certificates/initiation.pdf',
      verify: 'https://coursera.org/verify/BUUFJLYPCD6J',
    },
    {
      id: 3,
      title: 'Agile Project Management',
      year: '2021',
      pdf: '/certificates/agile.pdf',
      verify: 'https://coursera.org/verify/7SMBDNAX4LK5',
    },
    {
      id: 4,
      title: 'Project Execution',
      year: '2021',
      pdf: '/certificates/execution.pdf',
      verify: 'https://coursera.org/verify/PQS6DLWHZXCH',
    },
    {
      id: 5,
      title: 'Capstone Project',
      year: '2021',
      pdf: '/certificates/capstone.pdf',
      verify: 'https://coursera.org/verify/BQR6N3TWQXFP',
    },
  ];

  const features = [
    { title: 'Interactive Learning', icon: <School />, desc: 'Hands-on requirement engineering concepts.' },
    { title: 'Visualization Tools', icon: <Analytics />, desc: 'Flowcharts, diagrams, and traceability.' },
    { title: 'Methodology Simulator', icon: <Psychology />, desc: 'Agile, Waterfall, and hybrid approaches.' },
    { title: 'Case Studies', icon: <Timeline />, desc: 'Real-world project examples.' },
    { title: 'Collaboration Practice', icon: <Group />, desc: 'Stakeholder analysis and workshop simulation.' },
  ];

  const openPreview = (cert) => {
    setActiveCert(cert);
    setOpen(true);
  };

  const closePreview = () => {
    setOpen(false);
    setActiveCert(null);
  };

  return (
    <Box sx={{ backgroundColor: '#F8FAFC', py: 8 }}>
      <Container maxWidth="lg">

        {/* ================= PROFILE OVERVIEW ================= */}
        <Paper
          sx={{
            p: 6,
            mb: 8,
            borderRadius: 4,
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
          }}
        >
          <Typography
            variant="h3"
            fontWeight={800}
            mb={2}
            sx={{ borderLeft: `6px solid ${NOVIA_RED}`, pl: 2 }}
          >
            Profile Overview
          </Typography>

          <Typography
            sx={{ maxWidth: 760, color: 'text.secondary', mb: 4 }}
          >
            Background and competencies relevant to the design and development of ReqStudio.
          </Typography>

          <Grid container spacing={4}>

            {/* LEFT: PROFILE SUMMARY */}
            <Grid item xs={12} md={4}>
              <Avatar
                src={sureshAvatar}
                alt="Suresh Lama"
                sx={{
                  width: 120,
                  height: 120,
                  mb: 2,
                  backgroundColor: NOVIA_RED,
                }}
              />

              <Typography variant="h5" fontWeight={700}>
                Suresh Lama
              </Typography>

              <Typography variant="body2" color="text.secondary" mb={2}>
                Software Developer · AI Engineer · Project Management Certified
              </Typography>

              <Stack direction="row" spacing={1}>
                <Button
                  size="small"
                  startIcon={<Language />}
                  href="https://sureshlama.com.np/"
                  target="_blank"
                >
                  Portfolio
                </Button>

                <Button
                  size="small"
                  startIcon={<GitHub />}
                  href="https://github.com/Tokol/"
                  target="_blank"
                >
                  GitHub
                </Button>
              </Stack>
            </Grid>

            {/* RIGHT: RADAR CHART */}
            <Grid item xs={12} md={8}>
              <Card elevation={0} sx={{ border: '1px solid #E5E7EB', height: '100%' }}>
                <CardContent sx={{ height: '100%' }}>
                  <Typography variant="h6" fontWeight={600} mb={2}>
                    Competency Radar Chart
                  </Typography>

                  <Plot
                    data={[
                      {
                        type: 'scatterpolar',
                        r: [85, 90, 75, 70, 80],
                        theta: ['Software Dev', 'AI Engineering', 'Project Mgmt', 'Intelligent Systems<br />@Novia UAS', 'Education Tools'],
                        fill: 'toself',
                        fillcolor: `${NOVIA_RED}40`,
                        line: {
                          color: NOVIA_RED,
                          width: 2
                        },
                        marker: {
                          color: NOVIA_RED,
                          size: 6
                        },
                        name: 'Skill Level',
                        hovertemplate: '%{theta}: %{r}%<extra></extra>'
                      }
                    ]}
                    layout={{
                      polar: {
                        radialaxis: {
                          visible: true,
                          range: [0, 100],
                          tickvals: [0, 25, 50, 75, 100],
                          ticktext: ['0', '25', '50', '75', '100%'],
                          tickfont: { size: 10 },
                          gridcolor: '#E5E7EB',
                          linecolor: '#E5E7EB'
                        },
                        angularaxis: {
                          gridcolor: '#E5E7EB',
                          linecolor: '#E5E7EB',
                          tickfont: { size: 11 }
                        },
                        bgcolor: '#F8FAFC'
                      },
                      showlegend: false,
                      margin: { t: 30, r: 80, b: 30, l: 80 },
                      height: 300,
                      paper_bgcolor: 'transparent',
                      plot_bgcolor: 'transparent'
                    }}
                    config={{
                      displayModeBar: false,
                      responsive: true
                    }}
                    style={{ width: '100%', height: '100%' }}
                  />

                  <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid #E5E7EB' }}>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Areas of Expertise:</strong> Visual representation of core competencies on a 0-100% scale.
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

          </Grid>
        </Paper>

        {/* ================= CERTIFICATES ================= */}
        <Paper sx={{ p: 6, mb: 8, borderRadius: 4, fontFamily: '"Roboto", Arial, sans-serif' }}>
          <Typography
            variant="h3"
            fontWeight={800}
            mb={1}
            sx={{ borderLeft: `6px solid ${NOVIA_RED}`, pl: 2 }}
          >
            Verified Google Project Management Certificates
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={4}>
            Certificates issued by Google through Coursera. Click to preview.
          </Typography>

          <Grid container spacing={3}>
            {googleCertificates.map((c) => (
              <Grid item xs={12} sm={6} md={4} key={c.id}>
                <Card
                  elevation={0}
                  sx={{
                    border: '1px solid #E5E7EB',
                    borderRadius: 3,
                    cursor: 'pointer',
                    '&:hover': {
                      borderColor: NOVIA_RED,
                    },
                  }}
                  onClick={() => openPreview(c)}
                >
                  {/* PDF PREVIEW */}
                  <Box
                    sx={{
                      height: 180,
                      borderBottom: '1px solid #E5E7EB',
                      backgroundColor: '#F3F4F6',
                    }}
                  >
                    <iframe
                      src={`${c.pdf}#page=1`}
                      title={c.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                        pointerEvents: 'none',
                      }}
                    />
                  </Box>

                  <CardContent>
                    <Typography fontWeight={500}>
                      {c.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" mb={2}>
                      Google · Coursera · {c.year}
                    </Typography>

                    <Stack direction="row" spacing={1}>
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        onClick={(e) => {
                          e.stopPropagation();
                          openPreview(c);
                        }}
                      >
                        Preview
                      </Button>

                      <Button
                        size="small"
                        startIcon={<Verified />}
                        href={c.verify}
                        target="_blank"
                        sx={{ color: GOOGLE_BLUE }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        Verify
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* ================= PREVIEW MODAL ================= */}
        <Dialog open={open} onClose={closePreview} maxWidth="md" fullWidth>
          <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
            {activeCert?.title}
            <IconButton onClick={closePreview}>
              <Close />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers>
            {activeCert && (
              <iframe
                src={activeCert.pdf}
                title={activeCert.title}
                style={{ width: '100%', height: '70vh', border: 'none' }}
              />
            )}
          </DialogContent>
        </Dialog>

        {/* ================= SOLUTION ================= */}
        <Paper sx={{ p: 6, mb: 8, borderRadius: 4 }}>
          <Typography
            variant="h3"
            fontWeight={800}
            mb={3}
            sx={{ borderLeft: `6px solid ${NOVIA_RED}`, pl: 2 }}
          >
            ReqStudio
          </Typography>

          <Typography sx={{ maxWidth: 760, color: 'text.secondary', mb: 5 }}>
            ReqStudio is an educational platform designed to help students and professionals
            understand what to build before focusing on how to build it.
          </Typography>

          <Grid container spacing={3}>
            {features.map((f, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    border: '1px solid #E5E7EB',
                    borderRadius: 3,
                    '&:hover': {
                      borderColor: NOVIA_RED,
                      boxShadow: `0 10px 30px ${alpha(NOVIA_RED, 0.15)}`,
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ color: NOVIA_RED, mb: 1 }}>{f.icon}</Box>
                    <Typography variant="h6" fontWeight={600}>
                      {f.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {f.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>

        {/* ================= FOOTER ================= */}
        <Paper
          sx={{
            p: 6,
            borderRadius: 4,
            textAlign: 'center',
            color: 'white',
            background: `linear-gradient(135deg, ${NOVIA_RED}, ${NOVIA_RED_DARK})`,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 'bold',
              fontSize: { xs: '1.4rem', md: '1.8rem' },
              lineHeight: 1.2,
              color: 'white',
            }}
            mb={2}
          >
            Academic Project · Novia UAS
          </Typography>

          <Typography sx={{ opacity: 0.9 }}>
            ReqStudio is an educational tool developed to demonstrate
            requirement engineering concepts in practice.
          </Typography>
        </Paper>

      </Container>
    </Box>
  );
};

export default Dashboard;
