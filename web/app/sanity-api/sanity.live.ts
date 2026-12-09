import { defineLive } from "next-sanity/live";
import { client } from "./sanity.client";
import { token } from "./sanity.api";

// Tag commun à toutes les requêtes Sanity : purgé par /api/revalidate
// (webhook Sanity) à chaque create / update / delete publié.
export const SANITY_CACHE_TAG = "sanity";

// Centralise le fetch : perspective + stega (click-to-edit) + live updates,
// pilotés automatiquement par le draftMode de Next.
// <SanityLive /> n'est rendu qu'en draftMode (live edit dans le Studio) ;
// pour le public, le cache est purgé par le webhook /api/revalidate.
const live = defineLive({
  client,
  serverToken: token,
  browserToken: token,
});

export const { SanityLive } = live;

export const sanityFetch: typeof live.sanityFetch = (options) =>
  live.sanityFetch({
    ...options,
    tags: [SANITY_CACHE_TAG, ...(options.tags ?? [])],
  });
