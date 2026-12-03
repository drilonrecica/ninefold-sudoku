import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({ NINEFOLD_API_BASE_URL: { schema: (input) => input } });
