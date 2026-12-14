export interface Grant {
  action: string;
  groupIds?: readonly string[];
}

export function isAllowed(grants: readonly Grant[], action: string, groupId: string | null): boolean {
  return grants.some((grant) => {
    if (grant.action !== action && grant.action !== '*') return false;
    if (!grant.groupIds) return groupId === null;
    if (grant.groupIds.includes('*')) return true;
    return groupId !== null && grant.groupIds.includes(groupId);
  });
}
