import { Request, Response } from "express";
import * as enquiryService from "./enquiry.service";

export const createEnquiry = async (req: Request, res: Response) => {
  try {
    const enquiry = await enquiryService.createEnquiry(req.body);
    res.status(201).json({
      success: true,
      data: enquiry,
      message: "Enquiry created successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to create enquiry",
    });
  }
};

export const getEnquiries = async (req: Request, res: Response) => {
  try {
    const enquiries = await enquiryService.getEnquiries();
    res.status(200).json({
      success: true,
      data: enquiries,
      message: "Enquiries retrieved successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch enquiries",
    });
  }
};

export const getEnquiryById = async (req: Request, res: Response) => {
  try {
    const enquiry = await enquiryService.getEnquiryById(req.params.id);
    if (!enquiry) {
      res.status(404).json({
        success: false,
        error: "Enquiry not found",
      });
      return;
    }
    res.status(200).json({
      success: true,
      data: enquiry,
      message: "Enquiry retrieved successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch enquiry",
    });
  }
};

export const updateEnquiry = async (req: Request, res: Response) => {
  try {
    const enquiry = await enquiryService.updateEnquiry(req.params.id, req.body);
    res.status(200).json({
      success: true,
      data: enquiry,
      message: "Enquiry updated successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to update enquiry",
    });
  }
};

export const deleteEnquiry = async (req: Request, res: Response) => {
  try {
    await enquiryService.deleteEnquiry(req.params.id);
    res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete enquiry",
    });
  }
};
