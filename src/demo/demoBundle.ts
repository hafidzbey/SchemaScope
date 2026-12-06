import {
  BASELINE_INVENTORY_SCHEMA,
  TARGET_INVENTORY_SCHEMA,
  createSeedOperationalData,
} from '../../server/seedData.ts';
import type { AuthUserDTO, WorkspaceBundle } from '../types/schema.ts';

/**
 * Frontend-only visitor demo. These credentials are invented for the demo
 * login shown in the UI; they are not a real backend account and grant no
 * server access. The bundle below reuses the app's own seed schemas and is
 * illustrative demo data, not a live database.
 */
export const DEMO_EMAIL = 'demo@schemascope.local';
export const DEMO_PASSWORD = 'demo1234';

export const DEMO_USER: AuthUserDTO = {
  id: 'usr_demo',
  email: DEMO_EMAIL,
  name: 'Demo Visitor',
  role: 'member',
  createdAt: new Date().toISOString(),
};

export function isDemoCredentials(email: string, password: string): boolean {
  return email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
}

export function getDemoBundle(): WorkspaceBundle {
  const wsId = 'ws_demo_inventory';
  const baseId = 'snap_demo_20240112';
  const targetId = 'snap_demo_20240208';
  const ops = createSeedOperationalData(wsId);
  if (ops.tags[0]) ops.tags[0].targetSnapshotId = targetId;
  if (ops.tags[1]) ops.tags[1].targetSnapshotId = baseId;

  return {
    workspace: {
      id: wsId,
      orgSlug: 'demo',
      name: 'Inventory (Demo)',
      baselineSnapshotId: baseId,
      activeSnapshotId: targetId,
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
    snapshots: [
      {
        id: baseId,
        workspaceId: wsId,
        datasourceId: null,
        versionTag: '20240112',
        label: 'From 20240112 (Baseline)',
        schemaJson: BASELINE_INVENTORY_SCHEMA,
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: targetId,
        workspaceId: wsId,
        datasourceId: null,
        versionTag: '20240208',
        label: 'To 20240208 (Current)',
        schemaJson: TARGET_INVENTORY_SCHEMA,
        createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
      },
    ],
    datasources: [],
    migrations: ops.migrations,
    ciRuns: ops.ciRuns,
    webhooks: ops.webhooks,
    tags: ops.tags,
    storageMode: 'memory',
    isDemoMode: true,
  };
}
