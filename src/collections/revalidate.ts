import { revalidateTag } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";

export const CONTENT_TAG = "cms";

const revalidate = (context: Record<string, unknown>) => {
  if (!context.skipRevalidate) revalidateTag(CONTENT_TAG, "max");
};

export const revalidateOnChange: CollectionAfterChangeHook = ({ doc, req }) => {
  revalidate(req.context);
  return doc;
};

export const revalidateOnDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidate(req.context);
  return doc;
};

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  revalidate(req.context);
  return doc;
};

export const contentHooks = { afterChange: [revalidateOnChange], afterDelete: [revalidateOnDelete] };
