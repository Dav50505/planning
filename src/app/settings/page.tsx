"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { User, Building, Mail, Phone, Shield, Bell, CreditCard } from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/stores/auth-store";
import { createClient } from "@/lib/supabase/client";

const profileSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters"),
  firm_name: z.string().optional(),
  license_number: z.string().optional(),
  phone: z.string().optional(),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function SettingsPage() {
  const { profile, refreshProfile } = useAuthStore();
  const [isLoading, setIsLoading] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: profile?.full_name || "",
      firm_name: profile?.firm_name || "",
      license_number: profile?.license_number || "",
      phone: profile?.phone || "",
    },
  });

  React.useEffect(() => {
    if (profile) {
      reset({
        full_name: profile.full_name || "",
        firm_name: profile.firm_name || "",
        license_number: profile.license_number || "",
        phone: profile.phone || "",
      });
    }
  }, [profile, reset]);

  const onSubmit = async (data: ProfileForm) => {
    setIsLoading(true);
    setSuccessMessage(null);

    const supabase = createClient();

    const { error } = await (supabase
      .from("profiles") as any)
      .update({
        full_name: data.full_name,
        firm_name: data.firm_name || null,
        license_number: data.license_number || null,
        phone: data.phone || null,
      })
      .eq("id", profile?.id);

    if (error) {
      console.error("Error updating profile:", error);
    } else {
      setSuccessMessage("Profile updated successfully!");
      await refreshProfile();
    }

    setIsLoading(false);
  };

  const subscriptionTierLabels = {
    free: "Free",
    basic: "Basic",
    pro: "Pro",
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
          <p className="mt-1 text-slate-500">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="space-y-6">
          {/* Profile Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar
                  name={profile?.full_name || profile?.email || "User"}
                  src={profile?.avatar_url}
                  size="lg"
                />
                <div>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>
                    Update your personal details and contact information
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {successMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700"
                  >
                    {successMessage}
                  </motion.div>
                )}

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="relative">
                    <User className="absolute left-3 top-9 h-5 w-5 text-slate-400" />
                    <Input
                      label="Full Name"
                      placeholder="John Smith"
                      className="pl-10"
                      error={errors.full_name?.message}
                      {...register("full_name")}
                    />
                  </div>

                  <div className="relative">
                    <Building className="absolute left-3 top-9 h-5 w-5 text-slate-400" />
                    <Input
                      label="Firm Name"
                      placeholder="Smith Design Co"
                      className="pl-10"
                      {...register("firm_name")}
                    />
                  </div>

                  <div className="relative">
                    <Shield className="absolute left-3 top-9 h-5 w-5 text-slate-400" />
                    <Input
                      label="License Number"
                      placeholder="A-12345"
                      className="pl-10"
                      {...register("license_number")}
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-3 top-9 h-5 w-5 text-slate-400" />
                    <Input
                      label="Phone"
                      placeholder="(555) 123-4567"
                      className="pl-10"
                      {...register("phone")}
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit" isLoading={isLoading} disabled={!isDirty}>
                    Save Changes
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Email Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-slate-400" />
                Email Address
              </CardTitle>
              <CardDescription>
                Your email is used for login and notifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">{profile?.email}</p>
                  <p className="text-sm text-slate-500">Primary email address</p>
                </div>
                <Button variant="outline" disabled>
                  Change Email
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-slate-400" />
                Subscription
              </CardTitle>
              <CardDescription>
                Manage your subscription and billing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      profile?.subscription_tier === "pro"
                        ? "bg-gradient-to-br from-indigo-500 to-violet-600"
                        : profile?.subscription_tier === "basic"
                        ? "bg-gradient-to-br from-emerald-500 to-teal-600"
                        : "bg-slate-100"
                    }`}
                  >
                    <CreditCard
                      className={`h-6 w-6 ${
                        profile?.subscription_tier === "free"
                          ? "text-slate-400"
                          : "text-white"
                      }`}
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-slate-900">
                        {subscriptionTierLabels[
                          profile?.subscription_tier || "free"
                        ]}{" "}
                        Plan
                      </p>
                      <Badge
                        variant={
                          profile?.subscription_status === "active"
                            ? "success"
                            : "warning"
                        }
                      >
                        {profile?.subscription_status || "active"}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-500">
                      {profile?.subscription_tier === "free"
                        ? "Upgrade to access more features"
                        : "Your subscription is active"}
                    </p>
                  </div>
                </div>
                <Button variant="outline">
                  {profile?.subscription_tier === "free"
                    ? "Upgrade Plan"
                    : "Manage Subscription"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notification Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-slate-400" />
                Notifications
              </CardTitle>
              <CardDescription>
                Choose what notifications you receive
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    label: "Project Updates",
                    description: "Get notified when project status changes",
                    enabled: true,
                  },
                  {
                    label: "Plan Review Comments",
                    description: "Receive alerts when comments are received",
                    enabled: true,
                  },
                  {
                    label: "Submission Confirmations",
                    description: "Get confirmation when applications are submitted",
                    enabled: true,
                  },
                  {
                    label: "Marketing Emails",
                    description: "Receive news, tips, and product updates",
                    enabled: false,
                  },
                ].map((notification) => (
                  <div
                    key={notification.label}
                    className="flex items-center justify-between py-2"
                  >
                    <div>
                      <p className="font-medium text-slate-900">
                        {notification.label}
                      </p>
                      <p className="text-sm text-slate-500">
                        {notification.description}
                      </p>
                    </div>
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input
                        type="checkbox"
                        defaultChecked={notification.enabled}
                        className="peer sr-only"
                      />
                      <div className="peer h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-indigo-600 peer-checked:after:translate-x-full peer-focus:ring-2 peer-focus:ring-indigo-300"></div>
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="border-red-200">
            <CardHeader>
              <CardTitle className="text-red-600">Danger Zone</CardTitle>
              <CardDescription>
                Irreversible and destructive actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">Delete Account</p>
                  <p className="text-sm text-slate-500">
                    Permanently delete your account and all associated data
                  </p>
                </div>
                <Button variant="destructive">Delete Account</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}

