import type { ReactNode } from "react";
import type { PolicyKind, PolicyProduct } from "./meta";
import { aegisPolicies } from "./aegis";

export interface PolicySection {
  id: string;
  title: string;
  content: ReactNode;
}

export type ProductPolicies = Record<PolicyKind, PolicySection[]>;

export const PRODUCT_POLICIES: Record<PolicyProduct, ProductPolicies> = {
  aegis: aegisPolicies,
};
