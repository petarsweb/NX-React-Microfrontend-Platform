import { ReactNode } from 'react';

// Shared types for micro-frontends
export interface MicroFrontendConfig {
  name: string;
  url: string;
  scope: string;
  module: string;
}

export interface RouteConfig {
  path: string;
  component: string;
  microfrontend?: string;
}

export interface RemoteAppConfig {
  name: string;
  port: number;
  exposes: Record<string, string>;
}

// Common UI component props
export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

export function types(): string {
  return 'types';
}