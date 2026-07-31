import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Gremlin definition schema — ratified against <hekton-machinery>/agents/gremlin-model.md
// (checkpoint A, 2026-07-19). One markdown file per Gremlin; slug is pinned in
// frontmatter, never filename-derived, so URLs survive file reorganisation.
//
// status:
//   example   — a format example, not a claimed pattern; badged EXAMPLE everywhere
//   coming    — announced (e.g. first public Gremlin in progress); workflow fields
//               optional because an announcement is not a definition
//   published — cleared the public-candidate bar: 3+ real runs, portable, human sign-off
//
// The trailing optional block is the "products later" slots — empty at launch.

const agent = z.object({
  role: z.string(),
  purpose: z.string(),
  input: z.string(),
  output: z.string(),
});

const handoff = z.object({
  from: z.string(),
  to: z.string(),
  contract: z.string(), // free text, per gremlin-model.md's prose contracts
});

const gremlins = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!_*.md'], base: './src/content/gremlins' }),
  schema: z
    .object({
      slug: z.string().regex(/^[a-z0-9-]+$/),
      name: z.string(),
      tagline: z.string(),
      type: z.enum(['A', 'B', 'C']),
      status: z.enum(['example', 'coming', 'published']),
      maturity: z.enum(['draft', 'v0', 'v1', 'v2']),
      artifact: z.string().optional(),
      agents: z.array(agent).optional(),
      handoffs: z.array(handoff).default([]),
      completion: z.string().optional(),
      human_gates: z.array(z.string()).optional(),
      // Type C only
      composes: z.array(z.string()).default([]),
      autonomy_policy: z.string().nullable().optional(),
      // metadata
      image: z.string().optional(),
      tags: z.array(z.string()).default([]),
      published: z.coerce.date(),
      updated: z.coerce.date(),
      // future product slots — all optional, empty at launch
      runs_verified: z.number().int().nullable().optional(),
      package_version: z.string().nullable().optional(),
      install: z
        .object({
          method: z.string(),
          command: z.string().optional(),
          artifact_url: z.string().optional(),
        })
        .nullable()
        .optional(),
      compatibility: z.array(z.string()).default([]),
      license: z.string().nullable().optional(),
    })
    .superRefine((d, ctx) => {
      if (d.status === 'coming') return;
      if (!d.artifact)
        ctx.addIssue({ code: 'custom', message: 'artifact is required unless status is "coming"' });
      if (!d.agents || d.agents.length < 1)
        ctx.addIssue({ code: 'custom', message: 'agents (min 1) is required unless status is "coming"' });
      if (!d.completion)
        ctx.addIssue({ code: 'custom', message: 'completion is required unless status is "coming"' });
      if (!d.human_gates || d.human_gates.length < 1)
        ctx.addIssue({
          code: 'custom',
          message: 'human_gates (min 1) is required — Gremlins never publish/deploy autonomously',
        });
      if (d.type === 'C' && d.composes.length < 1)
        ctx.addIssue({ code: 'custom', message: 'type C requires composes (the chained Gremlin slugs)' });
    }),
});

export const collections = { gremlins };
