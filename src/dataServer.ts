// dataServer.ts
import { DataServer, Geometry } from "./types";

export class MockDataServer implements DataServer {
  async getRutas(): Promise<Geometry[]> {
    return [
      { type: "LineString", coordinates: [[0, 0], [5, 5]] }
    ];
  }

  async getPredios(): Promise<Geometry[]> {
    return [
      { type: "Polygon", coordinates: [[[1,1],[2,1],[2,2],[1,2],[1,1]]] },
      { type: "Polygon", coordinates: [[[4,4],[5,4],[5,5],[4,5],[4,4]]] }
    ];
  }
}
