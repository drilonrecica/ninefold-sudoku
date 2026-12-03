import { NINEFOLD_API_BASE_URL } from '$app/env/private';

export function apiBaseUrl(): string {
  return (NINEFOLD_API_BASE_URL ?? 'http://127.0.0.1:8080').replace(/\/$/, '');
}
