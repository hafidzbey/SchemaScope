/**
 * SchemaScope — Domain Configuration
 * ----------------------------------
 * Single source of truth for the brand, product domain, and the headline
 * capabilities surfaced in the UI shell & README. Kept UNIQUE to
 * SchemaScope so the Material 3 theming stays domain-specific.
 */
export interface DomainConfig {
  /** Display brand name used in the header, README H1, and marketing copy. */
  appName: string;
  /** One-line product promise rendered under the brand. */
  tagline: string;
  /** Canonical product domain slug. */
  domain: string;
  /** Primary M3 hue key — drives the tonal accent across the workspace. */
  accent: 'green';
  /** Headline feature labels shown in the UI shell & README feature grid. */
  features: string[];
}

export const domainConfig: DomainConfig = {
  appName: 'SchemaScope',
  tagline: 'Database schema visualizer, ERD builder & schema diff tool',
  domain: 'database-schema',
  accent: 'green',
  features: [
    'ERD canvas',
    'Schema explorer',
    'SQL diff',
    'Migration',
  ],
};

export default domainConfig;
