// types.ts
export type Geometry = GeoJSON.Geometry;

export interface DataServer {
  getRutas(): Promise<Geometry[]>;
  getPredios(): Promise<Geometry[]>;
}

export interface GeoServer {
  buffer(geom: Geometry, dist: number): Promise<Geometry>;
  intersects(a: Geometry, b: Geometry): Promise<boolean>;
  intersection(a: Geometry, b: Geometry): Promise<Geometry | null>;
}
