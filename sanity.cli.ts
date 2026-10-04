import { defineCliConfig } from "sanity/cli";
import { projectId, dataset } from "./sanity/lib/config";

export default defineCliConfig({ api: { projectId, dataset } });
