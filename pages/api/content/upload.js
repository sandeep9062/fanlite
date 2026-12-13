import dbConnect from "../../../lib/dbConnect";
import Creator from "../../../models/Creator";
import Content from "../../../models/Content";
import { getUserFromRequest } from "../../../lib/auth";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import crypto from "crypto";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

export default async function handler(req, res) {
  const authUser = getUserFromRequest(req);
  if (!authUser) {
    return res.status(401).json({ error: "Please log in" });
  }
  if (authUser.role !== "creator") {
    return res.status(403).json({ error: "Only creators can upload content" });
  }

  await dbConnect();

  const creator = await Creator.findOne({ user: authUser.userId });
  if (!creator) {
    return res
      .status(404)
      .json({ error: "Creator profile not found. Set up your page first." });
  }

  if (req.method === "POST") {
    // Step 1: Generate a pre-signed S3 PUT URL
    const { fileName, fileType, caption, locked } = req.body;

    if (!fileName || !fileType) {
      return res
        .status(400)
        .json({ error: "fileName and fileType are required" });
    }

    const ext = fileName.split(".").pop();
    const key = `creators/${creator._id}/${crypto.randomUUID()}.${ext}`;

    const putObjectCommand = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
      ContentType: fileType,
    });

    const signedUrl = await getSignedUrl(s3, putObjectCommand, {
      expiresIn: 3600,
    });

    return res.status(200).json({
      signedUrl,
      key,
      // The frontend should PUT the file to signedUrl, then call this endpoint again
      // with the same key to save the Content document
    });
  }

  if (req.method === "PUT") {
    // Step 2: After the frontend uploads to S3, save the Content document
    const { key, caption, locked, type } = req.body;

    if (!key || !type) {
      return res.status(400).json({ error: "key and type are required" });
    }

    const mediaUrl = `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

    const content = await Content.create({
      creator: creator._id,
      type,
      caption: caption || "",
      mediaUrl,
      locked: locked !== undefined ? locked : true,
    });

    return res.status(201).json({ content });
  }

  if (req.method === "GET") {
    // Return the creator's posts
    const posts = await Content.find({ creator: creator._id })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({ posts });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
