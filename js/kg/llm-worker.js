// Web Worker für WebLLM: das Sprachmodell rechnet hier, die Seite bleibt bedienbar.
import { WebWorkerMLCEngineHandler } from "https://esm.run/@mlc-ai/web-llm@0.2.89";

const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (msg) => handler.onmessage(msg);
