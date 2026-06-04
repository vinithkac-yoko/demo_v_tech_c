export type JobStatus =
  | "New Lead"
  | "Quote Pending"
  | "Quote Approved"
  | "PO Received"
  | "Material Ready"
  | "Sheet Laser"
  | "Tube Laser Outsourcing"
  | "Bending"
  | "Fabrication"
  | "Grinding"
  | "Powder Coating"
  | "Packing"
  | "Dispatch Ready"
  | "Completed"
  | "Material Shortage"
  | "Delayed";

export type RiskLevel = "On Track" | "At Risk" | "Delayed" | "Ready" | "Waiting" | "New";

export interface Customer {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
}

export interface Job {
  id: string;
  customerId: string;
  customerName: string;
  product: string;
  status: JobStatus;
  dueDate: string;
  riskLevel: RiskLevel;
  material: string;
  thickness?: string;
  quantity: number;
  drawingRef?: string;
  description?: string;
  assignedTo?: string;
  startDate?: string;
  notes?: string;
}

export interface QuoteLineItem {
  description: string;
  amount: number;
}

export interface Quote {
  jobId: string;
  lineItems: QuoteLineItem[];
  subtotal: number;
  gstPercent: number;
  gstAmount: number;
  total: number;
  status: "Draft" | "Internal Review" | "Approved" | "Sent";
  createdAt: string;
}

export interface Material {
  id: string;
  name: string;
  specification: string;
  required: number;
  unit: string;
  available: number;
  status: "Available" | "Shortage" | "Ordered" | "Received";
  jobId: string;
  supplier?: string;
}

export interface Lead {
  id: string;
  customerName: string;
  contactPerson: string;
  phone: string;
  email: string;
  requirementDescription: string;
  drawingRef: string;
  drawingFileType: string;
  material: string;
  thickness: string;
  quantity: number;
  expectedDelivery: string;
  notes: string;
  status: "New" | "In Review" | "Converted";
}

export interface ProductionUpdate {
  jobId: string;
  stage: string;
  completedQty: number;
  pendingQty: number;
  remarks: string;
  updatedBy: string;
  updatedAt: string;
}

export interface ApprovalState {
  status: "Draft" | "Internal Review" | "Approved" | "Sent" | "Completed";
  content: string;
  editComment?: string;
}

export type UserRole =
  | "Owner"
  | "Sales"
  | "Engineering"
  | "Purchase"
  | "Production Supervisor"
  | "Dispatch";
