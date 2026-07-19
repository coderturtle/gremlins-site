// @ts-check
import { defineConfig } from 'astro/config';

// gremlins.io — catalog of proven, portable Gremlin workflow definitions.
// Hosted on AWS (private S3 + CloudFront), same pattern as theagentictekton.com;
// see infra/aws-static-site/.
export default defineConfig({
  site: 'https://gremlins.io',
});
