import { Router } from "express";
import weedController from "../controllers/weed.controller";

const router: Router = Router();

router.post("/seed-weeds", weedController.seedWeeds);

export default router;
