"use client";

import dynamic from "next/dynamic";
import { ComponentType } from "react";

const AiCore = dynamic(() => import("./AiCore"), { ssr: false });

export type { AiCoreProps } from "./AiCore";

/** SSR-safe mount for the WebGL AI Core (three.js needs the browser). */
const AiCoreNoSSR = AiCore as ComponentType<any>;
export default AiCoreNoSSR;