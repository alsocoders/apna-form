import type { FieldValues, Resolver } from "react-hook-form"

export async function createYupResolver<T extends FieldValues>(
  schema: unknown
): Promise<Resolver<T>> {
  const { yupResolver } = await import("@hookform/resolvers/yup")
  return yupResolver(schema as never) as unknown as Resolver<T>
}
