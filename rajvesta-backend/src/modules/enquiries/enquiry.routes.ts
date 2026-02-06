import { Router } from "express";
import * as enquiryController from "./enquiry.controller";

const router = Router();

router.post("/", enquiryController.createEnquiry);
router.get("/", enquiryController.getEnquiries);
router.get("/:id", enquiryController.getEnquiryById);
router.put("/:id", enquiryController.updateEnquiry);
router.delete("/:id", enquiryController.deleteEnquiry);

export default router;
