// geoServer.ts
import { GeoServer, Geometry } from "./types";
import * as turf from "@turf/turf";

export class TurfGeoServer implements GeoServer {
  async buffer(geom: Geometry, dist: number): Promise<Geometry> {
    return turf.buffer(geom as any, dist, { units: "meters" })!.geometry;
  }

  async intersects(a: Geometry, b: Geometry): Promise<boolean> {
    return turf.booleanIntersects(a as any, b as any);
  }

  async intersection(a: Geometry, b: Geometry): Promise<Geometry | null> {
    const inter = turf.intersect(a as any, b as any);
    return inter ? inter.geometry : null;
  }
}
