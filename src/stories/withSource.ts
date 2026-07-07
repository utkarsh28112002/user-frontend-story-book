// Helper so a story's "Show code" panel displays the component's real source
// instead of the <Component /> story JSX. Mutates the target so the default
// export stays a plain object literal (required by Storybook's CSF indexer).
//
//   import { attachSource } from "../withSource";
//   import __src from "!!raw-loader!../../components/atoms/Button.tsx";
//   const meta = { title: "Atoms/Button", component: Button } satisfies Meta<typeof Button>;
//   attachSource(meta, __src);
//   export default meta;

export function attachSource(target: object, code: string): void {
  const m = target as Record<string, any>;
  m.parameters = m.parameters ?? {};
  m.parameters.docs = m.parameters.docs ?? {};
  m.parameters.docs.source = {
    ...(m.parameters.docs.source ?? {}),
    code,
    language: "tsx"
  };
}

export function joinSources(...sources: string[]): string {
  return sources.map((s) => s.trim()).join("\n\n/* " + "-".repeat(60) + " */\n\n");
}
