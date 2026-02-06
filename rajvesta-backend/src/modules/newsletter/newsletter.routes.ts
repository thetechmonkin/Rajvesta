import { Router } from "express";
import * as newsletterController from "./newsletter.controller";

const router = Router();

router.post("/subscribe", newsletterController.subscribe);
router.get("/subscribers", newsletterController.getSubscribers);
router.delete("/unsubscribe/:id", newsletterController.unsubscribe);

export default router;
