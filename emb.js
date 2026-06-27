import { Embeddings } from "@langchain/core/embeddings";
import { pipeline } from "@xenova/transformers";

let extractor = null;

class LocalEmbeddings extends Embeddings {
  async init() {
    if (!extractor) {
      extractor = await pipeline(
        "feature-extraction",
        "Xenova/all-MiniLM-L6-v2"
      );
    }
  }

  async embedDocuments(texts) {
    await this.init();

    const embeddings = [];

    for (const text of texts) {
      const output = await extractor(text, {
        pooling: "mean",
        normalize: true,
      });

      embeddings.push(Array.from(output.data));
    }

    return embeddings;
  }

  async embedQuery(text) {
    await this.init();

    const output = await extractor(text, {
      pooling: "mean",
      normalize: true,
    });

    return Array.from(output.data);
  }
}

export const embeddings = new LocalEmbeddings();