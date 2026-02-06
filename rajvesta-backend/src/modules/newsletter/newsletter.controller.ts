import { Request, Response } from "express";
import * as newsletterService from "./newsletter.service";

export const subscribe = async (req: Request, res: Response) => {
  try {
    const subscriber = await newsletterService.subscribe(req.body);
    res.status(201).json({
      success: true,
      data: subscriber,
      message: "Subscribed successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to subscribe",
    });
  }
};

export const getSubscribers = async (req: Request, res: Response) => {
  try {
    const subscribers = await newsletterService.getSubscribers();
    res.status(200).json({
      success: true,
      data: subscribers,
      message: "Subscribers retrieved successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch subscribers",
    });
  }
};

export const unsubscribe = async (req: Request, res: Response) => {
  try {
    await newsletterService.unsubscribe(req.params.id);
    res.status(200).json({
      success: true,
      message: "Unsubscribed successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error instanceof Error ? error.message : "Failed to unsubscribe",
    });
  }
};
