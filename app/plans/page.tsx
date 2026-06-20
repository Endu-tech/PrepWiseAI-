import { supabase } from "@/lib/supabaseClient";
import PlanCard from "@/components/PlanCard";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function PlansPage() {
  const { data: plans, error } = await supabase
    .from("plans")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Your Study Plans</h1>
        <Link
          href="/"
          className="text-sm text-blue-600 hover:underline font-medium"
        >
          + New Plan
        </Link>
      </div>

      {(!plans || plans.length === 0) && (
        <p className="text-gray-500 text-sm">
          No study plans yet. Create one to get started.
        </p>
      )}

      <div className="space-y-4">
        {plans?.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </div>
    </div>
  );
}
