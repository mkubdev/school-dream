import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { client } from "@/sanity/client";

const { projectId, dataset } = client.config();
const builder = createImageUrlBuilder({
  projectId: projectId ?? "",
  dataset: dataset ?? "production",
});

/** URL d'image Sanity (recadrage/hotspot respectés, format auto). */
export const urlFor = (source: SanityImageSource) =>
  builder.image(source).auto("format");
