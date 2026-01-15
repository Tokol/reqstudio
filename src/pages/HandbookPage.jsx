import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Paper,
  Chip,
  TextField,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Alert,
  LinearProgress,
  RadioGroup,
  Radio,
  FormControlLabel,
  Checkbox,
  Slider,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Download,
  Info,
  Architecture,
  Psychology,
  Build,
  Grade,
  EmojiObjects,
  Lightbulb,
  Group,
  Timeline,
  FilterAlt,
  ChevronRight,
  Map,
  Assessment,
  Visibility,
  FormatListBulleted,
  AutoAwesome,
  Book
} from '@mui/icons-material';
import Plot from 'react-plotly.js';
import mermaid from 'mermaid';
import { hierarchyData, fiveCsData, smartCriteriaData, smartImprovedExamples } from '../data/handbookData.js';

const smartExamples = [
  { label: 'Performance Requirement', value: 'The system shall be fast' },
  { label: 'User Experience', value: 'Make the app user-friendly' },
  { label: 'Business Growth', value: 'Increase sales' },
  { label: 'Customer Satisfaction', value: 'Improve customer satisfaction' },
  { label: 'Cost Reduction', value: 'Reduce operational costs' },
  { label: 'New Feature', value: 'Add notification system' }
];

const collaborationTools = [
  {
    name: 'Stakeholder RACI Matrix',
    icon: '👥',
    purpose: 'Defines roles and responsibilities for requirement activities',
    template: `
    R = Responsible (does the work)
    A = Accountable (approves the work)
    C = Consulted (provides input)
    I = Informed (kept updated)
    `,
    benefits: ['Clear accountability', 'Prevents overlap', 'Ensures coverage'],
    example: 'Product Owner (A), Business Analyst (R), QA Lead (C), Stakeholders (I)'
  },
  {
    name: 'Requirement Workshop Agenda',
    icon: '📅',
    purpose: 'Structured agenda for collaborative requirement sessions',
    template: `
    1. Introduction & Objectives (10 min)
    2. Current State Review (20 min)
    3. Requirement Brainstorming (30 min)
    4. Prioritization Exercise (20 min)
    5. Action Planning (15 min)
    6. Wrap-up (5 min)
    `,
    benefits: ['Focused discussion', 'Time management', 'Clear outcomes'],
    example: 'Use for elicitation sessions, review meetings, or backlog grooming'
  },
  {
    name: 'Decision Log',
    icon: '📋',
    purpose: 'Tracks important decisions made during requirement discussions',
    template: `
    Decision ID: DEC-001
    Date: YYYY-MM-DD
    Topic: [What was decided]
    Decision: [The actual decision]
    Rationale: [Why this decision was made]
    Impact: [What this affects]
    Decision Maker: [Who made the decision]
    `,
    benefits: ['Audit trail', 'Prevents re-discussion', 'Clear ownership'],
    example: 'Documenting scope decisions, technology choices, or prioritization criteria'
  },
  {
    name: 'Feedback Capture Grid',
    icon: '💬',
    purpose: 'Structured format for capturing and organizing stakeholder feedback',
    template: `
    | What Works Well | What Needs Improvement | New Ideas | Questions |
    |----------------|------------------------|-----------|-----------|
    | [Positive feedback] | [Areas for improvement] | [Suggestions] | [Unclear items] |
    `,
    benefits: ['Organized feedback', 'Balanced perspective', 'Actionable insights'],
    example: 'Use during requirement reviews or prototype feedback sessions'
  },
  {
    name: 'Collaboration Charter',
    icon: '🤝',
    purpose: 'Agreement on how the team will work together on requirements',
    template: `
    Team Norms:
    - How we communicate
    - Meeting cadence
    - Decision-making process
    - Conflict resolution
    - Review cycles
    `,
    benefits: ['Clear expectations', 'Reduced friction', 'Improved teamwork'],
    example: 'Establishes ground rules for requirement collaboration'
  }
];

const workshopAgendas = {
  'Requirement Elicitation': [
    '10 min: Icebreaker & introductions',
    '15 min: Problem statement review',
    '40 min: Requirement brainstorming',
    '25 min: Grouping and categorization',
    '15 min: Initial prioritization',
    '15 min: Action planning'
  ],
  'Prioritization Session': [
    '10 min: Review backlog items',
    '20 min: Value assessment',
    '20 min: Effort estimation',
    '30 min: MoSCoW categorization',
    '20 min: Sequence planning',
    '10 min: Finalize priority order'
  ],
  'Review Meeting': [
    '10 min: Review objectives',
    '30 min: Requirement walkthrough',
    '30 min: Feedback collection',
    '20 min: Issue identification',
    '15 min: Action items',
    '5 min: Next steps'
  ],
  Retrospective: [
    '10 min: Set the stage',
    '25 min: Gather data (what went well/not well)',
    '25 min: Generate insights',
    '20 min: Decide what to do',
    '10 min: Close retrospective'
  ],
  'Planning Session': [
    '15 min: Review goals and constraints',
    '30 min: Requirement breakdown',
    '30 min: Effort estimation',
    '25 min: Dependency mapping',
    '15 min: Timeline creation',
    '5 min: Risk identification'
  ]
};

const managementTools = [
  {
    name: 'Requirement Backlog',
    icon: '📋',
    purpose: 'Central repository for all requirements waiting to be implemented',
    structure: `
    | ID | Title | Type | Priority | Status | Value | Effort | Sprint |
    |----|-------|------|----------|--------|-------|--------|--------|
    | REQ-001 | Feature A | Functional | Must Have | Ready | 9 | 5 | Sprint 3 |
    `,
    benefits: ['Single source of truth', 'Prioritization aid', 'Progress tracking'],
    bestPractice: 'Review and groom backlog regularly (bi-weekly)'
  },
  {
    name: 'Change Request Form',
    icon: '🔄',
    purpose: 'Standardized form for requesting changes to requirements',
    structure: `
    Change Request ID: CR-001
    Request Date: YYYY-MM-DD
    Requested By: [Name]
    Affected Requirements: [List]
    Change Description: [Detailed description]
    Business Justification: [Why needed]
    Impact Analysis: [What it affects]
    Priority: [High/Medium/Low]
    Status: [Submitted/Under Review/Approved/Rejected]
    `,
    benefits: ['Controlled changes', 'Impact assessment', 'Audit trail'],
    bestPractice: 'Implement change control board for major changes'
  },
  {
    name: 'Traceability Matrix',
    icon: '🔗',
    purpose: 'Maps relationships between requirements and other artifacts',
    structure: `
    | Business Goal | User Need | System Req | Test Case | Design Doc |
    |---------------|-----------|------------|-----------|------------|
    | BG-001 | UN-001 | SR-001 | TC-001 | DD-001 |
    `,
    benefits: ['Coverage verification', 'Impact analysis', 'Compliance proof'],
    bestPractice: 'Maintain throughout project lifecycle'
  },
  {
    name: 'Status Dashboard',
    icon: '📊',
    purpose: 'Visual representation of requirement status and progress',
    structure: `
    Metrics to Include:
    - Total Requirements
    - Approved vs Pending
    - Priority Distribution
    - Value vs Effort Matrix
    - Timeline View
    `,
    benefits: ['At-a-glance status', 'Stakeholder communication', 'Risk identification'],
    bestPractice: 'Update dashboard regularly (weekly)'
  },
  {
    name: 'Risk Register',
    icon: '⚠️',
    purpose: 'Tracks potential risks related to requirements',
    structure: `
    | Risk ID | Description | Probability | Impact | Mitigation | Owner |
    |---------|-------------|-------------|--------|------------|-------|
    | RISK-001 | Unclear requirements | Medium | High | Regular reviews | BA |
    `,
    benefits: ['Proactive risk management', 'Ownership assignment', 'Mitigation tracking'],
    bestPractice: 'Review risks in every status meeting'
  }
];

const riskEntries = [
  { id: 'RISK-001', description: 'Unclear requirements', probability: 'Medium', impact: 'High', status: 'Active' },
  { id: 'RISK-002', description: 'Scope creep', probability: 'High', impact: 'High', status: 'Active' },
  { id: 'RISK-003', description: 'Stakeholder unavailability', probability: 'Low', impact: 'Medium', status: 'Mitigated' },
  { id: 'RISK-004', description: 'Technical constraints', probability: 'Medium', impact: 'Medium', status: 'Active' },
  { id: 'RISK-005', description: 'Schedule pressure', probability: 'High', impact: 'Medium', status: 'Active' }
];

const validationTools = [
  {
    name: 'Requirement Checklist',
    icon: '✅',
    purpose: 'Systematic checklist to validate requirement quality',
    checklist: `
    [ ] Is the requirement clear and unambiguous?
    [ ] Is it testable/measurable?
    [ ] Does it have acceptance criteria?
    [ ] Is it consistent with other requirements?
    [ ] Is it necessary and sufficient?
    [ ] Is it free from implementation details?
    [ ] Does it have unique identifier?
    [ ] Is it traceable to business need?
    `,
    benefits: ['Consistent validation', 'Quality assurance', 'Completeness check'],
    usage: 'Use during requirement reviews and before approval'
  },
  {
    name: 'Peer Review Template',
    icon: '👥',
    purpose: 'Structured template for conducting requirement peer reviews',
    checklist: `
    REVIEW DETAILS:
    Reviewer: [Name]
    Date: YYYY-MM-DD
    Requirement: [ID]

    REVIEW QUESTIONS:
    1. Do you understand what is being requested?
    2. Are there any ambiguities?
    3. Are acceptance criteria clear?
    4. Does it conflict with other requirements?
    5. Is it technically feasible?

    FEEDBACK:
    [Specific feedback here]

    ACTION ITEMS:
    [Action items with owners]
    `,
    benefits: ['Quality improvement', 'Knowledge sharing', 'Error detection'],
    usage: 'Schedule regular peer review sessions'
  },
  {
    name: 'Traceability Verification Matrix',
    icon: '🔍',
    purpose: 'Verifies that all requirements are traceable through the lifecycle',
    checklist: `
    | Business Goal | User Need | System Req | Test Case | Verified? |
    |---------------|-----------|------------|-----------|-----------|
    | BG-001 | UN-001 | SR-001 | TC-001 | ✅ |
    | BG-001 | UN-002 | SR-002 | TC-002 | ❌ |
    `,
    benefits: ['Coverage assurance', 'Gap identification', 'Compliance verification'],
    usage: 'Validate at key project milestones'
  },
  {
    name: 'Acceptance Criteria Validator',
    icon: '🎯',
    purpose: 'Tool to validate acceptance criteria quality and completeness',
    checklist: `
    ACCEPTANCE CRITERIA VALIDATION:

    [ ] Criteria are specific and measurable
    [ ] Criteria cover all scenarios (happy path, error cases)
    [ ] Criteria are testable with clear pass/fail conditions
    [ ] Criteria use Given-When-Then format where applicable
    [ ] Criteria don't include implementation details
    [ ] Criteria align with requirement intent
    `,
    benefits: ['Better test coverage', 'Clear expectations', 'Reduced ambiguity'],
    usage: 'Validate before requirement approval'
  },
  {
    name: 'Walkthrough Checklist',
    icon: '🚶',
    purpose: 'Checklist for conducting requirement walkthrough sessions',
    checklist: `
    PRE-WALKTHROUGH:
    [ ] Agenda distributed
    [ ] Materials prepared
    [ ] Stakeholders invited

    DURING WALKTHROUGH:
    [ ] Objectives reviewed
    [ ] Requirements presented
    [ ] Feedback collected
    [ ] Questions answered

    POST-WALKTHROUGH:
    [ ] Action items documented
    [ ] Minutes distributed
    [ ] Decisions recorded
    `,
    benefits: ['Structured reviews', 'Stakeholder engagement', 'Documented outcomes'],
    usage: 'Use for formal requirement review sessions'
  }
];

const validationCriteria = [
  { id: 'Clarity', question: 'Is the requirement clear and unambiguous?', feedback: "Vague term 'fast'" },
  { id: 'Measurability', question: 'Can it be measured or tested?', feedback: 'No measurable criteria provided' },
  { id: 'Completeness', question: 'Does it include all necessary information?', feedback: 'Missing details or context' },
  { id: 'Consistency', question: 'Does it conflict with other requirements?', feedback: 'No conflicts detected' },
  { id: 'Testability', question: 'Can acceptance criteria be written?', feedback: 'Difficult to write tests' }
];

const validationScoreMapping = { Yes: 2, Partially: 1, No: 0 };

const validationSamples = [
  'The system shall be fast',
  'Users can upload files',
  'The dashboard should display important metrics',
  'Reports must be accurate',
  'The interface needs to be user-friendly'
];

const improvedValidationExamples = {
  'The system shall be fast':
    'The system shall respond to user requests within 2 seconds for 95% of requests.',
  'Users can upload files':
    'Users shall be able to upload files up to 50MB in PDF, DOC, and JPG formats, with validation for type and size.',
  'The dashboard should display important metrics':
    'The dashboard shall display real-time metrics for active users (count), conversion rate (%), and revenue ($), refreshed every 5 minutes.',
  'Reports must be accurate':
    'Generated reports shall have data accuracy of 99.9% verified against source systems, with discrepancies logged for review.',
  'The interface needs to be user-friendly':
    'New users shall complete primary tasks within 3 minutes without assistance and achieve a satisfaction score of 4.5/5 in usability testing.'
};

const downloadTextFile = (filename, content, type = 'text/plain') => {
  const blob = new Blob([content], { type });
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.URL.revokeObjectURL(url);
};

const formatDateInput = (date) => {
  if (!date) {
    return '';
  }
  return new Date(date).toISOString().slice(0, 10);
};

const HandbookPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedHierarchy, setSelectedHierarchy] = useState('Business Requirements');
  const [hierarchyTemplateInputs, setHierarchyTemplateInputs] = useState({});
  const [selectedMethodology, setSelectedMethodology] = useState("De Bono's Six Thinking Hats");
  const [selectedArtifactCategory, setSelectedArtifactCategory] = useState('Documentation Templates');
  const [selectedPracticeCategory, setSelectedPracticeCategory] = useState('Elicitation');
  const [requirementInput, setRequirementInput] = useState(
    'The dashboard should display important metrics in a nice way'
  );
  const [qualityFocusAreas, setQualityFocusAreas] = useState([
    'Clear',
    'Concise',
    'Complete',
    'Consistent',
    'Confirmable'
  ]);
  const [qualityAssessment, setQualityAssessment] = useState(null);

  const [sixHatRequirement, setSixHatRequirement] = useState(
    'The system shall allow users to export data to Excel'
  );
  const [selectedHat, setSelectedHat] = useState('White');
  const [sixHatOutput, setSixHatOutput] = useState('');

  const [moscowItems, setMoscowItems] = useState({
    'Must Have': [],
    'Should Have': [],
    'Could Have': [],
    "Won't Have": []
  });

  const [userStoryMap, setUserStoryMap] = useState({
    'User Registration': [
      'Visit registration page',
      'Enter email address',
      'Create password',
      'Verify email',
      'Complete profile'
    ],
    'Browse Products': [
      'View product categories',
      'Search for products',
      'Filter search results',
      'Sort products',
      'View product details'
    ],
    'Make Purchase': [
      'Add item to cart',
      'View shopping cart',
      'Apply discount code',
      'Enter shipping address',
      'Select payment method',
      'Review order',
      'Complete purchase'
    ],
    'Track Order': ['View order history', 'Check order status', 'Track shipment', 'Download invoice']
  });
  const [newActivity, setNewActivity] = useState('');
  const [newTaskInputs, setNewTaskInputs] = useState({});
  const [releaseSelections, setReleaseSelections] = useState({ 1: [], 2: [], 3: [] });
  const [releaseEfforts, setReleaseEfforts] = useState({ 1: 13, 2: 13, 3: 13 });
  const [releaseTab, setReleaseTab] = useState(0);

  const [smartRequirement, setSmartRequirement] = useState('Improve system performance');
  const [smartAutoAnalyze, setSmartAutoAnalyze] = useState(true);
  const [smartAnalysis, setSmartAnalysis] = useState(null);
  const [smartHistory, setSmartHistory] = useState([]);
  const [selectedSmartExample, setSelectedSmartExample] = useState('');
  const [smartShowDetails, setSmartShowDetails] = useState(true);
  const [smartTab, setSmartTab] = useState(0);
  const [smartChecklistScores, setSmartChecklistScores] = useState(
    smartCriteriaData.reduce((acc, criterion) => ({ ...acc, [criterion.name]: 1 }), {})
  );

  const [customTemplateName, setCustomTemplateName] = useState('Custom Requirement Template');
  const [customTemplateType, setCustomTemplateType] = useState('Business Requirements');
  const [customTemplateSections, setCustomTemplateSections] = useState(
    '1. Introduction\n2. Requirements\n3. Acceptance Criteria\n4. Notes\n5. Approval'
  );
  const [includeExamples, setIncludeExamples] = useState(true);
  const [includeInstructions, setIncludeInstructions] = useState(true);
  const [includeVersioning, setIncludeVersioning] = useState(true);
  const [customTemplateOutput, setCustomTemplateOutput] = useState('');

  const [vizType, setVizType] = useState('Traceability Matrix');
  const [traceSources, setTraceSources] = useState(
    'Business Goal 1\nBusiness Goal 2\nBusiness Goal 3'
  );
  const [traceTargets, setTraceTargets] = useState(
    'User Requirement A\nUser Requirement B\nUser Requirement C'
  );
  const [traceRelationships, setTraceRelationships] = useState(['Supports', 'Implements']);
  const [traceMatrix, setTraceMatrix] = useState([]);

  const [processSteps, setProcessSteps] = useState(
    'Start Process\nCheck Authentication\nValidate Input\nProcess Request\nSend Response\nEnd Process'
  );
  const [processFlow, setProcessFlow] = useState([]);

  const [timelineCount, setTimelineCount] = useState(3);
  const [timelineItems, setTimelineItems] = useState([]);
  const [timelineSettings, setTimelineSettings] = useState({
    showProgress: true,
    showDependencies: true,
    colorBy: 'Progress',
    title: 'Requirement Implementation Timeline'
  });
  const [timelineChart, setTimelineChart] = useState(null);
  const [timelineStats, setTimelineStats] = useState(null);
  const [workshopType, setWorkshopType] = useState('Requirement Elicitation');
  const [workshopDuration, setWorkshopDuration] = useState(2);
  const [workshopParticipants, setWorkshopParticipants] = useState(8);
  const [workshopObjectives, setWorkshopObjectives] = useState(
    '1. Gather requirements for X feature\n2. Prioritize backlog items\n3. Identify risks and dependencies'
  );
  const [workshopSuccessCriteria, setWorkshopSuccessCriteria] = useState(
    'Clear requirements captured, decisions made, action plan created'
  );
  const [workshopPlan, setWorkshopPlan] = useState(null);
  const [managementMetrics, setManagementMetrics] = useState({
    totalReqs: 125,
    approvedPct: 65,
    highPriorityPct: 25,
    avgValue: 7
  });
  const [managementReport, setManagementReport] = useState(null);
  const [validationSample, setValidationSample] = useState(validationSamples[0]);
  const [validationResponses, setValidationResponses] = useState(() =>
    validationCriteria.reduce((acc, criterion) => {
      acc[criterion.id] = { meets: 'No', feedback: criterion.feedback };
      return acc;
    }, {})
  );
  const [validationSummary, setValidationSummary] = useState(null);

  const [hierarchyStructure, setHierarchyStructure] = useState(`Business Requirements
  Increase Revenue
  Improve Customer Satisfaction
  Reduce Costs
User Requirements
  Easy Checkout Process
  Order Tracking
  Customer Support
Functional Requirements
  Payment Processing
  Order Status API
  Chat Support System
Non-Functional Requirements
  Performance
  Security
  Scalability`);
  const [chartType, setChartType] = useState('Tree');
  const [colorScheme, setColorScheme] = useState('Viridis');
  const [orientation, setOrientation] = useState('Top to Bottom');
  const [chartTitle, setChartTitle] = useState('Requirement Hierarchy');
  const [hierarchyChart, setHierarchyChart] = useState(null);
  const [hierarchyStats, setHierarchyStats] = useState(null);

  const [sessionPlan, setSessionPlan] = useState(null);
  const [sessionType, setSessionType] = useState('Stakeholder Interview');
  const [sessionParticipants, setSessionParticipants] = useState([]);
  const [sessionDuration, setSessionDuration] = useState(1.5);
  const [sessionObjectives, setSessionObjectives] = useState('');
  const [sessionSuccessCriteria, setSessionSuccessCriteria] = useState(
    'Clear requirements captured, stakeholders aligned'
  );

  const [docChecklist, setDocChecklist] = useState(Array(10).fill(false));
  const [docReport, setDocReport] = useState('');

  const [defectDensity, setDefectDensity] = useState(15);
  const [reviewCoverage, setReviewCoverage] = useState(85);
  const [timeToFix, setTimeToFix] = useState(7);

  const [changeRequest, setChangeRequest] = useState({
    id: 'CR-001',
    requester: '',
    date: formatDateInput(new Date()),
    type: 'Scope Change',
    priority: 'Medium',
    effort: 8,
    affected: [],
    description: '',
    justification: ''
  });
  const [changeRequestSummary, setChangeRequestSummary] = useState(null);

  const activities = [
    'Requirement Elicitation',
    'Documentation',
    'Prioritization',
    'Validation',
    'Change Management'
  ];
  const roles = ['Product Owner', 'Business Analyst', 'Development Lead', 'QA Lead', 'Stakeholders'];
  const [raciMatrix, setRaciMatrix] = useState([
    ['A', 'C', 'A', 'I', 'C'],
    ['R', 'R', 'C', 'R', 'R'],
    ['C', 'I', 'C', 'C', 'C'],
    ['I', 'C', 'I', 'A', 'I'],
    ['C', 'C', 'I', 'C', 'I']
  ]);
  const [raciActivity, setRaciActivity] = useState(activities[0]);
  const [raciRole, setRaciRole] = useState(roles[0]);
  const [raciValue, setRaciValue] = useState('R');

  const [collabScores, setCollabScores] = useState(Array(8).fill(3));

  const getPriorityLabel = (score) => {
    if (score < 2) return { text: 'High', color: 'error' };
    if (score < 2.5) return { text: 'Medium', color: 'warning' };
    return { text: 'Low', color: 'success' };
  };

  const analyzeSmartRequirement = () => {
    const requirement = smartRequirement.trim();
    if (!requirement) return null;

    const predefined = {
      'The system shall be fast': {
        Specific: { score: 1, feedback: '❌ Too vague' },
        Measurable: { score: 0, feedback: '❌ No metrics' },
        Achievable: { score: 2, feedback: '✅ Likely achievable' },
        Relevant: { score: 2, feedback: '✅ Relevant to operations' },
        'Time-bound': { score: 0, feedback: '❌ Missing deadline' }
      },
      'Make the app user-friendly': {
        Specific: { score: 1, feedback: '⚠️ Needs detail' },
        Measurable: { score: 1, feedback: '⚠️ Hard to measure' },
        Achievable: { score: 2, feedback: '✅ Feasible with UX research' },
        Relevant: { score: 3, feedback: '✅ Aligns to satisfaction' },
        'Time-bound': { score: 1, feedback: '❌ Add timeframe' }
      },
      'Increase sales': {
        Specific: { score: 2, feedback: '⚠️ Could specify channel' },
        Measurable: { score: 3, feedback: '✅ Revenue increases' },
        Achievable: { score: 2, feedback: '⚠️ Review resources' },
        Relevant: { score: 3, feedback: '✅ Directly tied to goals' },
        'Time-bound': { score: 1, feedback: '❌ No deadline' }
      },
      'Improve customer satisfaction': {
        Specific: { score: 1, feedback: '⚠️ Needs concrete target' },
        Measurable: { score: 3, feedback: '✅ Use CSAT' },
        Achievable: { score: 2, feedback: '⚠️ May need multiple initiatives' },
        Relevant: { score: 3, feedback: '✅ High business priority' },
        'Time-bound': { score: 1, feedback: '❌ Add timeframe' }
      },
      'Reduce operational costs': {
        Specific: { score: 2, feedback: '⚠️ Specify cost area' },
        Measurable: { score: 3, feedback: '✅ Can calculate saving' },
        Achievable: { score: 2, feedback: '⚠️ Evaluate feasibility' },
        Relevant: { score: 3, feedback: '✅ Financial impact' },
        'Time-bound': { score: 1, feedback: '❌ Missing timeframe' }
      },
      'Add notification system': {
        Specific: { score: 3, feedback: '✅ Clear feature' },
        Measurable: { score: 2, feedback: '⚠️ Add delivery/performance metrics' },
        Achievable: { score: 3, feedback: '✅ Technically doable' },
        Relevant: { score: 2, feedback: '⚠️ Tie to user engagement' },
        'Time-bound': { score: 1, feedback: '❌ No deadline' }
      }
    };

    const base = predefined[requirement];
    const scores = {};
    const feedback = {};

    smartCriteriaData.forEach((criterion) => {
      if (base && base[criterion.name]) {
        scores[criterion.name] = base[criterion.name].score;
        feedback[criterion.name] = base[criterion.name].feedback;
      } else {
        const randomScore = Math.floor(Math.random() * 3) + 1;
        scores[criterion.name] = randomScore;
        feedback[criterion.name] = randomScore >= 3 ? '✅ Strong' : '⚠️ Needs refinement';
      }
    });

    const improvements = [];
    const suggestions = {};
    smartCriteriaData.forEach((criterion) => {
      const score = scores[criterion.name];
      let suggestion = '';

      if (score >= 2.5) {
        suggestion = `Maintain the strong ${criterion.name} definition.`;
      } else if (score >= 2) {
        suggestion = `Refine ${criterion.name} to add more clarity.`;
      } else {
        suggestion = `Improve ${criterion.name} to meet SMART standards.`;
      }

      suggestions[criterion.name] = suggestion;
      if (score < 2) {
        improvements.push(suggestion);
      }
    });

    const percentage = Math.round(
      (Object.values(scores).reduce((acc, val) => acc + val, 0) / (smartCriteriaData.length * 3)) * 100
    );

    const improvedVersion =
      smartImprovedExamples[requirement] ?? `${requirement} (add metrics and timeline for clarity)`;

    const reportText = `SMART REQUIREMENT REPORT
Requirement: ${requirement}
Score: ${percentage}%

Feedback:
${Object.entries(feedback).map(([criterion, note]) => `${criterion}: ${note}`).join('\n')}

Improvements:
${improvements.join('\n')}

Improved Version:
${improvedVersion}
`;

    return {
      requirement,
      scores,
      feedback,
      improvements,
      suggestions,
      percentage,
      improvedVersion,
      reportText,
      timestamp: new Date().toISOString()
    };
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

const MermaidChart = ({ chart }) => {
  const chartRef = useRef(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!chartRef.current) {
      return;
    }

    try {
      mermaid.initialize({ startOnLoad: false, theme: 'neutral' });
      mermaid.parse(chart);
      chartRef.current.innerHTML = chart;
      mermaid.init(undefined, chartRef.current);
      setError('');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      setError(message);
      chartRef.current.innerHTML = '';
    }
  }, [chart]);

  return (
    <Box>
      {error ? (
        <Typography variant="body2" color="error">
          Mermaid diagram failed to render: {error}
        </Typography>
      ) : null}
      <Box ref={chartRef} className="mermaid" />
    </Box>
  );
};

const TabPanel = ({ value, index, children }) => {
  if (value !== index) return null;
  return <Box sx={{ mt: 2 }}>{children}</Box>;
};

  useEffect(() => {
    const items = [];
    const today = new Date();
    for (let i = 0; i < timelineCount; i += 1) {
      const start = new Date(today);
      start.setDate(start.getDate() + i * 7);
      const finish = new Date(today);
      finish.setDate(finish.getDate() + (i + 1) * 14);
      items.push({
        name: `Requirement ${i + 1}`,
        start: formatDateInput(start),
        end: formatDateInput(finish),
        progress: Math.min((i + 1) * 20, 100)
      });
    }
    setTimelineItems(items);
  }, [timelineCount]);

  const allStoryTasks = useMemo(() => {
    const items = [];
    Object.entries(userStoryMap).forEach(([activity, tasks]) => {
      tasks.forEach((task) => items.push(`${activity}: ${task}`));
    });
    return items;
  }, [userStoryMap]);

  const renderIntroduction = () => (
    <Box>
      <Typography variant="h4" gutterBottom color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Psychology /> Introduction & Purpose
      </Typography>

      <Paper sx={{ p: 3, mb: 3, backgroundColor: 'rgba(239, 83, 80, 0.1)', borderLeft: '4px solid #D32F2F' }}>
        <Typography variant="h6" gutterBottom color="primary.dark">
          Vision Statement:
        </Typography>
        <Typography variant="body1" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
          To transform stakeholder needs into exceptional solutions through disciplined, collaborative, and innovative
          requirement management practices.
        </Typography>
      </Paper>

      <Typography variant="body1" paragraph>
        This interactive handbook provides the standard framework for requirement management at{' '}
        <strong>InnovateSphere Solutions</strong>.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Lightbulb /> Why Requirement Management Matters:
      </Typography>

      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { icon: '📉', title: 'Reduces Rework', description: 'Up to 70% reduction' },
          { icon: '😊', title: 'Increases Satisfaction', description: '40% improvement' },
          { icon: '⚡', title: 'Improves Efficiency', description: '30% faster delivery' },
          { icon: '✅', title: 'Ensures Compliance', description: '100% alignment' }
        ].map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h2" sx={{ mb: 2 }}>
                  {item.icon}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h5" gutterBottom sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 1 }}>
        <AutoAwesome /> Our Core Philosophy:
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Group /> Collaborative Discovery
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Requirements emerge through dialogue, not dictation
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', my: 2 }}>
                <Typography variant="h5">👥</Typography>
                <Box sx={{ flexGrow: 1, height: '4px', bgcolor: 'grey.300', borderRadius: '2px', mx: 2 }}>
                  <Box sx={{ width: '80%', height: '100%', bgcolor: 'primary.main', borderRadius: '2px' }} />
                </Box>
                <Typography variant="h5">💡</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Timeline /> Living Artifacts
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Documents evolve with understanding
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 3, mt: 2 }}>
                <Typography variant="h4">📄</Typography>
                <Typography variant="h4">→</Typography>
                <Typography variant="h4">🔄</Typography>
                <Typography variant="h4">→</Typography>
                <Typography variant="h4">🌱</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );

  const renderHierarchy = () => {
    const selectedLevel = hierarchyData[selectedHierarchy];
    const relationshipExplanations = {
      'Business Requirements':
        'Relationship: Business Requirements inform User Requirements and provide context for all other levels',
      'User Requirements':
        'Relationship: Derived from Business Requirements, leads to Functional Requirements',
      'Functional Requirements':
        'Relationship: Derived from User Requirements, influenced by Non-Functional Requirements and Constraints',
      'Non-Functional Requirements':
        'Relationship: Apply to Functional Requirements, influence design decisions',
      'External Interfaces':
        'Relationship: Define how Functional Requirements interact with external systems',
      Constraints: 'Relationship: Limit all other requirement types and design choices',
      'Business Rules': 'Relationship: Cross-cutting rules that influence multiple requirement levels'
    };

    return (
      <Box>
        <Typography variant="h4" gutterBottom color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Architecture /> Requirement Hierarchy
        </Typography>

        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Interactive Hierarchy Diagram
          </Typography>
          <Box sx={{ bgcolor: 'grey.50', p: 3, borderRadius: 1, border: '1px solid', borderColor: 'grey.300', mb: 3 }}>
            <MermaidChart
              chart={`
flowchart TB
  BR[Business Requirements]
  BRU[Business Rules]
  VS[Vision and Scope Document]
  URD[User Requirements Document]
  SRS[Software Requirements Specification]
  UR[User Requirements]
  FR[Functional Requirements]
  QA[Quality Attributes]
  EI[External Interfaces]
  C[Constraints]
  Sponsor[Sponsored By<br/>Business Stakeholders]

  BR --> VS
  VS --> UR
  UR --> URD
  URD --> FR
  FR --> SRS
  BRU -.-> VS
  BRU -.-> UR
  BRU -.-> FR
  BRU -.-> QA
  QA --> SRS
  EI --> SRS
  C --> SRS
  Sponsor -.-> BR
              `}
            />
          </Box>
        </Paper>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FilterAlt /> Hierarchy Explorer
        </Typography>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Select a level to explore</InputLabel>
          <Select
            value={selectedHierarchy}
            onChange={(e) => setSelectedHierarchy(e.target.value)}
            label="Select a level to explore"
          >
            {Object.keys(hierarchyData).map((level) => (
              <MenuItem key={level} value={level}>
                {level}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {selectedLevel && (
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Typography variant="h2">{selectedLevel.icon}</Typography>
                <Box>
                  <Typography variant="h5">{selectedLevel.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedLevel.description}
                  </Typography>
                </Box>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                  <Typography variant="h6" gutterBottom>
                    Key Questions to Ask:
                  </Typography>
                  <List dense>
                    {selectedLevel.questions.map((question, idx) => (
                      <ListItem key={idx}>
                        <ListItemIcon>
                          <ChevronRight color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={question} />
                      </ListItem>
                    ))}
                  </List>

                  {selectedLevel.categories && (
                    <>
                      <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                        Common Categories:
                      </Typography>
                      <List dense>
                        {selectedLevel.categories.map((category, idx) => (
                          <ListItem key={idx}>
                            <ListItemIcon>
                              <ChevronRight color="primary" />
                            </ListItemIcon>
                            <ListItemText primary={category} />
                          </ListItem>
                        ))}
                      </List>
                    </>
                  )}
                </Grid>

                <Grid item xs={12} md={4}>
                  <Card sx={{ bgcolor: 'grey.50' }}>
                    <CardContent>
                      <Typography variant="h6" color="primary.dark" gutterBottom>
                        📋 Details
                      </Typography>
                      <Typography variant="body2" paragraph>
                        <strong>Primary Document:</strong>
                        <br />
                        {selectedLevel.document}
                      </Typography>
                      <Typography variant="body2" paragraph>
                        <strong>Key Stakeholders:</strong>
                        <br />
                        {selectedLevel.stakeholders.join(', ')}
                      </Typography>
                      <Typography variant="body2">
                        <strong>Validation Method:</strong>
                        <br />
                        {selectedLevel.validation}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>
                    📝 Template
                  </Typography>
                  <Paper sx={{ p: 2, bgcolor: 'grey.900', color: 'white', fontFamily: 'monospace', borderRadius: 1 }}>
                    {selectedLevel.template}
                  </Paper>

                  <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
                    Try it yourself:
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    placeholder={selectedLevel.template.split('[')[0] + '...'}
                    value={hierarchyTemplateInputs[selectedHierarchy] || ''}
                    onChange={(event) =>
                      setHierarchyTemplateInputs((prev) => ({
                        ...prev,
                        [selectedHierarchy]: event.target.value
                      }))
                    }
                  />
                  {hierarchyTemplateInputs[selectedHierarchy] ? (
                    <Alert severity="success" sx={{ mt: 2 }}>
                      Good start! Now refine it using the examples below.
                    </Alert>
                  ) : null}
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom>
                    💡 Examples
                  </Typography>
                  <List dense>
                    {selectedLevel.examples.slice(0, 3).map((example, idx) => (
                      <ListItem key={idx}>
                        <ListItemText primary={`${idx + 1}. ${example}`} />
                      </ListItem>
                    ))}
                  </List>
                  {selectedLevel.examples.length > 3 && (
                    <Accordion>
                      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography variant="body2">
                          Show {selectedLevel.examples.length - 3} more examples
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <List dense>
                          {selectedLevel.examples.slice(3).map((example, idx) => (
                            <ListItem key={idx + 3}>
                              <ListItemText primary={`${idx + 4}. ${example}`} />
                            </ListItem>
                          ))}
                        </List>
                      </AccordionDetails>
                    </Accordion>
                  )}
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Map /> Position in Hierarchy
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 3 }}>
                {Object.keys(hierarchyData).map((level, idx) => (
                  <React.Fragment key={level}>
                    <Paper
                      sx={{
                        p: 2,
                        width: '80%',
                        textAlign: 'center',
                        mb: 1,
                        backgroundColor: level === selectedHierarchy ? 'primary.main' : 'grey.100',
                        color: level === selectedHierarchy ? 'white' : 'text.secondary',
                        boxShadow: level === selectedHierarchy ? 3 : 0,
                        fontWeight: level === selectedHierarchy ? 'bold' : 'normal'
                      }}
                    >
                      <Typography variant="body1">
                        {hierarchyData[level].icon} {level}
                      </Typography>
                    </Paper>
                    {idx < Object.keys(hierarchyData).length - 1 && (
                      <Typography variant="h6" color="text.secondary">
                        ↓
                      </Typography>
                    )}
                  </React.Fragment>
                ))}
              </Box>

              {relationshipExplanations[selectedHierarchy] && (
                <Alert severity="info">{relationshipExplanations[selectedHierarchy]}</Alert>
              )}
            </CardContent>
          </Card>
        )}
      </Box>
    );
  };

  const renderMethodologies = () => {
    const hatPerspectives = {
      White: `Facts & Information:
- Export functionality to Excel format
- Data structure and formatting requirements
- File size limitations
- Supported Excel versions (.xlsx, .xls)`,
      Red: `Emotions & Feelings:
- Users will feel empowered with data control
- Some may feel it's unnecessary complexity
- Satisfaction from having data portability
- Frustration if export fails or is slow`,
      Black: `Risks & Caution:
- Excel compatibility issues with different versions
- Large data export causing performance problems
- Security concerns with sensitive data export
- File corruption during export process
- Maintenance overhead for Excel format changes`,
      Yellow: `Benefits & Optimism:
- Increases user productivity significantly
- Enables better data analysis in familiar tools
- Provides competitive advantage
- Reduces manual data entry errors
- Improves customer satisfaction`,
      Green: `Creativity & Alternatives:
- PDF export for reports
- CSV format for simple data
- API access for programmatic data retrieval
- Custom report builder within the system
- Integration with Google Sheets
- Data visualization dashboard instead of export`,
      Blue: `Process Control:
Next Steps:
1. Schedule for Sprint 3 (2 weeks from now)
2. Assign to backend development team
3. Create test cases for export functionality
4. Validate with 5 test users
5. Review security implications

Timeline: 3 weeks total
Resources: 2 developers, 1 QA tester`
    };

    const moscowSampleRequirements = [
      'User authentication with email/password',
      'Two-factor authentication (2FA)',
      'Password reset functionality',
      'Dark mode theme',
      'Export data to Excel',
      'Real-time notifications',
      'Advanced search filters',
      'Multi-language support',
      'Dashboard analytics',
      'API documentation',
      'Social media login',
      'User profile customization'
    ];

    const handleMoscowChange = (category, values) => {
      setMoscowItems((prev) => {
        const updated = { ...prev, [category]: values };
        Object.keys(updated).forEach((key) => {
          if (key !== category) {
            updated[key] = updated[key].filter((item) => !values.includes(item));
          }
        });
        return updated;
      });
    };

    const handleSmartAnalyze = () => {
      const requirementLower = smartRequirement.toLowerCase();
      const scores = {};
      const feedback = {};

      if (smartRequirement.split(' ').length > 5 && (requirementLower.includes('shall') || requirementLower.includes('should'))) {
        scores.Specific = 3;
        feedback.Specific = 'Requirement uses specific language and is well-defined';
      } else {
        scores.Specific = 1;
        feedback.Specific = 'Too vague. Add more details about what exactly needs to be done';
      }

      const measurableWords = [
        'percent',
        '%',
        'seconds',
        'minutes',
        'hours',
        'days',
        'increase',
        'decrease',
        'reduce',
        'improve',
        'by'
      ];
      if (measurableWords.some((word) => requirementLower.includes(word))) {
        scores.Measurable = 3;
        feedback.Measurable = 'Contains measurable elements';
      } else {
        scores.Measurable = 1;
        feedback.Measurable = 'No measurable criteria. Add numbers or metrics';
      }

      scores.Achievable = 2;
      feedback.Achievable = 'Unable to assess feasibility without technical context';

      const businessWords = ['business', 'customer', 'user', 'revenue', 'sales', 'cost', 'efficiency', 'productivity', 'satisfaction'];
      if (businessWords.some((word) => requirementLower.includes(word))) {
        scores.Relevant = 3;
        feedback.Relevant = 'Linked to business outcomes';
      } else {
        scores.Relevant = 2;
        feedback.Relevant = 'Consider linking to specific business goals';
      }

      const timeWords = ['by', 'until', 'before', 'after', 'during', 'when', 'q1', 'q2', 'q3', 'q4', '2026', '2027'];
      if (timeWords.some((word) => requirementLower.includes(word))) {
        scores['Time-bound'] = 3;
        feedback['Time-bound'] = 'Includes timeframe or deadline';
      } else {
        scores['Time-bound'] = 1;
        feedback['Time-bound'] = 'No timeframe specified. Add a deadline';
      }

      const totalScore = Object.values(scores).reduce((acc, value) => acc + value, 0);
      const maxScore = smartCriteriaData.length * 3;
      const percentage = Math.round((totalScore / maxScore) * 100);

      const analysis = {
        requirement: smartRequirement,
        scores,
        feedback,
        percentage,
        timestamp: new Date().toISOString()
      };

      setSmartAnalysis(analysis);
    };

    return (
      <Box>
        <Typography variant="h4" gutterBottom color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Psychology /> Methodologies
        </Typography>

        <FormControl sx={{ mb: 3 }}>
          <RadioGroup row value={selectedMethodology} onChange={(e) => setSelectedMethodology(e.target.value)}>
            {["De Bono's Six Thinking Hats", 'MoSCoW Prioritization', 'User Story Mapping', 'SMART Requirements'].map(
              (method) => (
                <FormControlLabel key={method} value={method} control={<Radio />} label={method} />
              )
            )}
          </RadioGroup>
        </FormControl>

        {selectedMethodology === "De Bono's Six Thinking Hats" && (
          <Box>
            <Typography variant="h5" gutterBottom>
              🎩 Six Thinking Hats Methodology
            </Typography>
            <Typography variant="body1" paragraph>
              A parallel thinking process for exploring requirements from multiple perspectives.
            </Typography>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              {[
                { icon: '🎩', title: 'White Hat', subtitle: 'Facts & Data', prompt: '"What are the facts?"', color: '#F3F4F6' },
                { icon: '🎩', title: 'Red Hat', subtitle: 'Emotions & Feelings', prompt: '"How do we feel?"', color: '#FEE2E2' },
                { icon: '🎩', title: 'Black Hat', subtitle: 'Risks & Caution', prompt: '"What could go wrong?"', color: '#1F2937', textColor: 'white' },
                { icon: '🎩', title: 'Yellow Hat', subtitle: 'Benefits & Optimism', prompt: '"What are the benefits?"', color: '#FEF3C7' },
                { icon: '🎩', title: 'Green Hat', subtitle: 'Creativity & Alternatives', prompt: '"What are alternatives?"', color: '#D1FAE5' },
                { icon: '🎩', title: 'Blue Hat', subtitle: 'Process Control', prompt: '"How do we proceed?"', color: '#DBEAFE' }
              ].map((hat, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Card sx={{ height: '100%', backgroundColor: hat.color, color: hat.textColor || 'inherit' }}>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Typography variant="h2" sx={{ mb: 1 }}>
                        {hat.icon}
                      </Typography>
                      <Typography variant="h6" gutterBottom>
                        {hat.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ mb: 2, color: hat.textColor ? 'rgba(255,255,255,0.8)' : 'text.secondary' }}
                      >
                        {hat.subtitle}
                      </Typography>
                      <Paper
                        sx={{
                          p: 1,
                          borderRadius: 1,
                          backgroundColor: hat.textColor ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
                        }}
                      >
                        <Typography variant="caption">{hat.prompt}</Typography>
                      </Paper>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Typography variant="subtitle1" gutterBottom>
              Try it now:
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Enter a requirement to analyze"
                  value={sixHatRequirement}
                  onChange={(event) => setSixHatRequirement(event.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Select a hat perspective</InputLabel>
                  <Select value={selectedHat} label="Select a hat perspective" onChange={(event) => setSelectedHat(event.target.value)}>
                    {Object.keys(hatPerspectives).map((hat) => (
                      <MenuItem key={hat} value={hat}>
                        {hat}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button
                  variant="contained"
                  onClick={() => setSixHatOutput(hatPerspectives[selectedHat])}
                  startIcon={<Assessment />}
                >
                  Apply Hat Perspective
                </Button>
              </Grid>
            </Grid>

            {sixHatOutput && (
              <Paper sx={{ p: 3, mt: 3 }}>
                <Typography variant="h6" gutterBottom>
                  {selectedHat} Hat Perspective
                </Typography>
                <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                  {sixHatOutput}
                </Typography>
              </Paper>
            )}
          </Box>
        )}

        {selectedMethodology === 'MoSCoW Prioritization' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              🎯 MoSCoW Prioritization Method
            </Typography>
            <Typography variant="body1" paragraph>
              MoSCoW is a prioritization technique used in requirement management to reach a common understanding with
              stakeholders on the importance of delivering each requirement.
            </Typography>

            <Typography variant="h6" gutterBottom>
              Categories Explained:
            </Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {[
                { title: 'MUST HAVE', text: 'Critical for launch', detail: 'Without these, the product fails', color: '#EF4444' },
                { title: 'SHOULD HAVE', text: 'Important but not vital', detail: 'High value, can be delayed', color: '#F59E0B' },
                { title: 'COULD HAVE', text: 'Nice to have', detail: 'If time permits', color: '#10B981' },
                { title: "WON'T HAVE", text: 'Not this time', detail: 'Future consideration', color: '#6B7280' }
              ].map((category) => (
                <Grid item xs={12} md={3} key={category.title}>
                  <Card sx={{ backgroundColor: category.color, color: 'white', textAlign: 'center', p: 2 }}>
                    <Typography variant="h6">{category.title}</Typography>
                    <Typography variant="body2">{category.text}</Typography>
                    <Typography variant="caption">{category.detail}</Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Typography variant="h6" gutterBottom>
              Try MoSCoW Prioritization
            </Typography>
            {['Must Have', 'Should Have', 'Could Have', "Won't Have"].map((category) => (
              <Accordion key={category} defaultExpanded={category === 'Must Have'}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>
                    {category} ({moscowItems[category].length} items)
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <FormControl fullWidth>
                    <InputLabel>Select items</InputLabel>
                    <Select
                      multiple
                      value={moscowItems[category]}
                      label="Select items"
                      onChange={(event) => handleMoscowChange(category, event.target.value)}
                      renderValue={(selected) => (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {selected.map((value) => (
                            <Chip key={value} label={value} size="small" />
                          ))}
                        </Box>
                      )}
                    >
                      {moscowSampleRequirements.map((req) => (
                        <MenuItem key={req} value={req}>
                          <Checkbox checked={moscowItems[category].includes(req)} />
                          {req}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Prioritization Summary
            </Typography>
            <Grid container spacing={2}>
              {Object.keys(moscowItems).map((category) => (
                <Grid item xs={12} md={3} key={category}>
                  <Card sx={{ p: 2, height: '100%' }}>
                    <Typography variant="subtitle1" gutterBottom>
                      {category}
                    </Typography>
                    <Typography variant="h5">{moscowItems[category].length}</Typography>
                    {moscowItems[category].map((item) => (
                      <Typography key={item} variant="caption" display="block">
                        • {item}
                      </Typography>
                    ))}
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Validation Check
            </Typography>
            {moscowItems['Must Have'].length === 0 && (
              <Alert severity="error">Issue: No 'Must Have' items defined! Aim for 2-3 critical features.</Alert>
            )}
            {moscowItems['Must Have'].length > 5 && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                Warning: Too many 'Must Have' items! Consider moving some items to 'Should Have'.
              </Alert>
            )}
            {moscowItems['Must Have'].length > 0 && moscowItems['Must Have'].length <= 5 && (
              <Alert severity="success" sx={{ mt: 2 }}>
                Good balance: {moscowItems['Must Have'].length} 'Must Have' items.
              </Alert>
            )}

            <Button
              variant="contained"
              startIcon={<Download />}
              sx={{ mt: 3 }}
              onClick={() => {
                let exportText = 'MoSCoW Prioritization Results\n==============================\n\n';
                Object.keys(moscowItems).forEach((category) => {
                  exportText += `${category.toUpperCase()}:\n`;
                  moscowItems[category].forEach((item) => {
                    exportText += `  • ${item}\n`;
                  });
                  exportText += '\n';
                });
                downloadTextFile(`moscow_prioritization_${formatDateInput(new Date())}.txt`, exportText);
              }}
            >
              Export MoSCoW Prioritization
            </Button>
          </Box>
        )}

        {selectedMethodology === 'User Story Mapping' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              🗺️ User Story Mapping
            </Typography>
            <Typography variant="body1" paragraph>
              User Story Mapping is a visual exercise that helps teams understand the user's journey through a product
              and organize work into a useful model for planning and execution.
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Typography variant="h6">Why Use User Story Mapping?</Typography>
                <Typography variant="body2">✅ User-centric: Focuses on user needs and journey</Typography>
                <Typography variant="body2">✅ Holistic view: Shows big picture and detailed tasks</Typography>
                <Typography variant="body2">✅ Prioritization: Helps identify MVP and subsequent releases</Typography>
                <Typography variant="body2">✅ Collaboration: Engages entire team in planning</Typography>
                <Typography variant="body2">✅ Visibility: Creates shared understanding of scope</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="h6">Key Components</Typography>
                <Typography variant="body2">
                  <strong>Backbone:</strong> Major steps in user journey
                </Typography>
                <Typography variant="body2">
                  <strong>User Tasks:</strong> Specific tasks within each activity
                </Typography>
                <Typography variant="body2">
                  <strong>Releases:</strong> Horizontal cuts for iterative delivery
                </Typography>
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Build Your Own User Story Map
            </Typography>
            <TextField
              fullWidth
              label="Add new activity"
              value={newActivity}
              onChange={(event) => setNewActivity(event.target.value)}
              sx={{ mb: 2 }}
            />
            <Button
              variant="outlined"
              onClick={() => {
                if (!newActivity || userStoryMap[newActivity]) {
                  return;
                }
                setUserStoryMap((prev) => ({ ...prev, [newActivity]: [] }));
                setNewActivity('');
              }}
            >
              Add Activity
            </Button>

            <Divider sx={{ my: 3 }} />
            {Object.entries(userStoryMap).map(([activity, tasks], idx) => (
              <Accordion key={activity} defaultExpanded={idx < 2}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>
                    {activity} ({tasks.length} tasks)
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  {tasks.map((task, taskIdx) => (
                    <Grid container spacing={1} alignItems="center" key={`${activity}-${taskIdx}`} sx={{ mb: 1 }}>
                      <Grid item xs={10}>
                        <TextField
                          fullWidth
                          size="small"
                          value={task}
                          onChange={(event) => {
                            const updated = [...tasks];
                            updated[taskIdx] = event.target.value;
                            setUserStoryMap((prev) => ({ ...prev, [activity]: updated }));
                          }}
                        />
                      </Grid>
                      <Grid item xs={2}>
                        <Button
                          color="error"
                          onClick={() => {
                            const updated = tasks.filter((_, index) => index !== taskIdx);
                            setUserStoryMap((prev) => ({ ...prev, [activity]: updated }));
                          }}
                        >
                          Remove
                        </Button>
                      </Grid>
                    </Grid>
                  ))}

                  <Grid container spacing={1} alignItems="center">
                    <Grid item xs={10}>
                      <TextField
                        fullWidth
                        size="small"
                        label="New task"
                        value={newTaskInputs[activity] || ''}
                        onChange={(event) =>
                          setNewTaskInputs((prev) => ({ ...prev, [activity]: event.target.value }))
                        }
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <Button
                        onClick={() => {
                          const newTask = newTaskInputs[activity];
                          if (!newTask) {
                            return;
                          }
                          setUserStoryMap((prev) => ({ ...prev, [activity]: [...prev[activity], newTask] }));
                          setNewTaskInputs((prev) => ({ ...prev, [activity]: '' }));
                        }}
                      >
                        Add Task
                      </Button>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Visual Story Map
            </Typography>
            <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
              {Object.entries(userStoryMap).map(([activity, tasks]) => (
                <Box key={activity} sx={{ mb: 2 }}>
                  <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 1.5, borderRadius: 1, mb: 1 }}>
                    <Typography variant="subtitle1">{activity}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {tasks.map((task) => (
                      <Paper key={task} sx={{ p: 1, minWidth: 160 }}>
                        <Typography variant="body2">{task}</Typography>
                      </Paper>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Release Planning
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Draw horizontal lines to define releases. Release 1 (MVP) captures essential tasks; Release 2 adds
              important features; Release 3+ holds enhancements.
            </Typography>
            <Tabs
              value={releaseTab}
              onChange={(_, value) => setReleaseTab(value)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ mb: 2 }}
            >
              {['Release 1 (MVP)', 'Release 2', 'Release 3'].map((label) => (
                <Tab key={label} label={label} />
              ))}
            </Tabs>
            {([1, 2, 3]).map((release, index) => {
              if (releaseTab !== index) {
                return null;
              }
              return (
                <Card key={release} sx={{ p: 2 }}>
                  <Typography variant="subtitle1">Release {release}</Typography>
                  <FormControl fullWidth sx={{ mt: 1 }}>
                    <InputLabel>Select tasks</InputLabel>
                    <Select
                      multiple
                      value={releaseSelections[release]}
                      label="Select tasks"
                      onChange={(event) =>
                        setReleaseSelections((prev) => ({ ...prev, [release]: event.target.value }))
                      }
                      renderValue={(selected) => (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {selected.map((value) => (
                            <Chip key={value} label={value} size="small" />
                          ))}
                        </Box>
                      )}
                    >
                      {allStoryTasks.map((task) => (
                        <MenuItem key={task} value={task}>
                          <Checkbox checked={releaseSelections[release].includes(task)} />
                          {task}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <Typography variant="caption" display="block" sx={{ mt: 2 }}>
                    Estimated effort (story points)
                  </Typography>
                  <Slider
                    value={releaseEfforts[release]}
                    min={1}
                    max={40}
                    onChange={(_, value) => setReleaseEfforts((prev) => ({ ...prev, [release]: value }))}
                  />
                  <Typography variant="body2">Tasks: {releaseSelections[release].length}</Typography>
                </Card>
              );
            })}
            <Button
              variant="outlined"
              sx={{ mt: 3 }}
              startIcon={<Download />}
              onClick={() =>
                downloadTextFile(
                  `user_story_map_${formatDateInput(new Date())}.json`,
                  JSON.stringify({ activities: userStoryMap, timestamp: new Date().toISOString() }, null, 2),
                  'application/json'
                )
              }
            >
              Export User Story Map
            </Button>
          </Box>
        )}

        {selectedMethodology === 'SMART Requirements' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              🎯 SMART Requirements
            </Typography>
            <Typography variant="body1" paragraph>
              SMART is an acronym that stands for <strong>Specific, Measurable, Achievable, Relevant, and Time-bound</strong>. It's a criteria for setting
              objectives and writing effective requirements.
            </Typography>

            <Typography variant="h6" gutterBottom>
              SMART Criteria Explained
            </Typography>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {smartCriteriaData.map((criterion) => (
                <Grid item xs={12} sm={6} md={2.4} key={criterion.letter}>
                  <Card
                    sx={{
                      height: '100%',
                      textAlign: 'center',
                      borderLeft: `4px solid ${criterion.color}`,
                      backgroundColor: `${criterion.color}15`
                    }}
                  >
                    <CardContent>
                      <Typography variant="h2">{criterion.icon}</Typography>
                      <Chip
                        label={criterion.letter}
                        sx={{ bgcolor: criterion.color, color: 'white', fontWeight: 'bold', my: 1 }}
                      />
                      <Typography variant="subtitle1">{criterion.name}</Typography>
                      <Typography variant="caption">{criterion.description}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              SMART Requirement Analyzer
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={8}>
                <Typography variant="subtitle2" gutterBottom>
                  📋 Quick Examples
                </Typography>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <Select
                    size="small"
                    value={selectedSmartExample || ''}
                    onChange={(event) => {
                      const selected = smartExamples.find((item) => item.label === event.target.value);
                      setSelectedSmartExample(event.target.value);
                      if (selected) {
                        setSmartRequirement(selected.value);
                      }
                    }}
                    displayEmpty
                  >
                    <MenuItem value="" disabled>
                      Choose an example...
                    </MenuItem>
                    {smartExamples.map((example) => (
                      <MenuItem key={example.label} value={example.label}>
                        {example.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Enter a requirement to analyze"
                  value={smartRequirement}
                  onChange={(event) => setSmartRequirement(event.target.value)}
                />
                <FormControlLabel
                  control={<Checkbox checked={smartAutoAnalyze} onChange={(event) => setSmartAutoAnalyze(event.target.checked)} />}
                  label="Enable AI-assisted analysis"
                />
                {smartAutoAnalyze && (
                  <Alert severity="info" sx={{ mt: 1 }}>
                    AI will analyze your requirement against SMART criteria and suggest improvements.
                  </Alert>
                )}
              </Grid>
            </Grid>

            <Button
              variant="contained"
              sx={{ mt: 2 }}
              startIcon={<Download />}
              onClick={() => {
                const analysis = analyzeSmartRequirement();
                if (analysis) {
                  setSmartAnalysis(analysis);
                  setSmartHistory((prev) => [...prev, analysis]);
                }
              }}
            >
              Analyze Requirement
            </Button>

            {smartAnalysis && (
              <Box sx={{ mt: 3 }}>
                <Typography variant="h6">Analysis Results</Typography>
                <Typography variant="subtitle1">
                  Overall SMART Score: {smartAnalysis?.percentage ?? 0}%
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={smartAnalysis?.percentage ?? 0}
                  sx={{ my: 2 }}
                />
                <Plot
                  data={[
                    {
                      type: 'scatterpolar',
                      r: Object.values(smartAnalysis?.scores ?? {}),
                      theta: Object.keys(smartAnalysis?.scores ?? {}),
                      fill: 'toself',
                      line: { color: '#3B82F6' },
                      fillcolor: 'rgba(59, 130, 246, 0.3)'
                    },
                    {
                      type: 'scatterpolar',
                      r: Array(smartCriteriaData.length).fill(2),
                      theta: smartCriteriaData.map((criterion) => criterion.name),
                      line: { dash: 'dash', color: '#10B981' },
                      name: 'Good Target'
                    }
                  ]}
                  layout={{
                    polar: { radialaxis: { visible: true, range: [0, 3] } },
                    showlegend: true,
                    height: 360
                  }}
                  config={{
                    displayModeBar: true,
                    displaylogo: false,
                    responsive: true,
                    modeBarButtonsToRemove: ['sendDataToCloud']
                  }}
                  style={{ width: '100%' }}
                />

                <Divider sx={{ my: 3 }} />
                <Typography variant="h6" sx={{ mb: 2 }}>
                  📋 Detailed SMART Analysis
                </Typography>
                <Tabs
                  value={smartTab}
                  onChange={(_, value) => setSmartTab(value)}
                  variant="fullWidth"
                  indicatorColor="primary"
                  textColor="primary"
                  sx={{ mb: 2 }}
                >
                  <Tab label="Score Summary" />
                  <Tab label="Improvement Suggestions" />
                  <Tab label="Comparison Table" />
                </Tabs>
                <Box sx={{ mt: 2 }}>
                  {smartTab === 0 && (
                    <Box>
                      <Typography variant="subtitle2" sx={{ mb: 1 }}>
                        Score Summary
                      </Typography>
                      <TableContainer component={Paper} variant="outlined" sx={{ border: '1px solid', borderColor: 'divider' }}>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell>Criterion</TableCell>
                              <TableCell>Score</TableCell>
                              <TableCell>Status</TableCell>
                              <TableCell>Feedback</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {smartCriteriaData.map((criterion) => {
                              const score = smartAnalysis?.scores?.[criterion.name] ?? 0;
                              const status = score >= 2.5 ? '✅ Strong' : score >= 1.5 ? '⚠️ Moderate' : '❌ Weak';
                              const feedback = smartAnalysis?.feedback?.[criterion.name] ?? 'Awaiting analysis';
                              return (
                                <TableRow key={criterion.name}>
                                  <TableCell>{criterion.name}</TableCell>
                                  <TableCell>{score}/3</TableCell>
                                  <TableCell>{status}</TableCell>
                                  <TableCell>{feedback}</TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                  )}
                  {smartTab === 1 && (
                    <Box>
                      <Typography variant="subtitle2" sx={{ mb: 1 }}>
                        Improvement Suggestions
                      </Typography>
                      <TableContainer component={Paper} variant="outlined" sx={{ border: '1px solid', borderColor: 'divider' }}>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell>Criterion</TableCell>
                              <TableCell>Current Score</TableCell>
                              <TableCell>Suggestion</TableCell>
                              <TableCell>Priority</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {smartCriteriaData.map((criterion) => {
                              const score = smartAnalysis?.scores?.[criterion.name] ?? 0;
                              const suggestion =
                                smartAnalysis?.suggestions?.[criterion.name] ?? 'Review this aspect.';
                              const priority = getPriorityLabel(score);
                              return (
                                <TableRow key={`improve-${criterion.name}`}>
                                  <TableCell>{criterion.name}</TableCell>
                                  <TableCell>{`${score}/3`}</TableCell>
                                  <TableCell>{suggestion}</TableCell>
                                  <TableCell>
                                    <Chip label={priority.text} color={priority.color} size="small" />
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                  )}
                  {smartTab === 2 && (
                    <Box>
                      <Typography variant="subtitle2" sx={{ mb: 1 }}>
                        Comparison Table
                      </Typography>
                      <TableContainer component={Paper} variant="outlined" sx={{ border: '1px solid', borderColor: 'divider' }}>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell>Aspect</TableCell>
                              <TableCell>Original</TableCell>
                              <TableCell>Improved</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            <TableRow>
                              <TableCell>Requirement</TableCell>
                              <TableCell>{smartAnalysis?.requirement ?? '—'}</TableCell>
                              <TableCell>{smartAnalysis?.improvedVersion ?? '—'}</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell>Score</TableCell>
                              <TableCell>{smartAnalysis?.percentage ?? 0}%</TableCell>
                              <TableCell>~90%</TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                  )}
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography variant="subtitle2">🔄 Before & After Comparison</Typography>
                  <Alert severity="success" sx={{ mt: 1 }}>
                    {smartAnalysis?.improvedVersion ?? 'Improved version available after analysis.'}
                  </Alert>
                  <Typography variant="subtitle2" sx={{ mt: 2 }}>
                    ✨ Improved Requirement Example:
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Achieve a customer satisfaction score of 4.5/5 (from current 3.8/5) within 9 months by reducing support response times to under 2 hours and implementing a comprehensive feedback system.
                  </Typography>
                  <Typography variant="subtitle2" sx={{ mt: 2 }}>
                    Why this is better:
                  </Typography>
                  <List dense>
                    <ListItem><ListItemText primary="✅ Specific - Clearly defines what needs to be done" /></ListItem>
                    <ListItem><ListItemText primary="✅ Measurable - Includes quantifiable metrics" /></ListItem>
                    <ListItem><ListItemText primary="✅ Achievable - Realistic with proper resources" /></ListItem>
                    <ListItem><ListItemText primary="✅ Relevant - Aligns with business objectives" /></ListItem>
                    <ListItem><ListItemText primary="✅ Time-bound - Has clear deadlines" /></ListItem>
                  </List>
                </Box>
                <Divider sx={{ my: 3 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Button
                      variant="outlined"
                      startIcon={<Download />}
                      onClick={() => downloadTextFile(`smart_analysis_${formatDateInput(new Date())}.txt`, smartAnalysis.reportText)}
                    >
                      Download Text Report
                    </Button>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Button
                      variant="outlined"
                      startIcon={<Download />}
                      onClick={() =>
                        downloadTextFile(
                          `smart_analysis_${formatDateInput(new Date())}.json`,
                          JSON.stringify(smartAnalysis, null, 2),
                          'application/json'
                        )
                      }
                    >
                      Download JSON Data
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            )}

            {smartHistory.length > 0 && (
              <Box sx={{ mt: 4 }}>
                <Typography variant="h6">Analysis History</Typography>
                {smartHistory.slice(-3).map((analysis, idx) => (
                  <Accordion key={`${analysis.timestamp}-${idx}`}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>
                        Analysis {idx + 1}: {analysis.requirement.slice(0, 40)}... ({analysis.percentage}%)
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography variant="body2">Original: {analysis.requirement}</Typography>
                      <Typography variant="body2">Score: {analysis.percentage}%</Typography>
                      <Typography variant="body2">Date: {analysis.timestamp.slice(0, 10)}</Typography>
                      <Paper sx={{ p: 2, mt: 2, backgroundColor: '#F8FAFC' }}>
                        <Typography variant="subtitle2">Radar Snapshot</Typography>
                        <Plot
                          data={[
                            {
                              type: 'scatterpolar',
                              r: Object.values(analysis.scores),
                              theta: Object.keys(analysis.scores),
                              fill: 'toself',
                              line: { color: '#3B82F6' }
                            }
                          ]}
                          layout={{
                            polar: { radialaxis: { visible: true, range: [0, 3] } },
                            showlegend: false,
                            height: 250
                          }}
                          config={{ displayModeBar: false }}
                          style={{ width: '100%' }}
                        />
                      </Paper>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Box>
            )}
          </Box>
        )}
      </Box>
    );
  };

  const renderToolsArtifacts = () => {
    const templates = [
      {
        name: 'Vision & Scope Document',
        icon: '🎯',
        purpose: 'Defines project vision, scope, and high-level requirements',
        sections: ['Project Vision', 'Business Objectives', 'Scope (In/Out)', 'Success Criteria', 'Assumptions & Constraints'],
        template: 'V1.0-TEMP',
        whenUsed: 'Project initiation, stakeholder alignment'
      },
      {
        name: 'Software Requirements Specification (SRS)',
        icon: '📋',
        purpose: 'Detailed specification of system requirements',
        sections: ['Introduction', 'Overall Description', 'Specific Requirements', 'External Interfaces', 'Appendices'],
        template: 'SRS-TEMP',
        whenUsed: 'Detailed requirements phase, development planning'
      },
      {
        name: 'User Story Template',
        icon: '📖',
        purpose: 'Captures user requirements in agile format',
        sections: ['As a [role]', 'I want to [action]', 'So that [benefit]', 'Acceptance Criteria', 'Notes'],
        template: 'US-TEMP',
        whenUsed: 'Agile projects, sprint planning'
      },
      {
        name: 'Use Case Specification',
        icon: '🔄',
        purpose: 'Describes system interactions from user perspective',
        sections: ['Use Case Name', 'Actors', 'Preconditions', 'Basic Flow', 'Alternative Flows', 'Postconditions'],
        template: 'UC-TEMP',
        whenUsed: 'Complex workflows, business process modeling'
      },
      {
        name: 'Non-Functional Requirements Catalog',
        icon: '🏆',
        purpose: 'Documents quality attributes and system constraints',
        sections: ['Performance', 'Security', 'Usability', 'Reliability', 'Maintainability', 'Scalability'],
        template: 'NFR-TEMP',
        whenUsed: 'All projects, architecture definition'
      }
    ];

    const visualizationTools = [
      {
        name: 'Traceability Matrix',
        icon: '🔗',
        purpose: 'Visualizes relationships between requirements and other artifacts',
        format: 'Excel/Google Sheets table',
        benefits: ['Impact analysis', 'Coverage verification', 'Change tracking'],
        example: 'Business Goal → User Need → System Requirement → Test Case'
      },
      {
        name: 'Requirement Hierarchy',
        icon: '🏗️',
        purpose: 'Shows requirement levels and relationships',
        format: 'Tree diagram / Mermaid flowchart',
        benefits: ['Understanding scope', 'Identifying gaps', 'Communication tool'],
        example: 'Business → User → Functional → Non-Functional'
      },
      {
        name: 'User Story Map',
        icon: '🗺️',
        purpose: 'Organizes user stories along user journey timeline',
        format: 'Horizontal timeline with user activities',
        benefits: ['Release planning', 'Prioritization', 'User-centric view'],
        example: 'Discovery → Evaluation → Purchase → Support'
      },
      {
        name: 'Process Flow Diagram',
        icon: '🔄',
        purpose: 'Visualizes business processes and system interactions',
        format: 'BPMN / Flowchart',
        benefits: ['Process understanding', 'Gap identification', 'Automation opportunities'],
        example: 'Start → Step 1 → Decision → Step 2 → End'
      },
      {
        name: 'Gantt Chart',
        icon: '📅',
        purpose: 'Shows requirement implementation timeline',
        format: 'Timeline bars',
        benefits: ['Schedule visualization', 'Dependency management', 'Progress tracking'],
        example: 'Requirements gathering → Design → Development → Testing'
      }
    ];

    const statusData = useMemo(() => {
      const { totalReqs, approvedPct } = managementMetrics;
      const approved = Math.round((totalReqs * approvedPct) / 100);
      const inProgress = Math.round(totalReqs * 0.2);
      const inReview = Math.round(totalReqs * 0.1);
      const draft = Math.round(totalReqs * 0.05);
      const remaining = Math.max(
        totalReqs - (approved + inProgress + inReview + draft),
        0
      );
      return {
        labels: ['Approved', 'In Progress', 'In Review', 'Draft', 'Rejected'],
        values: [approved, inProgress, inReview, draft, remaining]
      };
    }, [managementMetrics]);

    const scatterData = useMemo(() => {
      const requirements = Array.from({ length: 20 }, (_, i) =>
        `REQ-${String(i + 1).padStart(3, '0')}`
      );
      return {
        requirements,
        value: requirements.map(() => Math.floor(Math.random() * 8) + 3),
        effort: requirements.map(() => Math.floor(Math.random() * 9) + 1),
        colors: requirements.map(() => '#3B82F6')
      };
    }, [managementMetrics]);

    const handleGenerateTemplate = () => {
      let output = `# ${customTemplateName}\nType: ${customTemplateType}\nGenerated: ${new Date().toISOString()}\n\n`;
      if (includeInstructions) {
        output += 'INSTRUCTIONS:\nFill in each section below with appropriate information.\n\n';
      }
      output += 'SECTIONS:\n';
      customTemplateSections.split('\n').forEach((section, index) => {
        output += `\n${index + 1}. ${section}\n${'='.repeat(40)}\n\n[CONTENT HERE]\n`;
      });
      if (includeExamples) {
        output += '\nEXAMPLES:\n- Example requirement 1\n- Example requirement 2\n';
      }
      if (includeVersioning) {
        output += '\nVERSION HISTORY:\n1.0 Initial version\n';
      }
      setCustomTemplateOutput(output);
    };

    const handleGenerateTraceMatrix = () => {
      const sources = traceSources.split('\n').map((item) => item.trim()).filter(Boolean);
      const targets = traceTargets.split('\n').map((item) => item.trim()).filter(Boolean);
      const rows = [];
      for (let i = 0; i < Math.min(3, sources.length); i += 1) {
        for (let j = 0; j < Math.min(3, targets.length); j += 1) {
          const rel = traceRelationships.length ? traceRelationships[i % traceRelationships.length] : 'Supports';
          rows.push({ source: sources[i], target: targets[j], relationship: rel });
        }
      }
      setTraceMatrix(rows);
    };

    const handleGenerateProcessFlow = () => {
      const steps = processSteps.split('\n').map((item) => item.trim()).filter(Boolean);
      const shapes = steps.map((step) => {
        if (step.includes('Start') || step.includes('End')) {
          return { step, color: '#10B981', shape: 'pill' };
        }
        if (step.includes('Check') || step.includes('Validate')) {
          return { step, color: '#F59E0B', shape: 'diamond' };
        }
        return { step, color: '#3B82F6', shape: 'rect' };
      });
      setProcessFlow(shapes);
    };

    const handleGenerateTimeline = () => {
      const data = timelineItems.map((item) => {
        const start = new Date(item.start);
        const end = new Date(item.end);
        const duration = (end - start) / (1000 * 60 * 60 * 24);
        return {
          x: [duration],
          y: [item.name],
          base: [item.start],
          type: 'bar',
          orientation: 'h',
          marker: {
            color: timelineSettings.colorBy === 'Duration' ? duration : item.progress,
            colorscale: 'Viridis'
          },
          hovertemplate: `${item.name}<br>Start: ${item.start}<br>End: ${item.end}<br>Progress: ${item.progress}%<extra></extra>`
        };
      });

      const shapes = timelineSettings.showProgress
        ? timelineItems.map((item, index) => {
            const start = new Date(item.start);
            const end = new Date(item.end);
            const progressDate = new Date(start.getTime() + (end - start) * (item.progress / 100));
            return {
              type: 'line',
              x0: progressDate.toISOString().slice(0, 10),
              x1: progressDate.toISOString().slice(0, 10),
              y0: index - 0.4,
              y1: index + 0.4,
              line: { color: 'red', width: 2 }
            };
          })
        : [];

      setTimelineChart({
        data,
        layout: {
          title: timelineSettings.title,
          barmode: 'stack',
          xaxis: { title: 'Timeline' },
          yaxis: { autorange: 'reversed' },
          height: 400,
          shapes
        }
      });

      const totalDuration = timelineItems.reduce((acc, item) => {
        const start = new Date(item.start);
        const end = new Date(item.end);
        return acc + (end - start) / (1000 * 60 * 60 * 24);
      }, 0);
      const avgProgress =
        timelineItems.reduce((acc, item) => acc + item.progress, 0) / (timelineItems.length || 1);
      const overlapping = timelineItems.reduce((acc, item, index) => {
        const start = new Date(item.start);
        const end = new Date(item.end);
        for (let j = index + 1; j < timelineItems.length; j += 1) {
          const otherStart = new Date(timelineItems[j].start);
          const otherEnd = new Date(timelineItems[j].end);
          if (start <= otherEnd && otherStart <= end) {
            acc += 1;
          }
        }
        return acc;
      }, 0);

      setTimelineStats({ totalDuration, avgProgress, overlapping });
    };

    const handleGenerateHierarchyChart = () => {
      const lines = hierarchyStructure.split('\n').filter((line) => line.trim());
      const hierarchy = {};
      const path = [];
      lines.forEach((line) => {
        const indent = line.length - line.trimStart().length;
        const level = Math.floor(indent / 2);
        const nodeName = line.trim();
        path.length = level;
        path.push(nodeName);
        if (level === 0) {
          hierarchy[nodeName] = [];
        } else {
          const parent = path[level - 1];
          hierarchy[parent] = hierarchy[parent] || [];
          hierarchy[parent].push(nodeName);
        }
      });

      const labels = [];
      const parents = [];
      const values = [];

      Object.entries(hierarchy).forEach(([root, children]) => {
        labels.push(root);
        parents.push('');
        values.push(children.length || 1);
        children.forEach((child) => {
          labels.push(child);
          parents.push(root);
          const grandChildren = hierarchy[child] || [];
          values.push(grandChildren.length || 1);
          grandChildren.forEach((grandChild) => {
            labels.push(grandChild);
            parents.push(child);
            values.push(1);
          });
        });
      });

      const traceType = chartType === 'Tree' ? 'treemap' : chartType.toLowerCase();
      setHierarchyChart({
        labels,
        parents,
        values,
        type: traceType,
        title: chartTitle
      });

      const totalNodes = labels.length;
      const leafNodes = labels.filter((label) => !hierarchy[label]).length;
      const maxDepth = Math.max(
        ...labels.map((label) => {
          let depth = 0;
          let current = label;
          while (parents[labels.indexOf(current)]) {
            depth += 1;
            current = parents[labels.indexOf(current)];
          }
          return depth + 1;
        })
      );
      setHierarchyStats({ totalNodes, leafNodes, maxDepth, hierarchy, labels, parents, values });
    };

    return (
      <Box>
        <Typography variant="h4" gutterBottom color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Build /> Tools & Artifacts
        </Typography>

        <Typography variant="body1" paragraph>
          This section covers the essential tools, templates, and artifacts used in effective requirement management.
          Each artifact serves a specific purpose in the requirement lifecycle.
        </Typography>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Select Artifact Category</InputLabel>
          <Select value={selectedArtifactCategory} onChange={(e) => setSelectedArtifactCategory(e.target.value)} label="Select Artifact Category">
            {['Documentation Templates', 'Visualization Tools', 'Collaboration Tools', 'Management Tools', 'Validation Tools'].map(
              (category) => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              )
            )}
          </Select>
        </FormControl>

        {selectedArtifactCategory === 'Documentation Templates' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              📝 Documentation Templates
            </Typography>
            {templates.map((template) => (
              <Accordion key={template.name}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>
                    {template.icon} {template.name} ({template.template})
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={8}>
                      <Typography variant="body2" paragraph>
                        <strong>Purpose:</strong> {template.purpose}
                      </Typography>
                      <Typography variant="body2" paragraph>
                        <strong>When Used:</strong> {template.whenUsed}
                      </Typography>
                      <Typography variant="body2" gutterBottom>
                        <strong>Key Sections:</strong>
                      </Typography>
                      <List dense>
                        {template.sections.map((section) => (
                          <ListItem key={section}>
                            <ListItemText primary={`- ${section}`} />
                          </ListItem>
                        ))}
                      </List>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<Download />}
                        onClick={() => {
                          let templateContent = `# ${template.name}\nTemplate: ${template.template}\n\nPURPOSE:\n${template.purpose}\n\nWHEN TO USE:\n${template.whenUsed}\n\nKEY SECTIONS:\n`;
                          template.sections.forEach((section) => {
                            templateContent += `- ${section}\n`;
                          });
                          templateContent += `\n\nINSTRUCTIONS:\n1. Fill in each section with relevant information\n2. Review with stakeholders\n3. Update as requirements evolve\n4. Maintain version control\n\nCreated: ${formatDateInput(new Date())}\n`;
                          downloadTextFile(`${template.template}.txt`, templateContent);
                        }}
                      >
                        Download Template
                      </Button>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Custom Template Generator
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Template Name"
                  value={customTemplateName}
                  onChange={(event) => setCustomTemplateName(event.target.value)}
                  sx={{ mb: 2 }}
                />
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Template Type</InputLabel>
                  <Select value={customTemplateType} label="Template Type" onChange={(event) => setCustomTemplateType(event.target.value)}>
                    {['Business Requirements', 'Technical Specifications', 'User Stories', 'Test Cases', 'Meeting Notes'].map(
                      (type) => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </FormControl>
                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  label="Define Sections (one per line)"
                  value={customTemplateSections}
                  onChange={(event) => setCustomTemplateSections(event.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={<Checkbox checked={includeExamples} onChange={(event) => setIncludeExamples(event.target.checked)} />}
                  label="Include examples"
                />
                <FormControlLabel
                  control={<Checkbox checked={includeInstructions} onChange={(event) => setIncludeInstructions(event.target.checked)} />}
                  label="Include instructions"
                />
                <FormControlLabel
                  control={<Checkbox checked={includeVersioning} onChange={(event) => setIncludeVersioning(event.target.checked)} />}
                  label="Include version control"
                />
                <Button variant="contained" sx={{ mt: 2 }} onClick={handleGenerateTemplate}>
                  Generate Custom Template
                </Button>
                {customTemplateOutput && (
                  <Button
                    variant="outlined"
                    sx={{ mt: 2, ml: 2 }}
                    startIcon={<Download />}
                    onClick={() =>
                      downloadTextFile(`${customTemplateName.replace(/\s+/g, '_')}.txt`, customTemplateOutput)
                    }
                  >
                    Download Template
                  </Button>
                )}
              </Grid>
            </Grid>
            {customTemplateOutput && (
              <Paper sx={{ p: 2, mt: 3, bgcolor: 'grey.100', whiteSpace: 'pre-wrap' }}>
                {customTemplateOutput}
              </Paper>
            )}
          </Box>
        )}

        {selectedArtifactCategory === 'Visualization Tools' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              📊 Visualization Tools
            </Typography>
            <Grid container spacing={2}>
              {visualizationTools.map((tool) => (
                <Grid item xs={12} md={4} key={tool.name}>
                  <Card sx={{ p: 2, height: '100%' }}>
                    <Typography variant="h4" textAlign="center">
                      {tool.icon}
                    </Typography>
                    <Typography variant="h6" textAlign="center" gutterBottom>
                      {tool.name}
                    </Typography>
                    <Typography variant="body2" textAlign="center" color="text.secondary">
                      {tool.purpose}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Create Your Own Visualization
            </Typography>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Select Visualization Type</InputLabel>
              <Select value={vizType} label="Select Visualization Type" onChange={(event) => setVizType(event.target.value)}>
                {['Traceability Matrix', 'Process Flow', 'Timeline', 'Hierarchy Chart'].map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {vizType === 'Traceability Matrix' && (
              <Box>
                <Typography variant="subtitle1">Build a Traceability Matrix</Typography>
                <Grid container spacing={2} sx={{ my: 1 }}>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      multiline
                      rows={6}
                      label="Source Items"
                      value={traceSources}
                      onChange={(event) => setTraceSources(event.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      multiline
                      rows={6}
                      label="Target Items"
                      value={traceTargets}
                      onChange={(event) => setTraceTargets(event.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth>
                      <InputLabel>Relationship Types</InputLabel>
                      <Select
                        multiple
                        value={traceRelationships}
                        label="Relationship Types"
                        onChange={(event) => setTraceRelationships(event.target.value)}
                        renderValue={(selected) => (
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                            {selected.map((value) => (
                              <Chip key={value} label={value} size="small" />
                            ))}
                          </Box>
                        )}
                      >
                        {['Supports', 'Depends On', 'Validates', 'Implements', 'Tests'].map((rel) => (
                          <MenuItem key={rel} value={rel}>
                            <Checkbox checked={traceRelationships.includes(rel)} />
                            {rel}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <Button variant="contained" sx={{ mt: 2 }} onClick={handleGenerateTraceMatrix}>
                      Generate Matrix
                    </Button>
                  </Grid>
                </Grid>

                {traceMatrix.length > 0 && (
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Source</TableCell>
                        <TableCell>Relationship</TableCell>
                        <TableCell>Target</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {traceMatrix.map((row, index) => (
                        <TableRow key={`${row.source}-${index}`}>
                          <TableCell>{row.source}</TableCell>
                          <TableCell>
                            <Chip label={row.relationship} size="small" color="success" />
                          </TableCell>
                          <TableCell>{row.target}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </Box>
            )}

            {vizType === 'Process Flow' && (
              <Box>
                <Typography variant="subtitle1">Create a Process Flow</Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  label="Process Steps (one per line)"
                  value={processSteps}
                  onChange={(event) => setProcessSteps(event.target.value)}
                />
                <Button variant="contained" sx={{ mt: 2 }} onClick={handleGenerateProcessFlow}>
                  Generate Process Flow
                </Button>

                {processFlow.length > 0 && (
                  <Box sx={{ mt: 3 }}>
                    {processFlow.map((step, index) => (
                      <Box key={`${step.step}-${index}`} sx={{ textAlign: 'center' }}>
                        <Paper
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            px: 3,
                            py: 1,
                            bgcolor: step.color,
                            color: 'white',
                            borderRadius: step.shape === 'pill' ? 5 : step.shape === 'diamond' ? 1 : 2,
                            transform: step.shape === 'diamond' ? 'rotate(45deg)' : 'none',
                            minWidth: step.shape === 'diamond' ? 80 : 'auto',
                            minHeight: step.shape === 'diamond' ? 80 : 'auto'
                          }}
                        >
                          <Typography variant="body2" sx={{ transform: step.shape === 'diamond' ? 'rotate(-45deg)' : 'none' }}>
                            {step.step.replace('Check ', '').replace('Validate ', '')}
                          </Typography>
                        </Paper>
                        {index < processFlow.length - 1 && <Typography variant="h5" color="text.secondary">↓</Typography>}
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            )}

            {vizType === 'Timeline' && (
              <Box>
                <Typography variant="subtitle1">Create a Timeline Visualization</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Number of timeline items"
                      type="number"
                      value={timelineCount}
                      onChange={(event) => setTimelineCount(Number(event.target.value))}
                      inputProps={{ min: 1, max: 10 }}
                      sx={{ mb: 2 }}
                    />
                    {timelineItems.map((item, index) => (
                      <Paper key={item.name} sx={{ p: 2, mb: 2 }}>
                        <TextField
                          fullWidth
                          label={`Item ${index + 1} Name`}
                          value={item.name}
                          onChange={(event) => {
                            const updated = [...timelineItems];
                            updated[index].name = event.target.value;
                            setTimelineItems(updated);
                          }}
                          sx={{ mb: 1 }}
                        />
                        <TextField
                          fullWidth
                          type="date"
                          label="Start Date"
                          value={item.start}
                          InputLabelProps={{ shrink: true }}
                          onChange={(event) => {
                            const updated = [...timelineItems];
                            updated[index].start = event.target.value;
                            setTimelineItems(updated);
                          }}
                          sx={{ mb: 1 }}
                        />
                        <TextField
                          fullWidth
                          type="date"
                          label="End Date"
                          value={item.end}
                          InputLabelProps={{ shrink: true }}
                          onChange={(event) => {
                            const updated = [...timelineItems];
                            updated[index].end = event.target.value;
                            setTimelineItems(updated);
                          }}
                          sx={{ mb: 1 }}
                        />
                        <Typography variant="caption">Progress (%)</Typography>
                        <Slider
                          value={item.progress}
                          min={0}
                          max={100}
                          onChange={(_, value) => {
                            const updated = [...timelineItems];
                            updated[index].progress = value;
                            setTimelineItems(updated);
                          }}
                        />
                      </Paper>
                    ))}
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={timelineSettings.showProgress}
                          onChange={(event) =>
                            setTimelineSettings((prev) => ({ ...prev, showProgress: event.target.checked }))
                          }
                        />
                      }
                      label="Show progress bars"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={timelineSettings.showDependencies}
                          onChange={(event) =>
                            setTimelineSettings((prev) => ({ ...prev, showDependencies: event.target.checked }))
                          }
                        />
                      }
                      label="Show dependencies"
                    />
                    <FormControl fullWidth sx={{ mt: 1 }}>
                      <InputLabel>Color items by</InputLabel>
                      <Select
                        value={timelineSettings.colorBy}
                        label="Color items by"
                        onChange={(event) =>
                          setTimelineSettings((prev) => ({ ...prev, colorBy: event.target.value }))
                        }
                      >
                        {['Progress', 'Duration', 'Category'].map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <TextField
                      fullWidth
                      label="Timeline Title"
                      value={timelineSettings.title}
                      onChange={(event) =>
                        setTimelineSettings((prev) => ({ ...prev, title: event.target.value }))
                      }
                      sx={{ mt: 2 }}
                    />
                    <Button variant="contained" sx={{ mt: 2 }} onClick={handleGenerateTimeline}>
                      Generate Timeline
                    </Button>
                  </Grid>
                </Grid>

                {timelineChart && (
                  <Box sx={{ mt: 3 }}>
                    <Plot data={timelineChart.data} layout={timelineChart.layout} style={{ width: '100%' }} />
                    {timelineStats && (
                      <Grid container spacing={2} sx={{ mt: 2 }}>
                        <Grid item xs={12} md={4}>
                          <Typography variant="body2">Total Duration: {timelineStats.totalDuration.toFixed(0)} days</Typography>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Typography variant="body2">Average Progress: {timelineStats.avgProgress.toFixed(1)}%</Typography>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Typography variant="body2">Overlapping Items: {timelineStats.overlapping}</Typography>
                        </Grid>
                      </Grid>
                    )}
                    <Button
                      variant="outlined"
                      startIcon={<Download />}
                      sx={{ mt: 2 }}
                      onClick={() => {
                        const exportData = {
                          timelineItems,
                          settings: timelineSettings,
                          statistics: timelineStats,
                          timestamp: new Date().toISOString()
                        };
                        downloadTextFile(
                          `timeline_${formatDateInput(new Date())}.json`,
                          JSON.stringify(exportData, null, 2),
                          'application/json'
                        );
                      }}
                    >
                      Export Timeline Data
                    </Button>
                  </Box>
                )}
              </Box>
            )}

            {vizType === 'Hierarchy Chart' && (
              <Box>
                <Typography variant="subtitle1">Create a Hierarchy Chart</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      multiline
                      rows={8}
                      label="Hierarchy Structure (indent with spaces)"
                      value={hierarchyStructure}
                      onChange={(event) => setHierarchyStructure(event.target.value)}
                    />
                    <FormControl fullWidth sx={{ mt: 2 }}>
                      <InputLabel>Chart Type</InputLabel>
                      <Select value={chartType} label="Chart Type" onChange={(event) => setChartType(event.target.value)}>
                        {['Tree', 'Sunburst', 'Treemap', 'Icicle'].map((type) => (
                          <MenuItem key={type} value={type}>
                            {type}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Color Scheme</InputLabel>
                      <Select value={colorScheme} label="Color Scheme" onChange={(event) => setColorScheme(event.target.value)}>
                        {['Viridis', 'Plasma', 'Rainbow', 'Set3', 'Pastel'].map((scheme) => (
                          <MenuItem key={scheme} value={scheme}>
                            {scheme}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <FormControl fullWidth sx={{ mt: 2 }}>
                      <InputLabel>Orientation</InputLabel>
                      <Select value={orientation} label="Orientation" onChange={(event) => setOrientation(event.target.value)}>
                        {['Top to Bottom', 'Left to Right', 'Radial'].map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    <TextField
                      fullWidth
                      label="Chart Title"
                      value={chartTitle}
                      onChange={(event) => setChartTitle(event.target.value)}
                      sx={{ mt: 2 }}
                    />
                    <Button variant="contained" sx={{ mt: 2 }} onClick={handleGenerateHierarchyChart}>
                      Generate Hierarchy Chart
                    </Button>
                  </Grid>
                </Grid>

                {hierarchyChart && (
                  <Box sx={{ mt: 3 }}>
                    <Plot
                      data={[
                        {
                          type: hierarchyChart.type,
                          labels: hierarchyChart.labels,
                          parents: hierarchyChart.parents,
                          values: hierarchyChart.values,
                          marker: { colorscale: colorScheme.toLowerCase() },
                          textinfo: 'label+value'
                        }
                      ]}
                      layout={{ title: hierarchyChart.title, height: 500 }}
                      style={{ width: '100%' }}
                    />
                    {hierarchyStats && (
                      <Grid container spacing={2} sx={{ mt: 2 }}>
                        <Grid item xs={12} md={4}>
                          <Typography variant="body2">Total Nodes: {hierarchyStats.totalNodes}</Typography>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Typography variant="body2">Leaf Nodes: {hierarchyStats.leafNodes}</Typography>
                        </Grid>
                        <Grid item xs={12} md={4}>
                          <Typography variant="body2">Max Depth: {hierarchyStats.maxDepth}</Typography>
                        </Grid>
                      </Grid>
                    )}
                    <Typography variant="subtitle2">Text Representation</Typography>
                    <Paper sx={{ p: 2, bgcolor: 'grey.100', whiteSpace: 'pre-wrap' }}>{hierarchyStructure}</Paper>
                    {hierarchyStats && (
                      <Button
                        variant="outlined"
                        startIcon={<Download />}
                        sx={{ mt: 2 }}
                        onClick={() => {
                          const exportData = {
                            hierarchy: hierarchyStats.hierarchy,
                            plotlyData: {
                              labels: hierarchyStats.labels,
                              parents: hierarchyStats.parents,
                              values: hierarchyStats.values
                            },
                            settings: { chartType, colorScheme, orientation, title: chartTitle },
                            analysis: {
                              totalNodes: hierarchyStats.totalNodes,
                              leafNodes: hierarchyStats.leafNodes,
                              maxDepth: hierarchyStats.maxDepth
                            },
                            timestamp: new Date().toISOString()
                          };
                          downloadTextFile(
                            `hierarchy_${formatDateInput(new Date())}.json`,
                            JSON.stringify(exportData, null, 2),
                            'application/json'
                          );
                        }}
                      >
                        Export Hierarchy Data
                      </Button>
                    )}
                  </Box>
                )}
              </Box>
            )}
          </Box>
        )}

        {selectedArtifactCategory === 'Collaboration Tools' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              👥 Collaboration Tools
            </Typography>

            {collaborationTools.map((tool) => (
              <Accordion key={tool.name}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>
                    {tool.icon} {tool.name}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={8}>
                      <Typography variant="body2" paragraph>
                        <strong>Purpose:</strong> {tool.purpose}
                      </Typography>
                      <Typography variant="body2" gutterBottom>
                        <strong>Benefits:</strong>
                      </Typography>
                      <List dense>
                        {tool.benefits.map((benefit) => (
                          <ListItem key={`${tool.name}-${benefit}`}>
                            <ListItemText primary={`- ${benefit}`} />
                          </ListItem>
                        ))}
                      </List>
                      <Typography variant="body2">
                        <strong>Example:</strong> {tool.example}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography variant="body2" gutterBottom>
                        <strong>Template:</strong>
                      </Typography>
                      <Paper sx={{ bgcolor: 'grey.900', color: 'white', p: 1, fontFamily: 'monospace' }}>
                        {tool.template}
                      </Paper>
                      <Button
                        variant="outlined"
                        sx={{ mt: 2 }}
                        onClick={() => alert(`Opening ${tool.name} template...`)}
                      >
                        Try {tool.name}
                      </Button>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              🗓️ Workshop Planner Tool
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Workshop Type</InputLabel>
                  <Select
                    value={workshopType}
                    label="Workshop Type"
                    onChange={(event) => setWorkshopType(event.target.value)}
                  >
                    {Object.keys(workshopAgendas).map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Typography variant="caption">Duration (hours)</Typography>
                <Slider
                  value={workshopDuration}
                  min={0.5}
                  max={8}
                  step={0.5}
                  onChange={(_, value) => setWorkshopDuration(value)}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  type="number"
                  label="Number of Participants"
                  value={workshopParticipants}
                  onChange={(event) => setWorkshopParticipants(Number(event.target.value))}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Workshop Objectives"
                  multiline
                  rows={4}
                  value={workshopObjectives}
                  onChange={(event) => setWorkshopObjectives(event.target.value)}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Success Criteria"
                  value={workshopSuccessCriteria}
                  onChange={(event) => setWorkshopSuccessCriteria(event.target.value)}
                />
              </Grid>
            </Grid>

            <Button
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() => {
                const agenda = workshopAgendas[workshopType] || [];
                setWorkshopPlan({
                  type: workshopType,
                  duration: workshopDuration,
                  participants: workshopParticipants,
                  objectives: workshopObjectives,
                  successCriteria: workshopSuccessCriteria,
                  agenda
                });
              }}
            >
              Generate Workshop Plan
            </Button>

            {workshopPlan && (
              <Paper sx={{ p: 3, mt: 3, backgroundColor: 'grey.50' }}>
                <Typography variant="h6">{workshopPlan.type} Workshop Plan</Typography>
                <Grid container spacing={2} sx={{ mt: 2 }}>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2">Details</Typography>
                    <Typography variant="body2">Duration: {workshopPlan.duration} hours</Typography>
                    <Typography variant="body2">Participants: {workshopPlan.participants}</Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2">Objectives</Typography>
                    <Typography variant="body2">{workshopPlan.objectives}</Typography>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="subtitle2">Success Criteria</Typography>
                    <Typography variant="body2">{workshopPlan.successCriteria}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="subtitle2">Agenda</Typography>
                    <List dense>
                      {workshopPlan.agenda.map((item) => (
                        <ListItem key={item}>
                          <ListItemText primary={item} />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                </Grid>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                  {['Whiteboard', 'Sticky Notes', 'Timer', 'Voting Dots', 'Flip Charts'].map((tool) => (
                    <Chip key={tool} label={tool} />
                  ))}
                </Box>
                <Button
                  variant="outlined"
                  startIcon={<Download />}
                  sx={{ mt: 2 }}
                  onClick={() => {
                    let planText = `WORKSHOP PLAN
Type: ${workshopPlan.type}
Duration: ${workshopPlan.duration} hours
Participants: ${workshopPlan.participants}
Objectives: ${workshopPlan.objectives}

AGENDA:
`;
                    workshopPlan.agenda.forEach((item) => {
                      planText += `- ${item}\n`;
                    });
                    planText += `\nSUCCESS CRITERIA: ${workshopPlan.successCriteria}`;
                    downloadTextFile(`workshop_plan_${formatDateInput(new Date())}.txt`, planText);
                  }}
                >
                  Download Workshop Plan
                </Button>
              </Paper>
            )}
          </Box>
        )}

        {selectedArtifactCategory === 'Management Tools' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              📋 Management Tools
            </Typography>

            {managementTools.map((tool) => (
              <Accordion key={tool.name}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>
                    {tool.icon} {tool.name}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={8}>
                      <Typography variant="body2" paragraph>
                        <strong>Purpose:</strong> {tool.purpose}
                      </Typography>
                      <Typography variant="body2" gutterBottom>
                        <strong>Benefits:</strong>
                      </Typography>
                      <List dense>
                        {tool.benefits.map((benefit) => (
                          <ListItem key={`${tool.name}-${benefit}`}>
                            <ListItemText primary={`- ${benefit}`} />
                          </ListItem>
                        ))}
                      </List>
                      <Typography variant="body2">
                        <strong>Best Practice:</strong> {tool.bestPractice}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography variant="body2" gutterBottom>
                        <strong>Structure:</strong>
                      </Typography>
                      <Paper sx={{ bgcolor: 'grey.900', color: 'white', p: 1, fontFamily: 'monospace' }}>
                        {tool.structure}
                      </Paper>
                      <Button
                        variant="outlined"
                        sx={{ mt: 2 }}
                        onClick={() => {
                          setManagementReport(`Created ${tool.name} template for quick capture.`);
                        }}
                      >
                        Create {tool.name}
                      </Button>
                      {managementReport && (
                        <Typography variant="caption" display="block">
                          {managementReport}
                        </Typography>
                      )}
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Management Dashboard Simulator
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  type="number"
                  label="Total Requirements"
                  value={managementMetrics.totalReqs}
                  onChange={(event) =>
                    setManagementMetrics((prev) => ({ ...prev, totalReqs: Number(event.target.value) || 0 }))
                  }
                />
                <Paper sx={{ mt: 2, p: 2, textAlign: 'center' }}>
                  <Typography variant="h6">{managementMetrics.totalReqs}</Typography>
                  <Typography variant="caption">Requirements</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={3}>
                <Typography variant="caption">Approved %</Typography>
                <Slider
                  value={managementMetrics.approvedPct}
                  min={0}
                  max={100}
                  onChange={(_, value) =>
                    setManagementMetrics((prev) => ({ ...prev, approvedPct: value }))
                  }
                />
                <Typography variant="body2">{managementMetrics.approvedPct}% Approved</Typography>
              </Grid>
              <Grid item xs={12} md={3}>
                <Typography variant="caption">High Priority %</Typography>
                <Slider
                  value={managementMetrics.highPriorityPct}
                  min={0}
                  max={100}
                  onChange={(_, value) =>
                    setManagementMetrics((prev) => ({ ...prev, highPriorityPct: value }))
                  }
                />
                <Typography variant="body2">{managementMetrics.highPriorityPct}% High Priority</Typography>
              </Grid>
              <Grid item xs={12} md={3}>
                <Typography variant="caption">Avg Value Score</Typography>
                <Slider
                  value={managementMetrics.avgValue}
                  min={1}
                  max={10}
                  onChange={(_, value) =>
                    setManagementMetrics((prev) => ({ ...prev, avgValue: value }))
                  }
                />
                <Typography variant="body2">{managementMetrics.avgValue}/10</Typography>
              </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={12} md={6}>
                <Plot
                  data={[
                    {
                      type: 'pie',
                      labels: statusData.labels,
                      values: statusData.values,
                      marker: { colors: ['#10B981', '#F59E0B', '#3B82F6', '#EF4444', '#6B7280'] },
                      textinfo: 'label+percent'
                    }
                  ]}
                  layout={{ title: 'Requirement Status Distribution', height: 350 }}
                  style={{ width: '100%' }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Plot
                  data={[
                    {
                      x: scatterData.effort,
                      y: scatterData.value,
                      mode: 'markers',
                      type: 'scatter',
                      text: scatterData.requirements,
                      marker: { size: 12, color: scatterData.colors }
                    }
                  ]}
                  layout={{
                    title: 'Value vs Effort Analysis',
                    xaxis: { title: 'Effort Score' },
                    yaxis: { title: 'Value Score' },
                    height: 350
                  }}
                  style={{ width: '100%' }}
                />
              </Grid>
            </Grid>

            <Typography variant="h6" sx={{ mt: 3 }}>
              ⚠️ Risk Assessment Matrix
            </Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Risk ID</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Probability</TableCell>
                  <TableCell>Impact</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {riskEntries.map((risk) => (
                  <TableRow key={risk.id}>
                    <TableCell>{risk.id}</TableCell>
                    <TableCell>{risk.description}</TableCell>
                    <TableCell>{risk.probability}</TableCell>
                    <TableCell>{risk.impact}</TableCell>
                    <TableCell>{risk.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <Button
              variant="contained"
              sx={{ mt: 3 }}
              startIcon={<Download />}
              onClick={() => {
                let report = `MANAGEMENT DASHBOARD REPORT
Generated: ${new Date().toISOString()}

OVERVIEW:
Total Requirements: ${managementMetrics.totalReqs}
Approved: ${managementMetrics.approvedPct}%
High Priority: ${managementMetrics.highPriorityPct}%
Average Value Score: ${managementMetrics.avgValue}/10

STATUS BREAKDOWN:
`;
                statusData.labels.forEach((label, idx) => {
                  report += `${label}: ${statusData.values[idx]}\n`;
                });
                report += '\nRISK ASSESSMENT:\n';
                riskEntries.forEach((risk) => {
                  report += `- ${risk.id}: ${risk.description} (Probability: ${risk.probability}, Impact: ${risk.impact}, Status: ${risk.status})\n`;
                });
                report += '\nRECOMMENDATIONS:\n';
                if (managementMetrics.approvedPct < 50) {
                  report += '- Focus on requirement approval process\n';
                }
                if (managementMetrics.highPriorityPct > 40) {
                  report += '- Review priority assignments (too many high priority items)\n';
                }
                if (managementMetrics.avgValue < 6) {
                  report += '- Reassess the value of requirements\n';
                }
                downloadTextFile(`dashboard_report_${formatDateInput(new Date())}.txt`, report);
              }}
            >
              Export Dashboard Report
            </Button>
          </Box>
        )}

        {selectedArtifactCategory === 'Validation Tools' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              ✅ Validation Tools
            </Typography>

            {validationTools.map((tool) => (
              <Accordion key={tool.name}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>
                    {tool.icon} {tool.name}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={8}>
                      <Typography variant="body2" paragraph>
                        <strong>Purpose:</strong> {tool.purpose}
                      </Typography>
                      <Typography variant="body2" gutterBottom>
                        <strong>Benefits:</strong>
                      </Typography>
                      <List dense>
                        {tool.benefits.map((benefit) => (
                          <ListItem key={`${tool.name}-${benefit}`}>
                            <ListItemText primary={`- ${benefit}`} />
                          </ListItem>
                        ))}
                      </List>
                      <Typography variant="body2">
                        <strong>Usage:</strong> {tool.usage}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography variant="body2" gutterBottom>
                        <strong>Template/Checklist:</strong>
                      </Typography>
                      <Paper sx={{ bgcolor: 'grey.900', color: 'white', p: 1, fontFamily: 'monospace' }}>
                        {tool.checklist}
                      </Paper>
                      <Button
                        variant="outlined"
                        sx={{ mt: 2 }}
                        onClick={() => alert(`Using ${tool.name} for validation...`)}
                      >
                        Validate with {tool.name}
                      </Button>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              🧪 Requirement Validation Simulator
            </Typography>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Select a requirement</InputLabel>
              <Select
                value={validationSample}
                label="Select a requirement"
                onChange={(event) => setValidationSample(event.target.value)}
              >
                {validationSamples.map((sample) => (
                  <MenuItem key={sample} value={sample}>
                    {sample}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {validationCriteria.map((criterion) => (
              <Accordion key={criterion.id} defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>
                    {criterion.id}: {criterion.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <RadioGroup
                    row
                    value={validationResponses[criterion.id].meets}
                    onChange={(event) =>
                      setValidationResponses((prev) => ({
                        ...prev,
                        [criterion.id]: { ...prev[criterion.id], meets: event.target.value }
                      }))
                    }
                  >
                    {['Yes', 'Partially', 'No'].map((option) => (
                      <FormControlLabel
                        key={option}
                        value={option}
                        control={<Radio />}
                        label={option}
                      />
                    ))}
                  </RadioGroup>
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Feedback"
                    value={validationResponses[criterion.id].feedback}
                    onChange={(event) =>
                      setValidationResponses((prev) => ({
                        ...prev,
                        [criterion.id]: { ...prev[criterion.id], feedback: event.target.value }
                      }))
                    }
                    sx={{ mt: 1 }}
                  />
                </AccordionDetails>
              </Accordion>
            ))}

            <Button
              variant="contained"
              sx={{ mt: 2 }}
              startIcon={<Assessment />}
              onClick={() => {
                const totalScore = validationCriteria.reduce(
                  (acc, criterion) => acc + validationScoreMapping[validationResponses[criterion.id].meets],
                  0
                );
                const maxScore = validationCriteria.length * 2;
                const percentage = Math.round((totalScore / maxScore) * 100);
                const reportLines = validationCriteria.map((criterion) => {
                  const result = validationResponses[criterion.id];
                  return `${criterion.id} (${result.meets}):
Question: ${criterion.question}
Feedback: ${result.feedback}
`;
                });
                const reportText = `REQUIREMENT VALIDATION REPORT
Requirement: ${validationSample}
Validation Date: ${new Date().toISOString()}
Overall Score: ${percentage}%

VALIDATION RESULTS:
${reportLines.join('--------------------\n')}

RECOMMENDATIONS:
${percentage < 70 ? 'Requirement needs improvement\n' : percentage < 85 ? 'Requirement needs minor refinements\n' : 'Requirement is well formed\n'}
`;
                setValidationSummary({ percentage, details: reportLines, reportText });
              }}
            >
              Generate Validation Report
            </Button>

            {validationSummary && (
              <Box sx={{ mt: 3 }}>
                <Typography variant="subtitle1">
                  Overall Validation Score: {validationSummary.percentage}%
                </Typography>
                <LinearProgress variant="determinate" value={validationSummary.percentage} sx={{ my: 2 }} />
                {validationSummary.percentage < 70 ? (
                  <>
                    <Alert severity="warning">Requirement needs improvement. Review each criterion below.</Alert>
                    <Alert severity="info" sx={{ mt: 1 }}>
                      {improvedValidationExamples[validationSample] ||
                        `${validationSample} by [specific amount] to achieve [business outcome] by [date].`}
                    </Alert>
                  </>
                ) : (
                  <Alert severity="success">
                    Requirement meets validation criteria. Consider final refinements.
                  </Alert>
                )}
                <Button
                  variant="outlined"
                  startIcon={<Download />}
                  sx={{ mt: 2 }}
                  onClick={() =>
                    downloadTextFile(
                      `validation_report_${formatDateInput(new Date())}.txt`,
                      validationSummary.reportText
                    )
                  }
                >
                  Download Validation Report
                </Button>
              </Box>
            )}
          </Box>
        )}
      </Box>
    );
  };

  const renderQualityCriteria = () => {
    const handleAssessQuality = () => {
      const scores = {};
      const feedback = {};
      fiveCsData.forEach((criterion) => {
        if (qualityFocusAreas.includes(criterion.c)) {
          const score = Math.floor(Math.random() * 5) + 1;
          scores[criterion.c] = score;
          feedback[criterion.c] = score >= 4 ? 'Strong' : score >= 3 ? 'Moderate' : 'Needs Improvement';
        }
      });
      const totalScore = Object.values(scores).reduce((acc, value) => acc + value, 0);
      const percentage = scores && Object.keys(scores).length > 0 ? (totalScore / (Object.keys(scores).length * 5)) * 100 : 0;
      setQualityAssessment({ scores, feedback, percentage });
    };

    const radarData = qualityAssessment
      ? [
          {
            type: 'scatterpolar',
            r: Object.values(qualityAssessment.scores),
            theta: Object.keys(qualityAssessment.scores),
            fill: 'toself',
            name: 'Quality Score',
            line: { color: '#3B82F6' },
            fillcolor: 'rgba(59, 130, 246, 0.3)'
          }
        ]
      : [];

    return (
      <Box>
        <Typography variant="h4" gutterBottom color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Grade /> Quality Criteria
        </Typography>

        <Typography variant="body1" paragraph>
          Quality criteria ensure requirements are clear, complete, consistent, and testable. Poor quality requirements
          lead to scope creep, rework, and project failure.
        </Typography>

        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FormatListBulleted /> The 5 C's of Quality Requirements
        </Typography>

        <Grid container spacing={2} sx={{ mb: 4 }}>
          {fiveCsData.map((criterion) => (
            <Grid item xs={12} sm={6} md={2.4} key={criterion.c}>
              <Card sx={{ height: '100%', textAlign: 'center', borderLeft: `4px solid ${criterion.color}`, backgroundColor: `${criterion.color}15` }}>
                <CardContent>
                  <Typography variant="h2" sx={{ mb: 1 }}>
                    {criterion.icon}
                  </Typography>
                  <Typography variant="h6" sx={{ color: criterion.color, mb: 1 }}>
                    {criterion.c}
                  </Typography>
                  <Typography variant="caption">{criterion.description}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Visibility /> Quality Assessment Tool
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom>
              Quick Examples:
            </Typography>
            <FormControl fullWidth sx={{ mb: 2 }}>
              <Select
                size="small"
                value=""
                onChange={(e) => setRequirementInput(e.target.value)}
                displayEmpty
              >
                <MenuItem value="" disabled>
                  Select an example
                </MenuItem>
                {[
                  'Users can upload files',
                  'The system needs to be secure',
                  'Reports should be generated quickly',
                  'The interface must be user-friendly'
                ].map((example) => (
                  <MenuItem key={example} value={example}>
                    {example}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              multiline
              rows={3}
              label="Enter requirement to assess"
              value={requirementInput}
              onChange={(e) => setRequirementInput(e.target.value)}
              variant="outlined"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom>
              Assessment Focus Areas
            </Typography>
            <FormControl fullWidth>
              <Select
                multiple
                value={qualityFocusAreas}
                onChange={(e) => {
                  const value = e.target.value;
                  setQualityFocusAreas(Array.isArray(value) ? value : [value]);
                }}
                renderValue={(selected) => (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {selected.map((value) => (
                      <Chip key={value} label={value} size="small" />
                    ))}
                  </Box>
                )}
              >
                {fiveCsData.map((criterion) => (
                  <MenuItem key={criterion.c} value={criterion.c}>
                    <Checkbox checked={qualityFocusAreas.indexOf(criterion.c) > -1} />
                    {criterion.c}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <Button variant="contained" color="primary" sx={{ mt: 3 }} startIcon={<Assessment />} onClick={handleAssessQuality}>
          Assess Quality
        </Button>

        {qualityAssessment && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6">Quality Assessment Results</Typography>
            <Typography variant="subtitle2">
              Overall Quality Score: {qualityAssessment.percentage.toFixed(0)}%
            </Typography>

            <Plot
              data={radarData}
              layout={{ polar: { radialaxis: { visible: true, range: [0, 5] } }, showlegend: false, height: 400 }}
              style={{ width: '100%' }}
            />

            <Typography variant="h6" gutterBottom>
              Detailed Feedback
            </Typography>
            {fiveCsData.map((criterion) => {
              if (!qualityAssessment.scores[criterion.c]) {
                return null;
              }
              const scoreValue = qualityAssessment.scores[criterion.c];
              const status = qualityAssessment.feedback[criterion.c];
              return (
                <Accordion key={criterion.c} defaultExpanded={scoreValue < 3}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>
                      {criterion.icon} {criterion.c}: {status}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" gutterBottom>
                      Score: {scoreValue}/5
                    </Typography>
                    <Typography variant="body2">
                      <strong>Checklist:</strong>
                    </Typography>
                    <List dense>
                      {criterion.checklist.map((item) => (
                        <ListItem key={item}>
                          <ListItemText primary={`- ${item}`} />
                        </ListItem>
                      ))}
                    </List>
                    <Alert severity="error" sx={{ mt: 1 }}>
                      {criterion.bad_example}
                    </Alert>
                    <Alert severity="success" sx={{ mt: 1 }}>
                      {criterion.good_example}
                    </Alert>
                  </AccordionDetails>
                </Accordion>
              );
            })}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6">Improvement Suggestions</Typography>
            {Object.values(qualityAssessment.scores).some((score) => score < 3) ? (
              <>
                <Alert severity="warning" sx={{ mt: 1 }}>
                  Areas needing improvement: Focus on clarity, completeness, and confirmable criteria.
                </Alert>
                <Alert severity="success" sx={{ mt: 2 }}>
                  The dashboard shall display the following key metrics in real-time: active users, conversion rate, and
                  revenue. Each metric shall be presented in both numerical and graphical format with clear labels and
                  color coding consistent with brand guidelines. Users shall be able to understand current performance at
                  a glance (validated by 90% of test users completing assessment in under 10 seconds).
                </Alert>
              </>
            ) : (
              <Alert severity="success" sx={{ mt: 1 }}>
                Great! Your requirement meets quality standards.
              </Alert>
            )}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6">Quality Score Summary</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Criterion</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.entries(qualityAssessment.scores).map(([criterion, score]) => (
                  <TableRow key={criterion}>
                    <TableCell>{criterion}</TableCell>
                    <TableCell>{score}/5</TableCell>
                    <TableCell>{qualityAssessment.feedback[criterion]}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <Button
              variant="outlined"
              sx={{ mt: 2 }}
              startIcon={<Download />}
              onClick={() => {
                let report = `Quality Assessment Report\nGenerated: ${new Date().toISOString()}\nRequirement: ${requirementInput}\n\nQUALITY SCORES:\n----------------------------------------\n`;
                Object.entries(qualityAssessment.scores).forEach(([criterion, score]) => {
                  report += `${criterion}: ${score}/5 (${qualityAssessment.feedback[criterion]})\n`;
                });
                report += `\nOVERALL QUALITY: ${qualityAssessment.percentage.toFixed(0)}%\n`;
                downloadTextFile(`quality_assessment_${formatDateInput(new Date())}.txt`, report);
              }}
            >
              Export Assessment Report
            </Button>
          </Box>
        )}
      </Box>
    );
  };

  const renderBestPractices = () => {
    const elicitationPractices = [
      {
        title: 'Prepare for Sessions',
        description: 'Research stakeholders and prepare questions in advance',
        techniques: ['Stakeholder analysis', 'Question preparation', 'Agenda setting'],
        tip: 'Send agenda 24 hours before meeting',
        successRate: '95%'
      },
      {
        title: 'Use Multiple Techniques',
        description: 'Combine interviews, workshops, observation, and prototyping',
        techniques: ['Interviews', 'Workshops', 'Observation', 'Prototyping'],
        tip: 'Start with 1-on-1 interviews, then group workshops',
        successRate: '88%'
      },
      {
        title: 'Ask Open-Ended Questions',
        description: "Use 'what', 'why', 'how' questions to uncover deeper needs",
        techniques: ['5 Whys', 'Context-free questions', 'Scenario exploration'],
        tip: 'Avoid yes/no questions in discovery phase',
        successRate: '92%'
      },
      {
        title: 'Validate Understanding',
        description: 'Repeat back what you heard to confirm understanding',
        techniques: ['Paraphrasing', 'Examples', 'Use case validation'],
        tip: "Use 'So if I understand correctly...' frequently",
        successRate: '98%'
      }
    ];

    const docPractices = [
      {
        title: 'Use Templates',
        description: 'Standardized templates ensure consistency and completeness',
        benefits: ['Consistent structure', 'Complete coverage', 'Easier review'],
        template: 'Requirement ID, Description, Priority, Acceptance Criteria',
        tools: ['Confluence', 'Word Templates', 'Custom Tools']
      },
      {
        title: 'Maintain Traceability',
        description: 'Link requirements to business goals, designs, and tests',
        benefits: ['Impact analysis', 'Coverage verification', 'Change management'],
        template: 'Business Goal → User Need → System Requirement → Test Case',
        tools: ['Jira', 'DOORS', 'Excel Traceability Matrix']
      },
      {
        title: 'Version Control',
        description: 'Track changes and maintain history of requirement evolution',
        benefits: ['Audit trail', 'Change justification', 'Rollback capability'],
        template: 'Version 1.0 → 1.1 (changed acceptance criteria)',
        tools: ['Git', 'SharePoint', 'Document Management Systems']
      },
      {
        title: 'Visual Supplement',
        description: 'Use diagrams and visuals to complement textual descriptions',
        benefits: ['Better understanding', 'Stakeholder engagement', 'Clarity'],
        template: 'Flowcharts, Wireframes, Process Maps, State Diagrams',
        tools: ['Draw.io', 'Lucidchart', 'Miro', 'Figma', 'Visio']
      }
    ];

    const validationTechniques = [
      ['Peer Reviews', 'Technical accuracy', 'Medium', 9, 'Before implementation'],
      ['Walkthroughs', 'Shared understanding', 'Low-Medium', 7, 'Team alignment'],
      ['Prototyping', 'UI/UX requirements', 'High', 10, 'Early feedback'],
      ['Checklists', 'Compliance', 'Low', 6, 'Standard requirements'],
      ['Model Validation', 'Complex systems', 'Medium-High', 8, 'Architecture design']
    ];

    const workflowSteps = [
      ['Prepare', 'Gather documents, select reviewers, set objectives'],
      ['Review', 'Conduct review session, capture feedback'],
      ['Analyze', 'Categorize feedback (critical, major, minor)'],
      ['Revise', 'Update requirements based on feedback'],
      ['Verify', 'Confirm changes address feedback'],
      ['Approve', 'Get stakeholder sign-off']
    ];

    const checklistItems = [
      'Each requirement has unique identifier',
      'Requirements are numbered consistently',
      'Formatting is consistent throughout',
      'Diagrams have titles and legends',
      'Version history is maintained',
      'All stakeholders can access documents',
      'Documents are regularly reviewed',
      'Glossary of terms included',
      'References to other documents are valid',
      'Change log is up to date'
    ];

    const collaborationQuestions = [
      'Team has regular requirement review sessions',
      'Stakeholders are actively involved in requirement process',
      'Requirements are accessible to all team members',
      'Feedback is consistently gathered and addressed',
      'Communication channels are clearly defined',
      'Decisions are documented and communicated',
      'Conflict resolution process exists',
      'Team celebrates requirement milestones'
    ];

    const handleGenerateSessionPlan = () => {
      const agendaMap = {
        'Stakeholder Interview': [
          '5 min: Introduction & context setting',
          '15 min: Current process discussion',
          '20 min: Pain points & needs identification',
          '15 min: Future state exploration',
          '5 min: Summary & next steps'
        ],
        'Requirements Workshop': [
          '10 min: Icebreaker & agenda review',
          '20 min: Problem statement definition',
          '30 min: Requirement brainstorming',
          '20 min: Prioritization exercise',
          '10 min: Action planning'
        ],
        'User Observation': ['5 min: Briefing & consent', '45 min: Silent observation', '20 min: Follow-up questions', '10 min: Initial insights sharing'],
        'Prototype Review': ['10 min: Prototype demonstration', '30 min: Hands-on testing', '20 min: Feedback collection', '10 min: Improvement identification']
      };
      setSessionPlan({
        type: sessionType,
        duration: sessionDuration,
        participants: sessionParticipants,
        objectives: sessionObjectives,
        successCriteria: sessionSuccessCriteria,
        agenda: agendaMap[sessionType] || []
      });
    };

    const handleGenerateDocReport = () => {
      const checkedItems = checklistItems.filter((_, index) => docChecklist[index]);
      const score = (checkedItems.length / checklistItems.length) * 100;
      let report = `Documentation Quality Report\nGenerated: ${new Date().toISOString()}\nQuality Score: ${score.toFixed(
        0
      )}%\n\nCHECKLIST ITEMS (${checkedItems.length}/${checklistItems.length}):\n`;
      checklistItems.forEach((item, index) => {
        report += `${docChecklist[index] ? '✓' : '✗'} ${item}\n`;
      });
      setDocReport(report);
    };

    const collabAverage = collabScores.reduce((acc, val) => acc + val, 0) / collabScores.length;
    const collabScore = (collabAverage / 5) * 100;

    return (
      <Box>
        <Typography variant="h4" gutterBottom color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <EmojiObjects /> Best Practices
        </Typography>

        <Typography variant="body1" paragraph>
          Proven strategies and techniques that successful requirement management teams use to ensure project success,
          stakeholder satisfaction, and high-quality deliverables.
        </Typography>

        <FormControl sx={{ mb: 3 }}>
          <RadioGroup row value={selectedPracticeCategory} onChange={(e) => setSelectedPracticeCategory(e.target.value)}>
            {['Elicitation', 'Documentation', 'Validation', 'Management', 'Collaboration'].map((category) => (
              <FormControlLabel key={category} value={category} control={<Radio />} label={category} />
            ))}
          </RadioGroup>
        </FormControl>

        {selectedPracticeCategory === 'Elicitation' && (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Group /> Requirement Elicitation Best Practices
            </Typography>

            {elicitationPractices.map((practice) => (
              <Accordion key={practice.title}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>
                    ✅ {practice.title} ({practice.successRate} effective)
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={9}>
                      <Typography variant="body2" paragraph>
                        <strong>Description:</strong> {practice.description}
                      </Typography>
                      <Typography variant="body2" gutterBottom>
                        <strong>Techniques:</strong>
                      </Typography>
                      <List dense>
                        {practice.techniques.map((tech) => (
                          <ListItem key={tech}>
                            <ListItemText primary={`- ${tech}`} />
                          </ListItem>
                        ))}
                      </List>
                      <Typography variant="body2" sx={{ mt: 2 }}>
                        <strong>Pro Tip:</strong> {practice.tip}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} md={3}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" color="success.main">
                          {practice.successRate}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Effectiveness
                        </Typography>
                        <LinearProgress variant="determinate" value={parseInt(practice.successRate, 10)} color="success" sx={{ mt: 1 }} />
                      </Box>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Elicitation Session Planner
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Session Type</InputLabel>
                  <Select value={sessionType} label="Session Type" onChange={(event) => setSessionType(event.target.value)}>
                    {['Stakeholder Interview', 'Requirements Workshop', 'User Observation', 'Prototype Review'].map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Participants</InputLabel>
                  <Select
                    multiple
                    value={sessionParticipants}
                    label="Participants"
                    onChange={(event) => setSessionParticipants(event.target.value)}
                    renderValue={(selected) => (
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} size="small" />
                        ))}
                      </Box>
                    )}
                  >
                    {['Business Users', 'Technical Team', 'Product Owners', 'End Users', 'Executives', 'QA Team'].map((participant) => (
                      <MenuItem key={participant} value={participant}>
                        <Checkbox checked={sessionParticipants.includes(participant)} />
                        {participant}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Typography variant="caption">Duration (hours)</Typography>
                <Slider value={sessionDuration} min={0.5} max={4} step={0.5} onChange={(_, value) => setSessionDuration(value)} />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Session Objectives"
                  multiline
                  rows={4}
                  value={sessionObjectives}
                  onChange={(event) => setSessionObjectives(event.target.value)}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Success Criteria"
                  value={sessionSuccessCriteria}
                  onChange={(event) => setSessionSuccessCriteria(event.target.value)}
                />
              </Grid>
            </Grid>
            <Button variant="contained" sx={{ mt: 2 }} onClick={handleGenerateSessionPlan}>
              Generate Session Plan
            </Button>

            {sessionPlan && (
              <Paper sx={{ p: 3, mt: 3 }}>
                <Typography variant="h6">{sessionPlan.type} Plan</Typography>
                <Typography variant="body2">Duration: {sessionPlan.duration} hours</Typography>
                <Typography variant="body2">Participants: {sessionPlan.participants.join(', ') || 'None'}</Typography>
                <Typography variant="body2">Objectives: {sessionPlan.objectives || 'Not specified'}</Typography>
                <Typography variant="subtitle2" sx={{ mt: 2 }}>
                  Recommended Agenda
                </Typography>
                <List dense>
                  {sessionPlan.agenda.map((item) => (
                    <ListItem key={item}>
                      <ListItemText primary={`• ${item}`} />
                    </ListItem>
                  ))}
                </List>
                <Typography variant="body2">Success Criteria: {sessionPlan.successCriteria}</Typography>
                <Button
                  variant="outlined"
                  startIcon={<Download />}
                  sx={{ mt: 2 }}
                  onClick={() => {
                    let text = `SESSION PLAN\nType: ${sessionPlan.type}\nDuration: ${sessionPlan.duration} hours\nParticipants: ${sessionPlan.participants.join(
                      ', '
                    )}\nObjectives: ${sessionPlan.objectives}\n\nAGENDA:\n`;
                    sessionPlan.agenda.forEach((item) => {
                      text += `- ${item}\n`;
                    });
                    text += `\nSUCCESS CRITERIA: ${sessionPlan.successCriteria}`;
                    downloadTextFile(`elicitation_plan_${formatDateInput(new Date())}.txt`, text);
                  }}
                >
                  Download Session Plan
                </Button>
              </Paper>
            )}
          </Box>
        )}

        {selectedPracticeCategory === 'Documentation' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              Documentation Best Practices
            </Typography>
            {docPractices.map((practice) => (
              <Accordion key={practice.title}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>📄 {practice.title}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={8}>
                      <Typography variant="body2" paragraph>
                        <strong>Description:</strong> {practice.description}
                      </Typography>
                      <Typography variant="body2" gutterBottom>
                        <strong>Benefits:</strong>
                      </Typography>
                      <List dense>
                        {practice.benefits.map((benefit) => (
                          <ListItem key={benefit}>
                            <ListItemText primary={`- ${benefit}`} />
                          </ListItem>
                        ))}
                      </List>
                      <Alert severity="info">{practice.template}</Alert>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography variant="subtitle2">Tools</Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                        {practice.tools.map((tool) => (
                          <Chip key={tool} label={tool} />
                        ))}
                      </Box>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Documentation Quality Checklist
            </Typography>
            {checklistItems.map((item, index) => (
              <FormControlLabel
                key={item}
                control={
                  <Checkbox
                    checked={docChecklist[index]}
                    onChange={(event) => {
                      const updated = [...docChecklist];
                      updated[index] = event.target.checked;
                      setDocChecklist(updated);
                    }}
                  />
                }
                label={item}
              />
            ))}
            <Typography variant="body2" sx={{ mt: 2 }}>
              Documentation Quality Score: {((docChecklist.filter(Boolean).length / checklistItems.length) * 100).toFixed(0)}%
            </Typography>
            <LinearProgress value={(docChecklist.filter(Boolean).length / checklistItems.length) * 100} variant="determinate" sx={{ mt: 1 }} />
            {(docChecklist.filter(Boolean).length / checklistItems.length) * 100 < 70 && (
              <Alert severity="warning" sx={{ mt: 2 }}>
                Improve documentation quality by addressing unchecked items.
              </Alert>
            )}

            <Button variant="contained" sx={{ mt: 2 }} onClick={handleGenerateDocReport}>
              Generate Documentation Report
            </Button>

            {docReport && (
              <Paper sx={{ p: 2, mt: 2, whiteSpace: 'pre-wrap' }}>
                {docReport}
                <Button
                  variant="outlined"
                  startIcon={<Download />}
                  sx={{ mt: 2 }}
                  onClick={() => downloadTextFile(`documentation_report_${formatDateInput(new Date())}.txt`, docReport)}
                >
                  Download Report
                </Button>
              </Paper>
            )}
          </Box>
        )}

        {selectedPracticeCategory === 'Validation' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              Validation Best Practices
            </Typography>
            <Typography variant="subtitle1">Validation Techniques Comparison</Typography>
            <Table sx={{ mt: 1 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Technique</TableCell>
                  <TableCell>Best For</TableCell>
                  <TableCell>Effort</TableCell>
                  <TableCell>Effectiveness</TableCell>
                  <TableCell>When to Use</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {validationTechniques.map((row) => (
                  <TableRow key={row[0]}>
                    <TableCell>{row[0]}</TableCell>
                    <TableCell>{row[1]}</TableCell>
                    <TableCell>{row[2]}</TableCell>
                    <TableCell>{row[3]}</TableCell>
                    <TableCell>{row[4]}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1">Validation Workflow</Typography>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              {workflowSteps.map((step, index) => (
                <Grid item xs={12} md={2} key={step[0]}>
                  <Card sx={{ p: 2, textAlign: 'center', height: '100%' }}>
                    <Typography variant="h6">{index + 1}</Typography>
                    <Typography variant="subtitle2">{step[0]}</Typography>
                    <Typography variant="caption">{step[1]}</Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1">Validation Metrics Dashboard</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Typography variant="caption">Defects per 100 requirements</Typography>
                <Slider value={defectDensity} min={0} max={50} onChange={(_, value) => setDefectDensity(value)} />
                <Typography variant="body2">Defect Density: {defectDensity}/100</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="caption">Requirements reviewed (%)</Typography>
                <Slider value={reviewCoverage} min={0} max={100} onChange={(_, value) => setReviewCoverage(value)} />
                <Typography variant="body2">Review Coverage: {reviewCoverage}%</Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="caption">Avg days to fix defects</Typography>
                <Slider value={timeToFix} min={0} max={30} onChange={(_, value) => setTimeToFix(value)} />
                <Typography variant="body2">Time to Fix: {timeToFix} days</Typography>
              </Grid>
            </Grid>

            <Plot
              data={[
                {
                  x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                  y: [20, 18, 16, 15, 14, 13],
                  type: 'scatter',
                  mode: 'lines+markers',
                  name: 'Defect Density',
                  line: { color: 'red' }
                },
                {
                  x: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                  y: [70, 75, 78, 82, 85, 88],
                  type: 'scatter',
                  mode: 'lines+markers',
                  name: 'Review Coverage',
                  yaxis: 'y2',
                  line: { color: 'blue' }
                }
              ]}
              layout={{
                title: 'Quality Improvement Trend',
                yaxis: { title: 'Defect Density (per 100 reqs)' },
                yaxis2: { title: 'Review Coverage (%)', overlaying: 'y', side: 'right' },
                hovermode: 'x unified',
                height: 350
              }}
              style={{ width: '100%' }}
            />
          </Box>
        )}

        {selectedPracticeCategory === 'Management' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              Requirement Management Best Practices
            </Typography>
            <Typography variant="subtitle1">Change Management Process</Typography>
            <MermaidChart
              chart={`
graph TD
  A[Change Request] --> B{Impact Analysis};
  B --> C[Low Impact<br/>Effort < 8 hours];
  B --> D[Medium Impact<br/>Effort 8-40 hours];
  B --> E[High Impact<br/>Effort > 40 hours];
  C --> F[BA Decision];
  D --> G[CCB Review<br/>Change Control Board];
  E --> H[Steering Committee];
  F --> I[Update Requirements];
  G --> I;
  H --> I;
  I --> J[Communicate Changes];
  J --> K[Update Traceability];
              `}
            />

            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1">Change Request Form</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Change Request ID"
                  value={changeRequest.id}
                  onChange={(event) => setChangeRequest((prev) => ({ ...prev, id: event.target.value }))}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Requester Name"
                  value={changeRequest.requester}
                  onChange={(event) => setChangeRequest((prev) => ({ ...prev, requester: event.target.value }))}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  type="date"
                  label="Request Date"
                  InputLabelProps={{ shrink: true }}
                  value={changeRequest.date}
                  onChange={(event) => setChangeRequest((prev) => ({ ...prev, date: event.target.value }))}
                />
                <FormControl fullWidth sx={{ mt: 2 }}>
                  <InputLabel>Affected Requirements</InputLabel>
                  <Select
                    multiple
                    value={changeRequest.affected}
                    label="Affected Requirements"
                    onChange={(event) => setChangeRequest((prev) => ({ ...prev, affected: event.target.value }))}
                  >
                    {['REQ-001: User Login', 'REQ-002: Dashboard', 'REQ-003: Reporting'].map((req) => (
                      <MenuItem key={req} value={req}>
                        <Checkbox checked={changeRequest.affected.includes(req)} />
                        {req}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Change Type</InputLabel>
                  <Select
                    value={changeRequest.type}
                    label="Change Type"
                    onChange={(event) => setChangeRequest((prev) => ({ ...prev, type: event.target.value }))}
                  >
                    {['Scope Change', 'Technical Correction', 'Business Rule Update', 'Clarification'].map((type) => (
                      <MenuItem key={type} value={type}>
                        {type}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Priority</InputLabel>
                  <Select
                    value={changeRequest.priority}
                    label="Priority"
                    onChange={(event) => setChangeRequest((prev) => ({ ...prev, priority: event.target.value }))}
                  >
                    {['Low', 'Medium', 'High', 'Critical'].map((priority) => (
                      <MenuItem key={priority} value={priority}>
                        {priority}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField
                  fullWidth
                  type="number"
                  label="Estimated Effort (hours)"
                  value={changeRequest.effort}
                  onChange={(event) => setChangeRequest((prev) => ({ ...prev, effort: Number(event.target.value) }))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Change Description"
                  multiline
                  rows={3}
                  value={changeRequest.description}
                  onChange={(event) => setChangeRequest((prev) => ({ ...prev, description: event.target.value }))}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  label="Business Justification"
                  multiline
                  rows={3}
                  value={changeRequest.justification}
                  onChange={(event) => setChangeRequest((prev) => ({ ...prev, justification: event.target.value }))}
                />
              </Grid>
            </Grid>
            <Button
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() => setChangeRequestSummary({ ...changeRequest })}
            >
              Submit Change Request
            </Button>

            {changeRequestSummary && (
              <Paper sx={{ p: 3, mt: 3 }}>
                <Typography variant="h6">{changeRequestSummary.id}: Change Request</Typography>
                <Typography variant="body2">Requester: {changeRequestSummary.requester}</Typography>
                <Typography variant="body2">Date: {changeRequestSummary.date}</Typography>
                <Typography variant="body2">Type: {changeRequestSummary.type}</Typography>
                <Typography variant="body2">Priority: {changeRequestSummary.priority}</Typography>
                <Typography variant="body2">Estimated Effort: {changeRequestSummary.effort} hours</Typography>
                <Typography variant="body2">Affected Requirements: {changeRequestSummary.affected.length}</Typography>
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle2">Description</Typography>
                <Typography variant="body2">{changeRequestSummary.description}</Typography>
                <Typography variant="subtitle2" sx={{ mt: 2 }}>
                  Justification
                </Typography>
                <Typography variant="body2">{changeRequestSummary.justification}</Typography>
              </Paper>
            )}
          </Box>
        )}

        {selectedPracticeCategory === 'Collaboration' && (
          <Box>
            <Typography variant="h5" gutterBottom>
              Collaboration Best Practices
            </Typography>
            <Typography variant="subtitle1" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <span role="img" aria-label="target">
                🎯
              </span>
              RACI Matrix Builder
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              RACI defines roles and responsibilities for requirement activities:
            </Typography>
            <List dense sx={{ mb: 2 }}>
              <ListItem sx={{ pl: 0, display: 'list-item', ml: 2 }}>
                <ListItemText primary="R = Responsible (does the work)" />
              </ListItem>
              <ListItem sx={{ pl: 0, display: 'list-item', ml: 2 }}>
                <ListItemText primary="A = Accountable (approves the work)" />
              </ListItem>
              <ListItem sx={{ pl: 0, display: 'list-item', ml: 2 }}>
                <ListItemText primary="C = Consulted (provides input)" />
              </ListItem>
              <ListItem sx={{ pl: 0, display: 'list-item', ml: 2 }}>
                <ListItemText primary="I = Informed (kept updated)" />
              </ListItem>
            </List>
            <Table sx={{ mt: 1 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Activity</TableCell>
                  {roles.map((role) => (
                    <TableCell key={role}>{role}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {activities.map((activity, activityIndex) => (
                  <TableRow key={activity}>
                    <TableCell>{activity}</TableCell>
                    {roles.map((role, roleIndex) => {
                      const value = raciMatrix[activityIndex][roleIndex];
                      const color =
                        value === 'R'
                          ? '#d4edda'
                          : value === 'A'
                          ? '#fff3cd'
                          : value === 'C'
                          ? '#d1ecf1'
                          : value === 'I'
                          ? '#d6d8d9'
                          : '#f8f9fa';
                      return (
                        <TableCell key={`${activity}-${role}`} sx={{ bgcolor: color, textAlign: 'center', fontWeight: 'bold' }}>
                          {value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1">RACI Assignment Tool</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Select Activity</InputLabel>
                  <Select value={raciActivity} label="Select Activity" onChange={(event) => setRaciActivity(event.target.value)}>
                    {activities.map((activity) => (
                      <MenuItem key={activity} value={activity}>
                        {activity}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel>Select Role</InputLabel>
                  <Select value={raciRole} label="Select Role" onChange={(event) => setRaciRole(event.target.value)}>
                    {roles.map((role) => (
                      <MenuItem key={role} value={role}>
                        {role}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Assign RACI Value</InputLabel>
                  <Select value={raciValue} label="Assign RACI Value" onChange={(event) => setRaciValue(event.target.value)}>
                    {[
                      { value: 'R', label: 'R = Responsible (does the work)' },
                      { value: 'A', label: 'A = Accountable (approves the work)' },
                      { value: 'C', label: 'C = Consulted (provides input)' },
                      { value: 'I', label: 'I = Informed (kept updated)' },
                      { value: '-', label: '—' }
                    ].map((option) => (
                      <MenuItem key={option.value} value={option.value}>
                        {option.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button
                  variant="contained"
                  onClick={() => {
                    const activityIndex = activities.indexOf(raciActivity);
                    const roleIndex = roles.indexOf(raciRole);
                    setRaciMatrix((prev) => {
                      const updated = prev.map((row) => [...row]);
                      updated[activityIndex][roleIndex] = raciValue;
                      return updated;
                    });
                  }}
                >
                  Update Assignment
                </Button>
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1">Recommended Collaboration Tools</Typography>
            {[
              {
                category: 'Requirements Management',
                tools: ['Jira', 'Confluence', 'Azure DevOps', 'IBM DOORS'],
                bestFor: 'Traceability, version control, collaboration'
              },
              {
                category: 'Diagramming & Visualization',
                tools: ['Draw.io', 'Lucidchart', 'Miro', 'Figma'],
                bestFor: 'Process flows, wireframes, mind maps'
              },
              {
                category: 'Communication',
                tools: ['Slack', 'Microsoft Teams', 'Zoom'],
                bestFor: 'Daily standups, reviews, stakeholder updates'
              },
              {
                category: 'Documentation',
                tools: ['Google Docs', 'Notion', 'SharePoint'],
                bestFor: 'Collaborative editing, reviews, feedback'
              }
            ].map((toolCategory) => (
              <Accordion key={toolCategory.category}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>📦 {toolCategory.category}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2">Best for: {toolCategory.bestFor}</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                    {toolCategory.tools.map((tool) => (
                      <Chip key={tool} label={tool} />
                    ))}
                  </Box>
                </AccordionDetails>
              </Accordion>
            ))}

            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle1">Team Collaboration Assessment</Typography>
            {collaborationQuestions.map((question, index) => (
              <Box key={question} sx={{ my: 2 }}>
                <Typography variant="body2">{index + 1}. {question}</Typography>
                <Slider
                  value={collabScores[index]}
                  min={1}
                  max={5}
                  step={1}
                  onChange={(_, value) => {
                    const updated = [...collabScores];
                    updated[index] = value;
                    setCollabScores(updated);
                  }}
                />
              </Box>
            ))}
            <Typography variant="body2" sx={{ mt: 2 }}>
              Team Collaboration Score: {collabScore.toFixed(0)}%
            </Typography>
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                Collaboration Assessment Results
              </Typography>
              <Plot
                data={[
                  {
                    type: 'bar',
                    orientation: 'h',
                    y: collaborationQuestions,
                    x: collabScores,
                    marker: {
                      color: collabScores.map((score) =>
                        score >= 4 ? '#10B981' : score >= 3 ? '#F59E0B' : '#EF4444'
                      )
                    }
                  }
                ]}
                layout={{
                  height: 460,
                  margin: { l: 200, r: 30, t: 110, b: 30 },
                  xaxis: { range: [1, 5], title: 'Score (1-5)' },
                  yaxis: { automargin: true }
                }}
                config={{ displayModeBar: false, responsive: true }}
                style={{ width: '100%' }}
              />
            </Box>
            {collabScore < 60 && (
              <Alert severity="error">
                Improvement Needed: Consider implementing regular review sessions and improving stakeholder engagement.
              </Alert>
            )}
            {collabScore >= 60 && collabScore < 80 && (
              <Alert severity="warning">Moderate Collaboration: Focus on communication and documentation.</Alert>
            )}
            {collabScore >= 80 && (
              <Alert severity="success">Excellent Collaboration: Maintain current practices and continue regular feedback loops.</Alert>
            )}
          </Box>
        )}
      </Box>
    );
  };

  const tabContent = [
    { label: '1. Introduction', content: renderIntroduction() },
    { label: '2. Requirement Hierarchy', content: renderHierarchy() },
    { label: '3. Methodologies', content: renderMethodologies() },
    { label: '4. Tools & Artifacts', content: renderToolsArtifacts() },
    { label: '5. Quality Criteria', content: renderQualityCriteria() },
    { label: '6. Best Practices', content: renderBestPractices() }
  ];

  return (
    <Container maxWidth="xl" sx={{ mt: 6, pt: 4, pb: 4 }}>
      <Typography
        variant="h3"
        gutterBottom
        color="primary"
        sx={{
          mb: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 2
        }}
      >
        <Book /> Interactive Requirement Management Handbook
      </Typography>

      <Paper sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto" sx={{ borderBottom: 1, borderColor: 'divider' }}>
          {tabContent.map((tab, index) => (
            <Tab
              key={tab.label}
              label={tab.label}
              icon={
                index === 0 ? (
                  <Info />
                ) : index === 1 ? (
                  <Architecture />
                ) : index === 2 ? (
                  <Psychology />
                ) : index === 3 ? (
                  <Build />
                ) : index === 4 ? (
                  <Grade />
                ) : (
                  <EmojiObjects />
                )
              }
              iconPosition="start"
            />
          ))}
        </Tabs>
      </Paper>

      {tabContent[activeTab].content}

      <Box sx={{ mt: 6, textAlign: 'center', color: 'text.secondary' }}>
        <Divider sx={{ mb: 2 }} />
        <Typography variant="body2">InnovateSphere ReqStudio v1.0 • © 2026 InnovateSphere Solutions</Typography>
        <Typography variant="caption">Enterprise Requirement Management Handbook & Tool</Typography>
      </Box>
    </Container>
  );
};

export default HandbookPage;
