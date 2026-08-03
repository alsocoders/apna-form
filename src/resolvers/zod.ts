import type { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import type { FieldValues, Resolver } from "react-hook-form"

export function createZodResolver<T extends FieldValues>(
  schema: z.ZodType<T, unknown>
): Resolver<T> {
  return zodResolver(schema as never) as Resolver<T>
}

export { zodResolver }
