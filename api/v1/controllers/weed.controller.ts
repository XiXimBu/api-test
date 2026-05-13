// Dung de lay kieu Request/Response/CookieOptions giup controller co typing ro rang trong TypeScript.
import { Request, Response } from "express";
import weedService from "../services/weed.services";

// Khai báo lại kiểu AppError để TypeScript hiểu statusCode
type AppError = Error & {
  statusCode?: number;
};

// [POST] /api/v1/weeds/seed-weeds
const seedWeeds = async (req: Request, res: Response): Promise<void> => {
  try {
    const results = await weedService.seedWeeds();

    res.status(200).json({
      success: true,
      message: 'Seed 3 bản ghi dữ liệu giả thành công',
      data: results
    });
  } catch (error) {
    const appError = error as AppError;

    res.status(appError.statusCode || 500).json({
      success: false,
      message: appError.message || 'Internal server error',
    });
  }
};

export default { seedWeeds };