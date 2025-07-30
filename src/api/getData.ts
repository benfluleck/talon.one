import type { Tree } from "../entities/tree";
import fakeApiData from "./data.json";

const api = {
  getApiData: (): Promise<Tree> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(fakeApiData as Tree);
      }, 500);
    });
  },
};

export default api;
