import { Module } from "./types";

// Static imports for all module JSON files
// This approach works with Next.js static generation
import module1 from "@/content/modules/module-1.json";
import module2 from "@/content/modules/module-2.json";
import module3 from "@/content/modules/module-3.json";
import module4 from "@/content/modules/module-4.json";
import module5 from "@/content/modules/module-5.json";
import module6 from "@/content/modules/module-6.json";
import module7 from "@/content/modules/module-7.json";
import module8 from "@/content/modules/module-8.json";

/* eslint-disable @typescript-eslint/no-explicit-any */
const modules: Module[] = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
] as any as Module[];

export function getAllModules(): Module[] {
  return modules;
}

export function getModule(id: number): Module | undefined {
  return modules.find((m) => m.id === id);
}

export function getModuleIds(): number[] {
  return modules.map((m) => m.id);
}

export const TOTAL_MODULES = 8;
