import { HandbookSection, QualityCriterion, BestPractice, HierarchyLevel, SMARTCriteria } from '../types/handbook';

export const hierarchyData: Record<string, HierarchyLevel> = {
  "Business Requirements": {
    name: "Business Requirements",
    icon: "📈",
    description: "High-level business objectives and goals that define WHY the project exists",
    questions: [
      "What problem are we solving for the business?",
      "What's the expected ROI or business value?",
      "What are the success metrics and KPIs?",
      "How does this align with strategic goals?"
    ],
    template: "The system shall support [specific business goal] by [date] resulting in [measurable improvement]",
    examples: [
      "Increase online sales by 20% within 12 months",
      "Reduce customer support calls by 30% in Q3",
      "Achieve 95% customer satisfaction score by year-end",
      "Expand market share in Europe by 15% in 18 months"
    ],
    stakeholders: ["Executives", "Business Owners", "Sponsors"],
    document: "Vision & Scope Document",
    validation: "Business Case Review"
  },
  "User Requirements": {
    name: "User Requirements",
    icon: "👥",
    description: "What users need to accomplish with the system, focusing on USER needs and tasks",
    questions: [
      "Who are the primary and secondary users?",
      "What tasks must users complete?",
      "What problems or pain points do users experience?",
      "What goals are users trying to achieve?"
    ],
    template: "As a [specific user role], I want to [perform action] so that [achieve benefit/value]",
    examples: [
      "As a customer, I want to track my order status so I know when it will arrive",
      "As an admin, I need to generate monthly reports to analyze business performance",
      "As a support agent, I want to quickly access customer history to resolve issues faster"
    ],
    stakeholders: ["End Users", "Product Owners", "UX Designers"],
    document: "User Requirements Document / User Stories",
    validation: "User Acceptance Testing"
  },
  "Functional Requirements": {
    name: "Functional Requirements",
    icon: "⚙️",
    description: "Specific behaviors or functions the system must perform - WHAT the system does",
    questions: [
      "What specific features must the system provide?",
      "How should the system respond to user inputs?",
      "What data must the system process or store?",
      "What are the system's operational capabilities?"
    ],
    template: "The system shall [perform specific function] when [trigger/condition] occurs",
    examples: [
      "The system shall validate user credentials before granting access",
      "The system shall generate invoice PDFs when purchase is completed",
      "The system shall send email notifications for overdue payments",
      "The system shall calculate taxes based on user location and product type"
    ],
    stakeholders: ["Developers", "QA Engineers", "System Architects"],
    document: "Software Requirements Specification (SRS)",
    validation: "System Testing"
  },
  "Non-Functional Requirements": {
    name: "Non-Functional Requirements",
    icon: "🏆",
    description: "Quality attributes and constraints that define HOW WELL the system performs",
    questions: [
      "What performance standards must the system meet?",
      "What security requirements must be implemented?",
      "What usability standards should be achieved?",
      "What reliability and availability targets are needed?",
      "What maintainability and scalability requirements exist?"
    ],
    categories: [
      "Performance (response time, throughput, scalability)",
      "Security (authentication, authorization, data protection)",
      "Usability (learnability, efficiency, satisfaction)",
      "Reliability (availability, fault tolerance, recoverability)",
      "Maintainability (modifiability, testability, analyzability)"
    ],
    template: "The system shall [quality attribute] under [conditions] with [measurement criteria]",
    examples: [
      "The system shall support 10,000 concurrent users with response time under 2 seconds",
      "The system shall maintain 99.9% availability during business hours",
      "The system shall comply with GDPR regulations for data privacy",
      "The system shall be accessible to users with disabilities (WCAG 2.1 AA)"
    ],
    stakeholders: ["Architects", "Operations", "Security Teams"],
    document: "Non-Functional Requirements Catalog",
    validation: "Performance/Security Testing"
  },
  "External Interfaces": {
    name: "External Interfaces",
    icon: "🔗",
    description: "Interactions between the system and external systems, hardware, or users",
    questions: [
      "What external systems must our system interact with?",
      "What data formats and protocols are required?",
      "What user interface standards must be followed?",
      "What hardware or device compatibility is needed?"
    ],
    categories: [
      "User Interfaces (screens, reports, forms)",
      "Hardware Interfaces (sensors, devices, printers)",
      "Software Interfaces (APIs, databases, legacy systems)",
      "Communication Interfaces (protocols, formats, frequencies)"
    ],
    template: "The [system component] shall interface with [external system] using [protocol/format] to [purpose]",
    examples: [
      "The payment module shall integrate with Stripe API v3 using REST",
      "The reporting system shall export data to Excel format (.xlsx)",
      "The mobile app shall support iOS 14+ and Android 10+",
      "The system shall integrate with Active Directory for user authentication"
    ],
    stakeholders: ["Integration Specialists", "Third-party Vendors", "DevOps"],
    document: "Interface Requirements Specification",
    validation: "Integration Testing"
  },
  "Constraints": {
    name: "Constraints",
    icon: "⛓️",
    description: "Limitations or restrictions on the system design and implementation",
    questions: [
      "What technical limitations exist?",
      "What business constraints must be considered?",
      "What regulatory requirements must be followed?",
      "What operational limitations are present?"
    ],
    categories: [
      "Technical Constraints (platform, technology stack, standards)",
      "Business Constraints (budget, timeline, resources)",
      "Regulatory Constraints (laws, regulations, compliance)",
      "Operational Constraints (environment, deployment, maintenance)"
    ],
    template: "The system must [constraint limitation] due to [reason]",
    examples: [
      "The system must be deployed on AWS due to existing infrastructure",
      "Development must use React.js for frontend consistency",
      "The solution must comply with HIPAA regulations",
      "The project must be completed within $500,000 budget"
    ],
    stakeholders: ["Project Managers", "Architects", "Compliance Officers"],
    document: "Constraints Registry",
    validation: "Design Review"
  },
  "Business Rules": {
    name: "Business Rules",
    icon: "📜",
    description: "Organization policies, regulations, or operational rules that govern system behavior",
    questions: [
      "What business calculations or formulas are needed?",
      "What validation rules must be enforced?",
      "What authorization and permission rules exist?",
      "What workflow or process rules must be followed?"
    ],
    categories: [
      "Computation Rules (calculations, formulas, derivations)",
      "Validation Rules (data integrity, business logic)",
      "Authorization Rules (access control, permissions)",
      "Workflow Rules (process flows, decision points)"
    ],
    template: "When [condition] occurs, then [action/decision] must be taken",
    examples: [
      "When order total exceeds $1000, then manager approval is required",
      "Users must have 2FA enabled for administrative functions",
      "Discounts cannot exceed 30% of product price",
      "Orders ship free when subtotal exceeds $50"
    ],
    stakeholders: ["Business Analysts", "Domain Experts", "Compliance"],
    document: "Business Rules Catalog",
    validation: "Business Rule Review"
  }
};

export const fiveCsData: QualityCriterion[] = [
  {
    c: "Clear",
    icon: "🔍",
    description: "Unambiguous and understandable by all stakeholders",
    checklist: [
      "Can be understood without domain expertise",
      "Uses consistent terminology",
      "No vague words (fast, user-friendly, etc.)",
      "Has single interpretation"
    ],
    bad_example: "The system should be fast",
    good_example: "The system shall respond to user requests within 2 seconds for 95% of requests",
    color: "#3B82F6"
  },
  {
    c: "Concise",
    icon: "📝",
    description: "No unnecessary complexity or information",
    checklist: [
      "One requirement per statement",
      "No redundant information",
      "No implementation details",
      "Focuses on 'what' not 'how'"
    ],
    bad_example: "The system should have a button that when clicked opens a modal that allows users to...",
    good_example: "The system shall allow users to export data",
    color: "#10B981"
  },
  {
    c: "Complete",
    icon: "✅",
    description: "Contains all necessary information",
    checklist: [
      "Includes all scenarios and exceptions",
      "Defines acceptance criteria",
      "Specifies data formats if applicable",
      "Identifies constraints"
    ],
    bad_example: "Users can reset password",
    good_example: "Users shall be able to reset password by receiving email with secure link valid for 24 hours",
    color: "#8B5CF6"
  },
  {
    c: "Consistent",
    icon: "🔄",
    description: "No conflicts with other requirements",
    checklist: [
      "Uses same terms for same concepts",
      "Doesn't contradict other requirements",
      "Follows established patterns",
      "Aligns with business rules"
    ],
    bad_example: "Requirement 1: Store dates in MM/DD/YYYY; Requirement 2: Store dates in DD-MM-YYYY",
    good_example: "All dates shall be stored and displayed in ISO 8601 format (YYYY-MM-DD)",
    color: "#F59E0B"
  },
  {
    c: "Confirmable",
    icon: "🧪",
    description: "Can be verified through testing",
    checklist: [
      "Has measurable acceptance criteria",
      "Can be objectively tested",
      "Defines success/failure conditions",
      "Provides test data if needed"
    ],
    bad_example: "The interface should be intuitive",
    good_example: "90% of test users shall complete the checkout process in under 3 minutes without assistance",
    color: "#EF4444"
  }
];

export const smartCriteriaData: SMARTCriteria[] = [
  {
    letter: "S",
    name: "Specific",
    description: "Clear, unambiguous, and well-defined",
    question: "What exactly needs to be accomplished?",
    example: "❌ 'The system should be fast' → ✅ 'Page load time should be under 2 seconds'",
    color: "#3B82F6",
    icon: "🎯"
  },
  {
    letter: "M",
    name: "Measurable",
    description: "Quantifiable with concrete criteria",
    question: "How will we know when it's accomplished?",
    example: "❌ 'Improve performance' → ✅ 'Reduce server response time by 30%'",
    color: "#10B981",
    icon: "📏"
  },
  {
    letter: "A",
    name: "Achievable",
    description: "Realistic and attainable",
    question: "Is it possible with available resources?",
    example: "❌ 'Zero downtime' → ✅ '99.9% uptime during business hours'",
    color: "#F59E0B",
    icon: "⚡"
  },
  {
    letter: "R",
    name: "Relevant",
    description: "Aligned with business goals",
    question: "Does this matter to the organization?",
    example: "❌ 'Add social media sharing' → ✅ 'Increase user engagement by 15% through social features'",
    color: "#8B5CF6",
    icon: "🎯"
  },
  {
    letter: "T",
    name: "Time-bound",
    description: "Has a clear deadline",
    question: "When does it need to be done?",
    example: "❌ 'Implement soon' → ✅ 'Complete by Q3 2026'",
    color: "#EF4444",
    icon: "⏰"
  }
];

export const smartImprovedExamples: Record<string, string> = {
  "The system shall be fast":
    "The system shall respond to user requests within 2 seconds for 95% of users, to be implemented by Q3 2024, improving user satisfaction and reducing bounce rate.",
  "Make the app user-friendly":
    "Increase task completion rates from 70% to 85% within 6 months by redesigning the checkout flow based on user testing feedback and aligning with customer satisfaction goals.",
  "Increase sales":
    "Increase online sales revenue by 20% in the next quarter by implementing personalized product recommendations and optimizing the mobile checkout experience.",
  "Improve customer satisfaction":
    "Achieve a customer satisfaction score of 4.5/5 (from current 3.8/5) within 9 months by reducing support response times to under 2 hours and implementing a comprehensive feedback system.",
  "Reduce operational costs":
    "Reduce server infrastructure costs by 15% within 6 months through cloud optimization and implementing automated scaling policies.",
  "Add notification system":
    "Implement a real-time notification system with 99.9% delivery reliability by Q2 2024, increasing user engagement by 25% through timely updates."
};
