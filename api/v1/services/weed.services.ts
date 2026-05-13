import Weed from "../../../models/weed.model";

type AppError = Error & {
  statusCode?: number;
};

const createAppError = (message: string, statusCode: number): AppError => {
  const error = new Error(message) as AppError;
  error.statusCode = statusCode;
  return error;
};

const seedWeeds = async (): Promise<unknown[]> => {
  const baseData = {
    timestamp: "2026-05-13T08:00:00Z",
    weed_detected: true,
    confidence_score: 0.95,
    weed_type: "Cỏ mần trầu",
    location: {
      lat: 10.762622,
      lng: 106.660172
    },
    image_url: "https://storage.example.com/images/scan_01.jpg"
  };

  const results = [];
  
  // Seed 3 bản ghi
  for (let i = 1; i <= 3; i++) {
    const payload = {
      ...baseData,
      // Tạo scan_id duy nhất
      scan_id: `ZONE_0${i}_SEED_${Date.now()}`
    };

    try {
      // 1. Lưu bản ghi vào MongoDB trước
      const newWeedRecord = new Weed(payload);
      await newWeedRecord.save();

      // 2. Gọi qua Gateway API đã viết ở app.ts (Gateway API sẽ CHỈ lo việc lưu vào Blockchain)
      const response = await fetch('http://localhost:8080/api/weed-detection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const result = await response.json();
      
      // 3. Cập nhật lại txId từ Blockchain vào bản ghi MongoDB
      if (result && result.txId) {
        newWeedRecord.tx_id = result.txId;
        await newWeedRecord.save();
      }

      results.push({
        mongoData: newWeedRecord,
        blockchainData: result
      });
    } catch (err) {
      throw createAppError(`Lỗi khi xử lý record ${i}: ${err}`, 500);
    }
  }

  return results;
};

export default { seedWeeds };
