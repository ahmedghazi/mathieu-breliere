import { createClient } from "next-sanity";
import { projectId, dataset, apiVersion, studioUrl } from "./sanity.api";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // false: après la purge du webhook, Next refetch immédiatement ; l'API CDN
  // peut encore servir l'ancienne version, qui serait alors remise en cache.
  // Le cache Next (tag "sanity") joue déjà le rôle de CDN.
  useCdn: false,
  perspective: "published",
  // only active when draftMode is enabled (see sanity.live.ts)
  stega: { studioUrl },
});

export const sanityConfig = {
  projectId: projectId,
  dataset: dataset,
};
