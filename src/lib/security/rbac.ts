export type RoleCode =
  | "super_admin"
  | "founder"
  | "brand_admin"
  | "finance_admin"
  | "ops_coordinator"
  | "site_operator"
  | "instructor"
  | "pilot"
  | "community_manager"
  | "store_manager"
  | "content_manager"
  | "support"
  | "customer";

export interface AuthActor {
  userId: string;
  roles: RoleCode[];
  brandScope?: "cero-a-cien" | "skyfly";
  operatorScopeId?: string;
}

export type ProtectedAction =
  | "manage_pricing"
  | "approve_collaborator_docs"
  | "suspend_flying_site"
  | "view_own_bookings"
  | "view_other_pilot_payouts"
  | "execute_refund"
  | "authorize_flight_takeoff"
  | "view_exec_kpis";

export function hasAnyRole(actor: AuthActor | null, allowed: RoleCode[]): boolean {
  if (!actor || !actor.userId) return false;
  return actor.roles.some((r) => allowed.includes(r));
}

export function canPerformAction(
  actor: AuthActor | null,
  action: ProtectedAction
): { allowed: boolean; reason: string } {
  if (!actor) {
    return { allowed: false, reason: "Unauthenticated access denied" };
  }

  switch (action) {
    case "authorize_flight_takeoff":
      return {
        allowed: false,
        reason: "Safety invariant: software never auto-authorizes takeoffs",
      };
    case "view_other_pilot_payouts":
      if (hasAnyRole(actor, ["super_admin", "founder", "finance_admin"])) {
        return { allowed: true, reason: "Authorized finance/admin role" };
      }
      return {
        allowed: false,
        reason: "Pilot isolation: cannot view peer pilot payouts or private data",
      };
    case "manage_pricing":
      return hasAnyRole(actor, ["super_admin", "founder", "brand_admin"])
        ? { allowed: true, reason: "Authorized" }
        : { allowed: false, reason: "Requires founder or brand_admin role" };
    case "approve_collaborator_docs":
      return hasAnyRole(actor, ["super_admin", "founder", "ops_coordinator"])
        ? { allowed: true, reason: "Authorized" }
        : { allowed: false, reason: "Requires ops_coordinator or founder" };
    case "suspend_flying_site":
      return hasAnyRole(actor, ["super_admin", "founder", "ops_coordinator", "site_operator"])
        ? { allowed: true, reason: "Authorized" }
        : { allowed: false, reason: "Insufficient operational permissions" };
    case "execute_refund":
      return hasAnyRole(actor, ["super_admin", "founder", "finance_admin"])
        ? { allowed: true, reason: "Authorized" }
        : { allowed: false, reason: "Requires finance_admin or founder" };
    case "view_exec_kpis":
      return hasAnyRole(actor, ["super_admin", "founder", "finance_admin"])
        ? { allowed: true, reason: "Authorized" }
        : { allowed: false, reason: "Executive metrics restricted" };
    case "view_own_bookings":
      return { allowed: true, reason: "Authenticated user scoped to own records" };
  }
}

export type AiToolRequest = {
  toolId:
    | "search_published_catalog"
    | "get_own_passport_summary"
    | "get_exec_kpis"
    | "create_price_draft"
    | "authorize_takeoff";
  targetUserId?: string;
};

export function validateAiToolCall(
  actor: AuthActor | null,
  req: AiToolRequest
): { allowed: boolean; reason: string } {
  if (req.toolId === "authorize_takeoff") {
    return {
      allowed: false,
      reason: "AI is strictly prohibited from authorizing flights or medical fitness",
    };
  }
  if (req.toolId === "search_published_catalog") {
    return { allowed: true, reason: "Public catalog tool" };
  }
  if (!actor) {
    return { allowed: false, reason: "Authentication required for user/admin AI tools" };
  }
  if (req.toolId === "get_own_passport_summary") {
    if (req.targetUserId && req.targetUserId !== actor.userId && !hasAnyRole(actor, ["super_admin", "founder", "support"])) {
      return { allowed: false, reason: "Cross-user AI query blocked (BOLA protection)" };
    }
    return { allowed: true, reason: "Scoped to own user" };
  }
  if (req.toolId === "get_exec_kpis") {
    return canPerformAction(actor, "view_exec_kpis");
  }
  if (req.toolId === "create_price_draft") {
    return canPerformAction(actor, "manage_pricing");
  }
  return { allowed: false, reason: "Unknown AI tool" };
}
