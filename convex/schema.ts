import { defineTable, defineSchema } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  projects: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    leaderId: v.string(),
    status: v.union(
      v.literal("ACTIVE"),
      v.literal("CLOSED"),
      v.literal("ON_HOLD")
    )
  }),

  services: defineTable({
    projectId: v.id("projects"),
    name: v.string(),
    description: v.optional(v.string()),
    remoteURL: v.string()
  }).index("by_project", ["projectId"]),

  branches: defineTable({
    serviceId: v.id("services"),
    env: v.string(),
    branch: v.string(),
  }).index("by_service", ["serviceId"]),
});