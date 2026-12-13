import dbConnect from "../../../lib/dbConnect";
import Creator from "../../../models/Creator";
import Subscription from "../../../models/Subscription";
import { getUserFromRequest } from "../../../lib/auth";
import razorpay from "../../../lib/razorpay";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const authUser = getUserFromRequest(req);
  if (!authUser) {
    return res.status(401).json({ error: "Please log in" });
  }

  await dbConnect();

  const { creatorId } = req.body;
  if (!creatorId) {
    return res.status(400).json({ error: "creatorId is required" });
  }

  const creator = await Creator.findById(creatorId);
  if (!creator) {
    return res.status(404).json({ error: "Creator not found" });
  }

  // If the creator doesn't have a Razorpay plan yet, create one
  if (!creator.razorpayPlanId) {
    const plan = await razorpay.plans.create({
      period: "monthly",
      interval: 1,
      item: {
        name: `${creator.username} monthly subscription`,
        amount: creator.monthlyPrice * 100, // Razorpay expects amount in paise
        currency: "INR",
        description: `Monthly subscription to @${creator.username}`,
      },
    });

    creator.razorpayPlanId = plan.id;
    await creator.save();
  }

  // Create a Razorpay subscription
  const razorpaySubscription = await razorpay.subscriptions.create({
    plan_id: creator.razorpayPlanId,
    customer_notify: 1,
    total_count: 12, // 12 monthly renewals, then expired
    notes: {
      creatorId: creator._id.toString(),
      fanId: authUser.userId,
    },
  });

  // Save locally
  const subscription = await Subscription.create({
    fan: authUser.userId,
    creator: creator._id,
    razorpaySubscriptionId: razorpaySubscription.id,
    status: "created",
  });

  return res.status(201).json({
    subscription_id: razorpaySubscription.id,
    key: process.env.RAZORPAY_KEY_ID,
    amount: creator.monthlyPrice * 100,
    currency: "INR",
    name: creator.username,
    description: `Monthly subscription to @${creator.username}`,
  });
}
