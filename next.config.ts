import type { NextConfig } from "next";
import { PHASE_PRODUCTION_SERVER } from "next/constants";
import small from "./tools/small.mjs";

const config: NextConfig = { reactStrictMode: true, experimental: { inlineCss: true } };
export default async (phase: string): Promise<NextConfig> => (phase === PHASE_PRODUCTION_SERVER ? config : { ...config, env: { SMALL: JSON.stringify(await small()) } });
