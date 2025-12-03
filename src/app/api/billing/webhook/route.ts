import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is not set");
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}

function getSupabaseAdmin() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase environment variables not set");
  }
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  const stripe = getStripe();

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        await handleCheckoutCompleted(session as any);
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object;
        await handleInvoicePaid(invoice as any);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object;
        await handlePaymentFailed(invoice as any);
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object;
        await handleSubscriptionUpdated(subscription as any);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        await handleSubscriptionDeleted(subscription as any);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook handler error:", error);
    return NextResponse.json(
      { error: "Webhook handler failed" },
      { status: 500 }
    );
  }
}

async function handleCheckoutCompleted(session: any) {
  const userId = session.metadata?.user_id;
  const projectId = session.metadata?.project_id;

  if (!userId) return;

  if (session.mode === "subscription") {
    // Handle subscription checkout
    const stripe = getStripe();
    const subscription = await stripe.subscriptions.retrieve(
      session.subscription as string
    );

    const tier = getPlanTier((subscription.items.data[0] as any).price.id);

    const supabase = getSupabaseAdmin();
    await supabase
      .from("profiles")
      .update({
        subscription_tier: tier,
        subscription_status: "active",
      })
      .eq("id", userId);
  } else {
    // Handle one-time payment
    const supabase = getSupabaseAdmin();
    await supabase.from("payments").insert({
      user_id: userId,
      project_id: projectId || null,
      stripe_payment_intent_id: session.payment_intent as string,
      amount: session.amount_total || 0,
      currency: session.currency || "usd",
      payment_type: "one_time",
      status: "succeeded",
      description: "Package compilation payment",
    });
  }
}

async function handleInvoicePaid(invoice: any) {
  const customerId = invoice.customer as string;
  const supabase = getSupabaseAdmin();

  // Find user by Stripe customer ID
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!profile) return;

  // Record payment
  await supabase.from("payments").insert({
    user_id: (profile as any).id,
    stripe_invoice_id: invoice.id,
    stripe_subscription_id: invoice.subscription as string,
    amount: invoice.amount_paid,
    currency: invoice.currency,
    payment_type: "subscription",
    status: "succeeded",
  });

  // Ensure subscription is active
  await supabase
    .from("profiles")
    .update({ subscription_status: "active" })
    .eq("id", (profile as any).id);
}

async function handlePaymentFailed(invoice: any) {
  const customerId = invoice.customer as string;
  const supabase = getSupabaseAdmin();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!profile) return;

  await supabase
    .from("profiles")
    .update({ subscription_status: "past_due" })
    .eq("id", (profile as any).id);
}

async function handleSubscriptionUpdated(subscription: any) {
  const customerId = subscription.customer as string;
  const supabase = getSupabaseAdmin();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!profile) return;

  const tier = getPlanTier(subscription.items.data[0].price.id);
  const status = mapSubscriptionStatus(subscription.status);

  await supabase
    .from("profiles")
    .update({
      subscription_tier: tier,
      subscription_status: status,
    })
    .eq("id", (profile as any).id);
}

async function handleSubscriptionDeleted(subscription: any) {
  const customerId = subscription.customer as string;
  const supabase = getSupabaseAdmin();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!profile) return;

  await supabase
    .from("profiles")
    .update({
      subscription_tier: "free",
      subscription_status: "canceled",
    })
    .eq("id", (profile as any).id);
}

function getPlanTier(priceId: string): "free" | "basic" | "pro" {
  // Map price IDs to tiers - these should match your Stripe price IDs
  const priceMap: Record<string, "free" | "basic" | "pro"> = {
    [process.env.STRIPE_PRICE_BASIC_MONTHLY || ""]: "basic",
    [process.env.STRIPE_PRICE_PRO_MONTHLY || ""]: "pro",
  };

  return priceMap[priceId] || "free";
}

function mapSubscriptionStatus(
  status: string
): "active" | "canceled" | "past_due" | "trialing" {
  const statusMap: Record<string, "active" | "canceled" | "past_due" | "trialing"> = {
    active: "active",
    canceled: "canceled",
    past_due: "past_due",
    trialing: "trialing",
    incomplete: "past_due",
    incomplete_expired: "canceled",
    unpaid: "past_due",
    paused: "canceled",
  };

  return statusMap[status] || "active";
}
