import mongoose from "mongoose";

interface Location {
    lat: number;
    lng: number;
}

export interface WeedDocument extends mongoose.Document {
    scan_id: string;
    timestamp: Date;
    weed_detected: boolean;
    confidence_score: number;
    weed_type?: string;
    location: Location;
    image_url?: string;
    tx_id?: string;
    createdAt: Date;
    updatedAt: Date;
}

const weedSchema = new mongoose.Schema<WeedDocument>(
    {
        scan_id: { type: String, required: true },
        timestamp: { type: Date, required: true },
        weed_detected: { type: Boolean, required: true },
        confidence_score: { type: Number, required: true },
        weed_type: String,
        location: {
            lat: Number,
            lng: Number
        },
        image_url: String,
        tx_id: String, // Lưu transaction ID từ Blockchain để tham chiếu
    },
    { timestamps: true }
);

const Weed = mongoose.model<WeedDocument>("Weed", weedSchema, "weeds");

export default Weed;
