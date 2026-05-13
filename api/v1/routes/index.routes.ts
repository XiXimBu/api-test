import weedRoutes from "./weed.routes";

import { Express } from "express";

const clientV1routes = (app: Express): void => {
  const version: string = 'api/v1';

  app.use(`/${version}/weeds`, weedRoutes);
};

export default clientV1routes;