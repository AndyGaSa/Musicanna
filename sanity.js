import { createClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION;

export const config = {
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
};

export const sanityClient = createClient(config);
// @sanity/image-url v2 throws on a null/asset-less source (some posts have
// no mainImage), so return null and let callers render conditionally.
export const urlFor = (source) => {
  if (!source || (!source.asset && !source._ref && !source._id)) {
    return null;
  }
  return createImageUrlBuilder(config).image(source);
};
