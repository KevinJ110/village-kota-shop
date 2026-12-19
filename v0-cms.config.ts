import { z } from "zod";
import { defaultSchema, defineCollection, defineConfig, fields } from "v0-cms/config";

const publishable = z.enum(["published", "draft"]).default("published");

export default defineConfig({
  collections: {
    menu: defineCollection({
      label: "Menu",
      body: false,
      titleField: "name",
      schema: z.object({
        name: z.string().min(1),
        category: z.enum(["Kotas", "Large meals", "Extras", "Drinks"]),
        price: z.string().min(1),
        order: z.number().int().default(99),
        ingredients: fields.tags().default([]),
        status: publishable
      })
    }),
    blog: defineCollection({
      label: "Stories",
      schema: defaultSchema.extend({ author: z.string().optional() })
    }),
    team: defineCollection({
      label: "Team",
      body: false,
      titleField: "name",
      schema: z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        image: fields.image().optional(),
        bio: fields.textarea(),
        status: publishable
      })
    }),
    gallery: defineCollection({
      label: "Gallery",
      body: false,
      titleField: "caption",
      schema: z.object({
        caption: z.string().min(1),
        image: fields.image(),
        alt: z.string().min(1),
        order: z.number().int().default(0),
        status: publishable
      })
    }),
    pages: defineCollection({
      label: "Pages",
      schema: z.object({
        title: z.string().min(1),
        eyebrow: z.string().min(1),
        image: fields.image().optional(),
        email: fields.email().optional(),
        phone: z.string().optional(),
        address: z.string().optional(),
        openingHours: fields.textarea().optional()
      })
    })
  }
});
