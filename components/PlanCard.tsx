type Plan = {
  id: string;
  subject: string;
  topics: string;
  exam_date: string;
  schedule: string;
  created_at: string;
};

export default function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-5 space-y-2 border border-gray-100">
      <div className="flex justify-between items-start">
        <h2 className="text-lg font-semibold text-gray-800">
          {plan.subject}
        </h2>
        <span className="text-xs text-gray-400">
          Exam: {new Date(plan.exam_date).toLocaleDateString()}
        </span>
      </div>
      <p className="text-sm text-gray-500">Topics: {plan.topics}</p>
      <div className="text-sm text-gray-700 whitespace-pre-wrap border-t pt-3 mt-2">
        {plan.schedule}
      </div>
    </div>
  );
}
