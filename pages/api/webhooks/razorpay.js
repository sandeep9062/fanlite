import dbConnect from "../../../lib/dbConnect";
import Creator from "../../../models/Creator";
import Subscription from "../../../models/Subscription";
import crypto from "crypto";

export const config = {
  api: {
    bodyParser: false, // Need raw body for webhook signature verification
  },
};

function getRawBody(req) {
  return new Promise((resolve, reject) => {
    let chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function verifyWebhookSignature(body, signature, secret) {
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");
  return expectedSignature === signature;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const rawBody = await getRawBody(req);
  const signature = req.headers["x-razorpay-signature"];

  if (
    !verifyWebhookSignature(rawBody, signature, process.env.RAZORPAY_KEY_SECRET)
  ) {
    return res.status(400).json({ error: "Invalid signature" });
  }

  const event = JSON.parse(rawBody.toString());

  await dbConnect();

  const eventType = event.event;

  // subscription.activated — when a subscription becomes active after first payment
  if (eventType === "subscription.activated") {
    const subData = event.payload.subscription.entity;
    const razorpaySubscriptionId = subData.id;

    const subscription = await Subscription.findOne({ razorpaySubscriptionId });
    if (!subscription) {
      return res.status(404).json({ error: "Subscription not found" });
    }

    subscription.status = "active";
    subscription.startDate = new Date(subData.start_at * 1000);
    subscription.currentPeriodEnd = new Date(subData.current_end * 1000);
    await subscription.save();

    // Increment creator subscriber count
    await Creator.findByIdAndUpdate(subscription.creator, {
      $inc: { subscriberCount: 1 },
    });

    return res.status(200).json({ received: true });
  }

  // subscription.charged — recurring payment succeeded (renewal)
  if (eventType === "subscription.charged") {
    const subData = event.payload.subscription.entity;
    const razorpaySubscriptionId = subData.id;

    const subscription = await Subscription.findOne({ razorpaySubscriptionId });
    if (!subscription) {
      return res.status(404).json({ error: "Subscription not found" });
    }

    // If it was 'created' (first payment), activate it
    if (subscription.status === "created") {
      subscription.status = "active";
      subscription.startDate = new Date(subData.start_at * 1000);
      subscription.currentPeriodEnd = new Date(subData.current_end * 1000);
      await subscription.save();

      await Creator.findByIdAndUpdate(subscription.creator, {
        $inc: { subscriberCount: 1 },
      });
    } else {
      // Renewal — just update the period end
      subscription.currentPeriodEnd = new Date(subData.current_end * 1000);
      await subscription.save();
    }

    return res.status(200).json({ received: true });
  }

  // subscription.cancelled / subscription.paused / subscription.expired
  if (
    eventType === "subscription.cancelled" ||
    eventType === "subscription.paused" ||
    eventType === "subscription.expired"
  ) {
    const subData = event.payload.subscription.entity;
    const razorpaySubscriptionId = subData.id;

    const subscription = await Subscription.findOne({ razorpaySubscriptionId });
    if (!subscription) {
      return res.status(404).json({ error: "Subscription not found" });
    }

    const wasActive = subscription.status === "active";
    subscription.status = eventType.replace("subscription.", "");
    await subscription.save();

    // Decrement subscriber count if it was active
    if (wasActive) {
      await Creator.findByIdAndUpdate(subscription.creator, {
        $inc: { subscriberCount: -1 },
      });
    }

    return res.status(200).json({ received: true });
  }

  // Acknowledge other events silently
  return res.status(200).json({ received: true });
}
