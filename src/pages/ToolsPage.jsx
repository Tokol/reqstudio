import React, { useMemo, useState } from 'react';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Stack,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Divider,
  LinearProgress,
  Alert,
  Container
} from '@mui/material';
import { ArrowForwardIos } from '@mui/icons-material';

const priorityOptions = [
  { label: "Won't Have", value: "Won't Have" },
  { label: 'Could Have', value: 'Could Have' },
  { label: 'Should Have', value: 'Should Have' },
  { label: 'Must Have', value: 'Must Have' }
];
const releaseOptions = ['Release 1 (MVP)', 'Release 2', 'Release 3', 'Future Improvements'];
const lifecycleSteps = [
  { label: 'Discovery', detail: 'Stakeholder context' },
  { label: 'Prioritization', detail: 'MoSCoW / Value' },
  { label: 'Approval', detail: 'Stakeholder sign-off' },
  { label: 'Delivery', detail: 'Sprint execution' }
];

const initialRequirements = [
  {
    id: 'REQ-FT-001',
    title: 'User Authentication',
    description: 'Allow users to authenticate using email and password',
    type: 'Functional',
    priority: 'Must Have',
    valueScore: 9,
    effortScore: 3,
    status: 'Approved'
    ,
    owner: 'Product Owner',
    dueDate: '2026-02-15',
    releaseStage: 'Release 1 (MVP)'
  },
  {
    id: 'REQ-FT-002',
    title: 'Dark Mode Toggle',
    description: 'Provide a dark/light mode toggle for the application',
    type: 'Functional',
    priority: 'Should Have',
    valueScore: 7,
    effortScore: 2,
    status: 'In Progress'
    ,
    owner: 'UX Lead',
    dueDate: '2026-02-28',
    releaseStage: 'Release 2'
  },
  {
    id: 'REQ-NFR-001',
    title: 'Page Load Performance',
    description: 'Load pages within 2 seconds for 95% of users',
    type: 'Non-Functional',
    priority: 'Must Have',
    valueScore: 8,
    effortScore: 6,
    status: 'Draft'
    ,
    owner: 'Ops Team',
    dueDate: '2026-03-15',
    releaseStage: 'Release 1 (MVP)'
  }
];

const smartCriteria = [
  { name: 'Specific', question: 'Is the requirement clear and actionable?' },
  { name: 'Measurable', question: 'Can success be measured or tested?' },
  { name: 'Achievable', question: 'Is it realistic with current resources?' },
  { name: 'Relevant', question: 'Does it align with business goals?' },
  { name: 'Time-bound', question: 'Is there a timeframe attached?' }
];

const initialChangeRequests = [
  {
    id: 'CR-001',
    title: 'Scope clarification for dashboard',
    requester: 'J. Doe',
    type: 'Clarification',
    priority: 'Medium',
    status: 'Submitted',
    affectedRequirement: 'REQ-FT-002',
    description: 'Clarify KPI list for the dashboard report',
    justification: 'Avoid rework that would delay sprint delivery'
  }
];

const ToolsPage = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [requirements, setRequirements] = useState(initialRequirements);
  const [requirementForm, setRequirementForm] = useState({
    id: 'REQ-',
    title: '',
    type: 'Functional',
    priority: 'Should Have',
    valueScore: 7,
    effortScore: 5,
    status: 'Draft',
    description: '',
    acceptanceCriteria: [''],
    owner: '',
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    releaseStage: 'Release 1 (MVP)'
  });
  const [smartInput, setSmartInput] = useState('The system shall be fast');
  const [smartScore, setSmartScore] = useState(null);
  const [smartFeedback, setSmartFeedback] = useState([]);
  const [traceSources, setTraceSources] = useState('Business Goal 1\nBusiness Goal 2\nBusiness Goal 3');
  const [traceTargets, setTraceTargets] = useState('User Requirement A\nUser Requirement B\nUser Requirement C');
  const [relationships, setRelationships] = useState({});
  const [changeForm, setChangeForm] = useState({
    id: 'CR-001',
    title: '',
    requester: '',
    type: 'Scope Change',
    priority: 'Medium',
    status: 'Submitted',
    affectedRequirement: '',
    description: '',
    justification: ''
  });
  const [changeRequests, setChangeRequests] = useState(initialChangeRequests);
  const [requirementError, setRequirementError] = useState('');
  const [lastSavedRequirement, setLastSavedRequirement] = useState(null);

  const traceSourceList = useMemo(
    () => traceSources.split('\n').map((line) => line.trim()).filter(Boolean),
    [traceSources]
  );
  const traceTargetList = useMemo(
    () => traceTargets.split('\n').map((line) => line.trim()).filter(Boolean),
    [traceTargets]
  );

  const totalRelationships = traceSourceList.length * traceTargetList.length;
  const selectedRelationships = Object.values(relationships).filter(Boolean).length;
  const coverage = totalRelationships ? (selectedRelationships / totalRelationships) * 100 : 0;

  const handleTabChange = (_event, newValue) => {
    setTabIndex(newValue);
  };

  const handleRequirementField = (field) => (event) => {
    setRequirementForm((prev) => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleCriteriaChange = (index) => (event) => {
    setRequirementForm((prev) => {
      const criteria = [...prev.acceptanceCriteria];
      criteria[index] = event.target.value;
      return { ...prev, acceptanceCriteria: criteria };
    });
  };

  const addCriteria = () => {
    setRequirementForm((prev) => ({
      ...prev,
      acceptanceCriteria: [...prev.acceptanceCriteria, '']
    }));
  };

  const saveRequirement = () => {
    const hasCriterion = requirementForm.acceptanceCriteria.some((crit) => crit.trim().length > 0);
    if (!hasCriterion) {
      setRequirementError('Provide at least one acceptance criterion before saving.');
      return;
    }
    if (!requirementForm.owner.trim()) {
      setRequirementError('Assign an owner so the requirement has clear accountability.');
      return;
    }
    setRequirementError('');
    const nextId =
      requirementForm.id === 'REQ-'
        ? `REQ-${(requirements.length + 1).toString().padStart(3, '0')}`
        : requirementForm.id;
    setRequirements([
      ...requirements,
      {
        id: nextId,
        title: requirementForm.title || 'Untitled requirement',
        description: requirementForm.description,
        type: requirementForm.type,
        priority: requirementForm.priority,
        valueScore: requirementForm.valueScore,
        effortScore: requirementForm.effortScore,
        status: requirementForm.status,
        owner: requirementForm.owner,
        dueDate: requirementForm.dueDate,
        releaseStage: requirementForm.releaseStage
      }
    ]);
    setLastSavedRequirement({
      id: nextId,
      owner: requirementForm.owner,
      releaseStage: requirementForm.releaseStage,
      roi: ((requirementForm.valueScore / requirementForm.effortScore) * 10).toFixed(1),
      readiness: 'Ready for Refinement'
    });
    setRequirementForm((prev) => ({
      ...prev,
      id: 'REQ-',
      title: '',
      description: '',
      acceptanceCriteria: [''],
      owner: '',
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }));
  };

  const analyzeSmartRequirement = () => {
    const lower = smartInput.toLowerCase();
    const results = smartCriteria.map((criterion) => {
      let score = 1;
      let comment = 'Needs refinement';
      if (criterion.name === 'Specific') {
        if (smartInput.split(' ').length > 12 && /shall|must|will/.test(lower)) {
          score = 3;
          comment = 'Clear and actionable';
        } else if (smartInput.split(' ').length > 6) {
          score = 2;
          comment = 'Some detail provided';
        }
      } else if (criterion.name === 'Measurable') {
        if (/\d+|%|seconds|days|hours/.test(lower)) {
          score = 3;
          comment = 'Contains measurable criteria';
        } else if (/(increase|decrease|improve)/.test(lower)) {
          score = 2;
          comment = 'Hint of measurement';
        }
      } else if (criterion.name === 'Achievable') {
        score = 2;
        comment = 'Assume achievable with clarification';
      } else if (criterion.name === 'Relevant') {
        score = lower.includes('business') || lower.includes('user') ? 3 : 2;
        comment = 'Aligns with business outcomes';
      } else if (criterion.name === 'Time-bound') {
        score = /(by|q[1-4]|2024|2025|2026|month|week)/.test(lower) ? 3 : 1;
        comment = score === 3 ? 'Timeboxed' : 'Add a deadline';
      }
      return { ...criterion, score, comment };
    });
    const totalScore = results.reduce((sum, r) => sum + r.score, 0);
    const normalized = (totalScore / (smartCriteria.length * 3)) * 100;
    setSmartScore(normalized);
    setSmartFeedback(results);
  };

  const toggleRelationship = (sourceIndex, targetIndex) => {
    const key = `${sourceIndex}-${targetIndex}`;
    setRelationships((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleChangeField = (field) => (event) => {
    setChangeForm((prev) => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const submitChangeRequest = () => {
    setChangeRequests([
      ...changeRequests,
      {
        ...changeForm,
        id: changeForm.id || `CR-${(changeRequests.length + 2).toString().padStart(3, '0')}`
      }
    ]);
    setChangeForm({
      id: 'CR-001',
      title: '',
      requester: '',
      type: 'Scope Change',
      priority: 'Medium',
      status: 'Submitted',
      affectedRequirement: '',
      description: '',
      justification: ''
    });
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 6, pt: 4, pb: 4 }}>
      <Paper
        sx={{
          p: 4,
          mb: 3,
          borderRadius: 3,
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5E7EB'
        }}
        elevation={0}
      >
        <Typography variant="h4" fontWeight={800} mb={1}>
          🛠️ Requirement Tools
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Explore creator, analytics, traceability, and change management utilities for your requirements.
        </Typography>
      </Paper>

      <Paper
        sx={{
          borderRadius: 3,
          border: '1px solid #E5E7EB',
          backgroundColor: '#B91C1C',
          color: '#FFFFFF'
        }}
        elevation={0}
      >
        <Tabs
          value={tabIndex}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          TabIndicatorProps={{ sx: { bgcolor: '#FEE2E2' } }}
          textColor="inherit"
        >
          <Tab label="📝 Requirement Creator" sx={{ color: '#FFFFFF', textTransform: 'none' }} />
          <Tab label="🔍 SMART Analyzer" sx={{ color: '#FFFFFF', textTransform: 'none' }} />
          <Tab label="📊 Traceability Matrix" sx={{ color: '#FFFFFF', textTransform: 'none' }} />
          <Tab label="🔄 Change Manager" sx={{ color: '#FFFFFF', textTransform: 'none' }} />
        </Tabs>

        <Box sx={{ backgroundColor: '#FFFFFF', borderRadius: 0, color: 'initial', p: 3 }}>
          {tabIndex === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12} md={5}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Create New Requirement
                    </Typography>
                    <Stack spacing={2}>
                      <TextField
                        label="Requirement ID"
                        value={requirementForm.id}
                        onChange={handleRequirementField('id')}
                        fullWidth
                      />
                      <TextField
                        label="Title"
                        value={requirementForm.title}
                        onChange={handleRequirementField('title')}
                        fullWidth
                      />
                      <FormControl fullWidth>
                        <InputLabel>Type</InputLabel>
                        <Select value={requirementForm.type} label="Type" onChange={handleRequirementField('type')}>
                          <MenuItem value="Functional">Functional</MenuItem>
                          <MenuItem value="Non-Functional">Non-Functional</MenuItem>
                          <MenuItem value="Business">Business</MenuItem>
                          <MenuItem value="User">User</MenuItem>
                          <MenuItem value="System">System</MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl fullWidth>
                        <InputLabel>Priority</InputLabel>
                        <Select
                          value={requirementForm.priority}
                          label="Priority"
                          onChange={handleRequirementField('priority')}
                        >
                          {priorityOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography gutterBottom>Business Value Score</Typography>
                          <Slider
                            value={requirementForm.valueScore}
                            min={1}
                            max={10}
                            onChange={(_event, value) =>
                              setRequirementForm((prev) => ({ ...prev, valueScore: value }))
                            }
                            valueLabelDisplay="auto"
                          />
                        </Box>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography gutterBottom>Effort Score</Typography>
                          <Slider
                            value={requirementForm.effortScore}
                            min={1}
                            max={10}
                            onChange={(_event, value) =>
                              setRequirementForm((prev) => ({ ...prev, effortScore: value }))
                            }
                            valueLabelDisplay="auto"
                          />
                        </Box>
                      </Stack>
                      <FormControl fullWidth>
                        <InputLabel>Status</InputLabel>
                        <Select value={requirementForm.status} label="Status" onChange={handleRequirementField('status')}>
                          <MenuItem value="Draft">Draft</MenuItem>
                          <MenuItem value="In Review">In Review</MenuItem>
                          <MenuItem value="Approved">Approved</MenuItem>
                          <MenuItem value="Rejected">Rejected</MenuItem>
                        </Select>
                      </FormControl>
                      <TextField
                        label="Description"
                        value={requirementForm.description}
                        onChange={handleRequirementField('description')}
                        multiline
                        rows={3}
                        fullWidth
                      />
                      <TextField
                        label="Owner"
                        value={requirementForm.owner}
                        onChange={handleRequirementField('owner')}
                        fullWidth
                      />
                      <TextField
                        label="Due Date"
                        type="date"
                        value={requirementForm.dueDate}
                        onChange={handleRequirementField('dueDate')}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                      />
                      <FormControl fullWidth>
                        <InputLabel>Release Stage</InputLabel>
                        <Select
                          value={requirementForm.releaseStage}
                          label="Release Stage"
                          onChange={handleRequirementField('releaseStage')}
                        >
                          {releaseOptions.map((stage) => (
                            <MenuItem key={stage} value={stage}>
                              {stage}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Stack>
                    <Divider sx={{ my: 2 }} />
                    {requirementError && (
                      <Alert severity="warning" sx={{ mb: 2 }}>
                        {requirementError}
                      </Alert>
                    )}
                    <Typography variant="subtitle1">Acceptance Criteria</Typography>
                    <Stack spacing={1}>
                      {requirementForm.acceptanceCriteria.map((criterion, index) => (
                        <TextField
                          key={index}
                          label={`Criterion ${index + 1}`}
                          value={criterion}
                          onChange={handleCriteriaChange(index)}
                          fullWidth
                        />
                      ))}
                      <Button variant="outlined" onClick={addCriteria}>
                        + Add criterion
                      </Button>
                    </Stack>
                    <Button
                      variant="contained"
                      sx={{
                        mt: 3,
                        bgcolor: '#DC2626',
                        color: '#FFFFFF',
                        fontWeight: 600,
                        ':hover': { bgcolor: '#B91C1C' }
                      }}
                      onClick={saveRequirement}
                      disabled={!requirementForm.title}
                    >
                      Save Requirement
                    </Button>
                    <Box sx={{ mt: 3, p: 2, borderRadius: 2, backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
                      <Typography variant="subtitle2" fontWeight={600}>
                        PM Recommendation
                      </Typography>
                      <Typography variant="body2">
                        Confirm acceptance criteria & stakeholder owner before promoting the requirement.
                        Capture dependencies and review release impact during the next refinement session.
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={3}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>
                      Preview
                    </Typography>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      ID: {requirementForm.id === 'REQ-' ? 'Auto generated' : requirementForm.id || 'REQ-'}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      {requirementForm.title || 'Awaiting input'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Priority: {requirementForm.priority} • Status: {requirementForm.status}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Value Score: {requirementForm.valueScore}/10
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Effort Score: {requirementForm.effortScore}/10
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Due: {requirementForm.dueDate}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Release: {requirementForm.releaseStage}
                    </Typography>
                    {lastSavedRequirement && (
                      <Box sx={{ mt: 2, p: 2, borderRadius: 2, backgroundColor: '#F8FAFC', border: '1px solid #E5E7EB' }}>
                        <Typography variant="subtitle2">Last Saved Requirement</Typography>
                        <Typography variant="body2">
                          Assigned to {lastSavedRequirement.owner} • {lastSavedRequirement.releaseStage}
                        </Typography>
                        <Typography variant="body2">
                          ROI: {lastSavedRequirement.roi}/10 • {lastSavedRequirement.readiness}
                        </Typography>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>
                      Saved Requirements
                    </Typography>
                    <TableContainer component={Paper} variant="outlined" sx={{ maxHeight: 360 }}>
                      <Table stickyHeader size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Priority</TableCell>
                            <TableCell>Value</TableCell>
                            <TableCell>Effort</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Owner</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {requirements.map((req) => (
                            <TableRow key={req.id}>
                              <TableCell>{req.id}</TableCell>
                              <TableCell>{req.priority}</TableCell>
                              <TableCell>{req.valueScore}/10</TableCell>
                              <TableCell>{req.effortScore}/10</TableCell>
                              <TableCell>{req.status}</TableCell>
                              <TableCell>{req.owner || 'Unassigned'}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>
                  Lifecycle Swimlane
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    gap: 1,
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  {lifecycleSteps.map((step, index) => (
                    <React.Fragment key={`lane-${step.label}`}>
                      <Box
                        sx={{
                          flex: 1,
                          minWidth: 180,
                          p: 2,
                          borderRadius: 2,
                          border: '1px solid #E5E7EB',
                          background: index === lifecycleSteps.length - 1 ? '#DCFCE7' : '#F8FAFC',
                          textAlign: 'center'
                        }}
                      >
                        <Typography variant="subtitle2" fontWeight={600}>
                          {step.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {step.detail}
                        </Typography>
                      </Box>
                      {index < lifecycleSteps.length - 1 && (
                        <ArrowForwardIos fontSize="small" sx={{ color: '#9CA3AF' }} />
                      )}
                    </React.Fragment>
                  ))}
                </Box>
              </Grid>
            </Grid>
          )}

        {tabIndex === 1 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={7}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    SMART Requirement Analyzer
                  </Typography>
                  <TextField
                    label="Requirement to analyze"
                    value={smartInput}
                    onChange={(event) => setSmartInput(event.target.value)}
                    multiline
                    rows={4}
                    fullWidth
                  />
                  <Button variant="contained" sx={{ mt: 2 }} onClick={analyzeSmartRequirement}>
                    Analyze Requirement
                  </Button>
                  {smartScore !== null && (
                    <Box sx={{ mt: 3 }}>
                      <Typography variant="subtitle1">Overall SMART Score</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <LinearProgress variant="determinate" value={smartScore} sx={{ flexGrow: 1 }} />
                        <Typography>{smartScore.toFixed(0)}%</Typography>
                      </Box>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={5}>
              <Typography variant="h6" gutterBottom>
                Criteria Breakdown
              </Typography>
              <Stack spacing={2}>
                {smartFeedback.map((item) => (
                  <Card key={item.name} variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle2">
                        {item.name} ({item.score}/3)
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.question}
                      </Typography>
                      <Chip label={item.comment} size="small" sx={{ mt: 1 }} />
                    </CardContent>
                  </Card>
                ))}
                {!smartFeedback.length && (
                  <Alert severity="info">Run the analysis to see SMART breakdown.</Alert>
                )}
              </Stack>
            </Grid>
          </Grid>
        )}

        {tabIndex === 2 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Define Traceability Sources
                  </Typography>
                  <TextField
                    label="Source items"
                    value={traceSources}
                    onChange={(event) => setTraceSources(event.target.value)}
                    multiline
                    rows={4}
                    fullWidth
                  />
                  <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                    Define Traceability Targets
                  </Typography>
                  <TextField
                    label="Target artifacts"
                    value={traceTargets}
                    onChange={(event) => setTraceTargets(event.target.value)}
                    multiline
                    rows={4}
                    fullWidth
                  />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Traceability Matrix
              </Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Source</TableCell>
                      {traceTargetList.map((target) => (
                        <TableCell key={target}>{target}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {traceSourceList.map((source, sourceIndex) => (
                      <TableRow key={source}>
                        <TableCell>{source}</TableCell>
                        {traceTargetList.map((_, targetIndex) => {
                          const key = `${sourceIndex}-${targetIndex}`;
                          return (
                            <TableCell key={key} align="center">
                              <Chip
                                label={relationships[key] ? '✓' : ''}
                                color={relationships[key] ? 'success' : 'default'}
                                variant="outlined"
                                onClick={() => toggleRelationship(sourceIndex, targetIndex)}
                                sx={{ cursor: 'pointer' }}
                              />
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Box sx={{ mt: 2 }}>
                <Typography gutterBottom>Coverage: {coverage.toFixed(1)}%</Typography>
                <LinearProgress variant="determinate" value={coverage} />
              </Box>
            </Grid>
          </Grid>
        )}

        {tabIndex === 3 && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Submit Change Request
                  </Typography>
                  <Stack spacing={2}>
                    <TextField label="Change Request ID" value={changeForm.id} onChange={handleChangeField('id')} />
                    <TextField label="Title" value={changeForm.title} onChange={handleChangeField('title')} />
                    <TextField
                      label="Requester"
                      value={changeForm.requester}
                      onChange={handleChangeField('requester')}
                    />
                    <FormControl fullWidth>
                      <InputLabel>Change Type</InputLabel>
                      <Select value={changeForm.type} label="Change Type" onChange={handleChangeField('type')}>
                        <MenuItem value="Scope Change">Scope Change</MenuItem>
                        <MenuItem value="Technical Correction">Technical Correction</MenuItem>
                        <MenuItem value="Business Rule Update">Business Rule Update</MenuItem>
                        <MenuItem value="Clarification">Clarification</MenuItem>
                        <MenuItem value="Enhancement">Enhancement</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Priority</InputLabel>
                      <Select
                        value={changeForm.priority}
                        label="Priority"
                        onChange={handleChangeField('priority')}
                      >
                        <MenuItem value="Low">Low</MenuItem>
                        <MenuItem value="Medium">Medium</MenuItem>
                        <MenuItem value="High">High</MenuItem>
                        <MenuItem value="Critical">Critical</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl fullWidth>
                      <InputLabel>Status</InputLabel>
                      <Select value={changeForm.status} label="Status" onChange={handleChangeField('status')}>
                        <MenuItem value="Submitted">Submitted</MenuItem>
                        <MenuItem value="Under Review">Under Review</MenuItem>
                        <MenuItem value="Approved">Approved</MenuItem>
                        <MenuItem value="Rejected">Rejected</MenuItem>
                        <MenuItem value="Implemented">Implemented</MenuItem>
                      </Select>
                    </FormControl>
                    <TextField
                      label="Affected Requirement"
                      value={changeForm.affectedRequirement}
                      onChange={handleChangeField('affectedRequirement')}
                    />
                    <TextField
                      label="Description"
                      value={changeForm.description}
                      onChange={handleChangeField('description')}
                      multiline
                      rows={3}
                      fullWidth
                    />
                    <TextField
                      label="Justification"
                      value={changeForm.justification}
                      onChange={handleChangeField('justification')}
                      multiline
                      rows={3}
                      fullWidth
                    />
                  </Stack>
                  <Button
                    variant="contained"
                    sx={{ mt: 3, bgcolor: '#DC2626', color: '#FFFFFF' }}
                    onClick={submitChangeRequest}
                    disabled={!changeForm.title || !changeForm.requester}
                  >
                    Submit Change Request
                  </Button>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                Change Request Dashboard
              </Typography>
              <Stack spacing={2}>
                {changeRequests.map((request) => (
                  <Card key={request.id} variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle1">
                        {request.id}: {request.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {request.requester} • {request.priority} • {request.status}
                      </Typography>
                      <Typography variant="body2">Affected: {request.affectedRequirement || 'N/A'}</Typography>
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {request.description}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Justification: {request.justification}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Grid>
          </Grid>
        )}
        </Box>
      </Paper>
    </Container>
  );
};

export default ToolsPage;
