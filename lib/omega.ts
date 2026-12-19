import { connections, connectionStatus, connectionStatusIds, getSystem, layers, maturity, operating, systems, type ConnectionStatus, type Duty, type Maturity } from "@/data/strategy/registry";
import { classOfLayer, duties, portfolio, starViews, type Portfolio, type ViewId } from "@/data/strategy/omega";
import type { Locale } from "@/lib/i18n";

/** Every duty in one place: the operating seven from the registry, the rest from omega.ts. */
export const getDuty = (id: string): Duty | undefined => operating.find((item) => item.id === id) ?? duties.find((item) => item.id === id);
export const portfolioOf = (id: string): Portfolio | undefined => {
  const layer = layers.find((item) => item.systems.includes(id));
  return layer && classOfLayer[layer.id];
};

/** The connections of one system, gathered by how far each has come. Empty groups are left out. */
export function relations(id: string, locale: Locale) {
  return connectionStatusIds.map((status) => ({
    status, label: connectionStatus[status].label[locale],
    systems: connections.filter((item) => item.status === status && (item.from === id || item.to === id)).map((item) => {
      const other = getSystem(item.from === id ? item.to : item.from);
      return { id: other.id, name: other.name[locale] };
    })
  })).filter((group) => group.systems.length);
}

export type StarNode = { id: string; name: string; role: string; duty: string; maturity: Maturity; maturityLabel: string; className: string; href?: string; external: boolean; relations: ReturnType<typeof relations> };
export type StarMap = {
  views: { id: ViewId; name: string; note: string; nodes: { id: string; x: number; y: number }[]; links: { from: string; to: string; status: ConnectionStatus }[] }[];
  nodes: Record<string, StarNode>;
};

/** Plain data for one language, prepared on the server so that the browser does not load the registry. */
export function starMap(locale: Locale): StarMap {
  const ids = [...new Set(starViews.flatMap((view) => view.nodes.map((node) => node.id)))];
  return {
    views: starViews.map((view) => {
      const shown = new Set(view.nodes.map((node) => node.id));
      return { id: view.id, name: view.name[locale], note: view.note[locale], nodes: view.nodes.map((node) => ({ ...node })),
        links: connections.filter((item) => shown.has(item.from) && shown.has(item.to)).map(({ from, to, status }) => ({ from, to, status })) };
    }),
    nodes: Object.fromEntries(ids.map((id) => {
      const system = getSystem(id), kind = portfolioOf(id);
      return [id, { id, name: system.name[locale], role: system.role[locale], duty: getDuty(id)?.duty[locale] ?? "", maturity: system.maturity, maturityLabel: maturity[system.maturity].label[locale],
        className: kind ? portfolio[kind][locale] : "", href: system.href, external: Boolean(system.href?.startsWith("http")), relations: relations(id, locale) }];
    }))
  };
}

/** Class and maturity of every listed system, for the homepage rail and the product pages. */
export const railFacts = (locale: Locale) => Object.fromEntries(systems.filter((system) => system.listed).map((system) => {
  const kind = portfolioOf(system.id);
  if (!kind) throw new Error(`No portfolio class: ${system.id}`);
  return [system.id, { kind, kindLabel: portfolio[kind][locale], maturity: maturity[system.maturity].label[locale] }];
}));
