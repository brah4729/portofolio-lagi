/** Lets any component open a project sheet; Projects.tsx owns the sheet. */
export type OpenProject = { id: string; from: HTMLElement };

export const openProject = (id: string, from: HTMLElement) =>
  dispatchEvent(new CustomEvent<OpenProject>("open-project", { detail: { id, from } }));
