// Auditable base type
export interface Audit {
  tenant_id: string;
  created_by: string;
  created_at: string; // ISO string
  audit_hash: string;
}

export interface Tenant extends Audit {
  id: string;
  name: string;
  configs: Record<string, any>;
}

export interface Store extends Audit {
  id: string;
  tenant_id: string;
  address: string;
  gstin: string;
  tid?: string;
  mid?: string;
}

export type UserRole = 'cashier' | 'manager' | 'franchise_owner' | 'finance' | 'ops' | 'admin';

export interface User extends Audit {
  id: string;
  tenant_id: string;
  role: UserRole;
  scopes: string[]; // Format: tenant_id:region_id:store_id
  name: string;
  email: string;
}

export type CustomerType = 'B2C' | 'B2B';
export interface Customer extends Audit {
  id: string;
  tenant_id: string;
  type: CustomerType;
  mobile: string;
  pan?: string;
  gstin?: string;
  kyc_status: 'pending' | 'verified' | 'failed';
  name?: string;
}

export interface Product extends Audit {
  sku: string;
  tenant_id: string;
  name: string;
  attributes: Record<string, any>;
  tax_class: string;
  hsn_sac: string;
  mrp: number;
  image_url?: string;
  warranty?: string;
  return_policy?: string;
}

export interface PriceList extends Audit {
  id: string;
  rules: any; // Advanced structure for rule engines
  validity: {
    from: string;
    to: string;
  };
  priority: number;
}

export interface Promotion extends Audit {
  id: string;
  rules: any;
  validity: {
    from: string;
    to: string;
  };
  priority: number;
}

export interface InventorySnapshot extends Audit {
  store_id: string;
  sku: string;
  qty: number;
  virtual_qty: number;
  ts: string;
}

export interface OrderLine {
  sku: string;
  qty: number;
  price: number;
  tax: number;
  total: number;
}

export interface Order extends Audit {
  id: string;
  tenant_id: string;
  store_id: string;
  lines: OrderLine[];
  taxes: Record<string, number>;
  totals: {
    subtotal: number;
    tax: number;
    total: number;
  };
  customer_id?: string;
  status: string;
}

export type MopType = 'cash' | 'card' | 'upi' | 'emi' | 'wallet' | 'bnpl';
export interface Payment extends Audit {
  order_id: string;
  mop: MopType;
  amount: number;
  ref?: string; // RRN/UTR/EDC ref
  status: string;
}

export interface Invoice extends Audit {
  id: string;
  order_id: string;
  number: string;
  pdf_url?: string;
  einvoice_fields?: Record<string, any>;
}

export interface Return extends Audit {
  id: string;
  original_order_id: string;
  reason: string;
  resolution: string;
  refund_ref?: string;
}

export interface ReconciliationRecord extends Audit {
  source_file: string;
  keyset: Record<string, any>;
  match_status: string;
  variance: number;
}

export interface CashLedger extends Audit {
  store_day: string; // yyyy-mm-dd
  openings: number;
  collections: number;
  payouts: number;
  variance: number;
  cms_ref?: string;
}
