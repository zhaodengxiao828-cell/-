export interface ApiEntry {
  id: string;
  name: string;
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  status: "active" | "maintenance" | "deprecated";
  owner: string;
  lastCalledAt: string;
  description: string;
  authType: "api_key" | "oauth2" | "bearer" | "none";
  successRate: number;
  avgLatency: number;
  callsToday: number;
}

export const mockApis: ApiEntry[] = [
  {
    id: "api-001",
    name: "User Authentication",
    endpoint: "/api/v1/auth/login",
    method: "POST",
    status: "active",
    owner: "Alice Chen",
    lastCalledAt: "2026-04-01T08:23:00Z",
    description: "Handles user login and returns JWT tokens for session management.",
    authType: "bearer",
    successRate: 99.2,
    avgLatency: 120,
    callsToday: 15420,
  },
  {
    id: "api-002",
    name: "Payment Processing",
    endpoint: "/api/v1/payments/charge",
    method: "POST",
    status: "active",
    owner: "Bob Zhang",
    lastCalledAt: "2026-04-01T09:01:00Z",
    description: "Processes credit card payments through Stripe integration.",
    authType: "api_key",
    successRate: 98.7,
    avgLatency: 340,
    callsToday: 8930,
  },
  {
    id: "api-003",
    name: "Inventory Lookup",
    endpoint: "/api/v1/inventory/search",
    method: "GET",
    status: "active",
    owner: "Carol Wang",
    lastCalledAt: "2026-04-01T07:45:00Z",
    description: "Searches product inventory with filters and pagination support.",
    authType: "api_key",
    successRate: 99.8,
    avgLatency: 85,
    callsToday: 23100,
  },
  {
    id: "api-004",
    name: "Email Notification",
    endpoint: "/api/v1/notifications/email",
    method: "POST",
    status: "maintenance",
    owner: "David Liu",
    lastCalledAt: "2026-03-31T22:10:00Z",
    description: "Sends transactional emails via SendGrid integration.",
    authType: "api_key",
    successRate: 95.1,
    avgLatency: 450,
    callsToday: 0,
  },
  {
    id: "api-005",
    name: "User Profile",
    endpoint: "/api/v1/users/:id",
    method: "GET",
    status: "active",
    owner: "Alice Chen",
    lastCalledAt: "2026-04-01T08:55:00Z",
    description: "Retrieves user profile information including preferences.",
    authType: "bearer",
    successRate: 99.5,
    avgLatency: 65,
    callsToday: 12340,
  },
  {
    id: "api-006",
    name: "Order Creation",
    endpoint: "/api/v1/orders",
    method: "POST",
    status: "active",
    owner: "Eva Huang",
    lastCalledAt: "2026-04-01T09:05:00Z",
    description: "Creates new orders and initiates the fulfillment workflow.",
    authType: "oauth2",
    successRate: 99.0,
    avgLatency: 210,
    callsToday: 5670,
  },
  {
    id: "api-007",
    name: "Analytics Events",
    endpoint: "/api/v1/analytics/events",
    method: "POST",
    status: "active",
    owner: "Frank Li",
    lastCalledAt: "2026-04-01T09:10:00Z",
    description: "Ingests analytics events for real-time dashboard tracking.",
    authType: "api_key",
    successRate: 99.9,
    avgLatency: 35,
    callsToday: 98200,
  },
  {
    id: "api-008",
    name: "File Upload",
    endpoint: "/api/v1/files/upload",
    method: "POST",
    status: "active",
    owner: "Grace Wu",
    lastCalledAt: "2026-04-01T08:30:00Z",
    description: "Handles multipart file uploads to S3-compatible storage.",
    authType: "bearer",
    successRate: 97.3,
    avgLatency: 890,
    callsToday: 2140,
  },
  {
    id: "api-009",
    name: "SMS Gateway",
    endpoint: "/api/v1/sms/send",
    method: "POST",
    status: "deprecated",
    owner: "David Liu",
    lastCalledAt: "2026-03-28T14:00:00Z",
    description: "Legacy SMS sending endpoint. Use /v2/messaging instead.",
    authType: "api_key",
    successRate: 92.0,
    avgLatency: 600,
    callsToday: 0,
  },
  {
    id: "api-010",
    name: "Webhook Relay",
    endpoint: "/api/v1/webhooks/relay",
    method: "POST",
    status: "active",
    owner: "Henry Zhao",
    lastCalledAt: "2026-04-01T09:08:00Z",
    description: "Relays incoming webhooks to registered consumer endpoints.",
    authType: "none",
    successRate: 98.5,
    avgLatency: 150,
    callsToday: 34500,
  },
];

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  apiCount: number;
  inputSchema: string;
  outputMapping: string;
  status: "published" | "draft";
  createdAt: string;
  usageCount: number;
}

export const mockSkills: Skill[] = [
  {
    id: "skill-001",
    name: "Customer Onboarding",
    description: "Automates new customer registration, email verification, and initial profile setup.",
    icon: "UserPlus",
    apiCount: 3,
    inputSchema: '{"name": "string", "email": "string", "plan": "string"}',
    outputMapping: '{"userId": "$.auth.userId", "status": "$.profile.status"}',
    status: "published",
    createdAt: "2026-03-15",
    usageCount: 1240,
  },
  {
    id: "skill-002",
    name: "Order Fulfillment",
    description: "Handles end-to-end order processing from payment to shipping notification.",
    icon: "Package",
    apiCount: 4,
    inputSchema: '{"orderId": "string", "items": "array", "address": "object"}',
    outputMapping: '{"trackingNumber": "$.shipping.trackingId", "eta": "$.shipping.eta"}',
    status: "published",
    createdAt: "2026-03-20",
    usageCount: 890,
  },
  {
    id: "skill-003",
    name: "Data Sync Pipeline",
    description: "Synchronizes data between CRM and analytics platforms on a scheduled basis.",
    icon: "RefreshCw",
    apiCount: 2,
    inputSchema: '{"source": "string", "destination": "string", "filters": "object"}',
    outputMapping: '{"syncedRecords": "$.result.count", "errors": "$.result.errors"}',
    status: "draft",
    createdAt: "2026-03-28",
    usageCount: 0,
  },
  {
    id: "skill-004",
    name: "Fraud Detection Alert",
    description: "Analyzes transaction patterns and triggers alerts for suspicious activities.",
    icon: "ShieldAlert",
    apiCount: 3,
    inputSchema: '{"transactionId": "string", "amount": "number", "metadata": "object"}',
    outputMapping: '{"riskScore": "$.analysis.score", "action": "$.analysis.recommendation"}',
    status: "published",
    createdAt: "2026-03-10",
    usageCount: 4560,
  },
  {
    id: "skill-005",
    name: "Report Generator",
    description: "Aggregates data from multiple sources and generates formatted PDF reports.",
    icon: "FileText",
    apiCount: 5,
    inputSchema: '{"reportType": "string", "dateRange": "object", "format": "string"}',
    outputMapping: '{"reportUrl": "$.output.url", "pageCount": "$.output.pages"}',
    status: "published",
    createdAt: "2026-03-05",
    usageCount: 670,
  },
  {
    id: "skill-006",
    name: "Smart Notification",
    description: "Intelligently routes notifications across email, SMS, and push based on user preferences.",
    icon: "Bell",
    apiCount: 3,
    inputSchema: '{"userId": "string", "message": "string", "priority": "string"}',
    outputMapping: '{"delivered": "$.result.channels", "status": "$.result.status"}',
    status: "draft",
    createdAt: "2026-03-30",
    usageCount: 0,
  },
];

export interface LogEntry {
  id: string;
  timestamp: string;
  apiName: string;
  method: string;
  endpoint: string;
  statusCode: number;
  latency: number;
  caller: string;
  level: "info" | "warning" | "error";
}

export const mockLogs: LogEntry[] = [
  { id: "log-001", timestamp: "2026-04-01T09:10:23Z", apiName: "Analytics Events", method: "POST", endpoint: "/api/v1/analytics/events", statusCode: 200, latency: 32, caller: "web-app", level: "info" },
  { id: "log-002", timestamp: "2026-04-01T09:10:21Z", apiName: "User Authentication", method: "POST", endpoint: "/api/v1/auth/login", statusCode: 200, latency: 115, caller: "mobile-app", level: "info" },
  { id: "log-003", timestamp: "2026-04-01T09:10:18Z", apiName: "Payment Processing", method: "POST", endpoint: "/api/v1/payments/charge", statusCode: 500, latency: 2100, caller: "checkout-svc", level: "error" },
  { id: "log-004", timestamp: "2026-04-01T09:10:15Z", apiName: "Inventory Lookup", method: "GET", endpoint: "/api/v1/inventory/search", statusCode: 200, latency: 78, caller: "web-app", level: "info" },
  { id: "log-005", timestamp: "2026-04-01T09:10:12Z", apiName: "Webhook Relay", method: "POST", endpoint: "/api/v1/webhooks/relay", statusCode: 429, latency: 5, caller: "partner-api", level: "warning" },
  { id: "log-006", timestamp: "2026-04-01T09:10:10Z", apiName: "File Upload", method: "POST", endpoint: "/api/v1/files/upload", statusCode: 200, latency: 1230, caller: "admin-panel", level: "info" },
  { id: "log-007", timestamp: "2026-04-01T09:10:08Z", apiName: "Order Creation", method: "POST", endpoint: "/api/v1/orders", statusCode: 201, latency: 198, caller: "web-app", level: "info" },
  { id: "log-008", timestamp: "2026-04-01T09:10:05Z", apiName: "User Profile", method: "GET", endpoint: "/api/v1/users/:id", statusCode: 404, latency: 45, caller: "mobile-app", level: "warning" },
  { id: "log-009", timestamp: "2026-04-01T09:10:02Z", apiName: "Analytics Events", method: "POST", endpoint: "/api/v1/analytics/events", statusCode: 200, latency: 28, caller: "web-app", level: "info" },
  { id: "log-010", timestamp: "2026-04-01T09:09:58Z", apiName: "Payment Processing", method: "POST", endpoint: "/api/v1/payments/charge", statusCode: 200, latency: 320, caller: "checkout-svc", level: "info" },
  { id: "log-011", timestamp: "2026-04-01T09:09:55Z", apiName: "Email Notification", method: "POST", endpoint: "/api/v1/notifications/email", statusCode: 503, latency: 5000, caller: "order-svc", level: "error" },
  { id: "log-012", timestamp: "2026-04-01T09:09:50Z", apiName: "Inventory Lookup", method: "GET", endpoint: "/api/v1/inventory/search", statusCode: 200, latency: 92, caller: "web-app", level: "info" },
];

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: "active" | "paused" | "draft";
  trigger: "cron" | "webhook" | "manual";
  cronExpression?: string;
  lastRunAt: string;
  nodeCount: number;
  successRate: number;
}

export const mockWorkflows: Workflow[] = [
  {
    id: "wf-001",
    name: "Daily Report Pipeline",
    description: "Fetches analytics data, generates reports, and emails them to stakeholders.",
    status: "active",
    trigger: "cron",
    cronExpression: "0 8 * * *",
    lastRunAt: "2026-04-01T08:00:00Z",
    nodeCount: 4,
    successRate: 98.5,
  },
  {
    id: "wf-002",
    name: "New Order Processing",
    description: "Validates payment, updates inventory, and triggers fulfillment on new orders.",
    status: "active",
    trigger: "webhook",
    lastRunAt: "2026-04-01T09:05:00Z",
    nodeCount: 5,
    successRate: 99.1,
  },
  {
    id: "wf-003",
    name: "User Churn Analysis",
    description: "Analyzes user behavior patterns and sends alerts for at-risk accounts.",
    status: "paused",
    trigger: "cron",
    cronExpression: "0 0 * * 1",
    lastRunAt: "2026-03-25T00:00:00Z",
    nodeCount: 3,
    successRate: 97.0,
  },
  {
    id: "wf-004",
    name: "Data Backup Sync",
    description: "Backs up critical data and syncs to disaster recovery environment.",
    status: "active",
    trigger: "cron",
    cronExpression: "0 2 * * *",
    lastRunAt: "2026-04-01T02:00:00Z",
    nodeCount: 3,
    successRate: 100,
  },
];
