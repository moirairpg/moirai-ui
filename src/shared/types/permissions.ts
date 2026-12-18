export type PermissionLevel = 'READ' | 'WRITE' | 'OWNER';

export type ManagedAssetKind = 'worlds' | 'adventures';

export type AssetMember = {
  userId: string;
  username: string;
  displayName: string;
  level: PermissionLevel;
  isActive: boolean;
};

export type UpdateAssetPermissionsResult = {
  members: AssetMember[];
  notFound: string[];
  deactivated: string[];
};

export type AssetMemberDraft = {
  userId: string | null;
  username: string;
  displayName?: string;
  level: PermissionLevel;
  isActive?: boolean;
};
