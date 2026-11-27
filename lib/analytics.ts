const materialPaths = [
  ["/products/uhmwpe-wear-parts", "UHMWPE"],
  ["/products/peek-machined-parts", "PEEK"],
  ["/products/peek-sheet", "PEEK Sheet"],
  ["/products/peek-rod", "PEEK Rod"],
  ["/materials/polycarbonate-pc", "Polycarbonate PC"],
  ["/materials/acrylic-pmma", "Acrylic PMMA"],
  ["/materials/pom-acetal", "POM / Acetal"],
  ["/materials/nylon-pa", "Nylon PA"],
  ["/materials/uhmwpe", "UHMWPE"],
  ["/materials/peek", "PEEK"],
  ["/materials/ptfe", "PTFE"],
  ["/materials/hdpe", "HDPE"],
  ["/materials/abs", "ABS"],
  ["/materials/pp", "PP"]
] as const;

export function getPagePath(pathname?: string) {
  if (pathname) {
    return pathname;
  }

  if (typeof window === "undefined") {
    return "/";
  }

  return `${window.location.pathname}${window.location.search}`;
}

export function inferMaterial(pathname: string) {
  const normalizedPath = pathname.toLowerCase();
  const match = materialPaths.find(([path]) => normalizedPath.startsWith(path));
  return match?.[1] ?? "not_specified";
}
