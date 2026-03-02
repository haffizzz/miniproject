import { useState } from "react";
import { updateRequestCost } from "../../api/api";
import { toast } from "react-toastify";

const AcceptReq = ({ requestId, onClose, onSuccess }) => {
  const [cost, setCost] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cost) return toast.error("Please enter cost");

    try {
      setLoading(true);

      await updateRequestCost(requestId, {
        cost,
        status: "accepted",
      });

      toast.success("Cost updated successfully");
      onSuccess(cost);
      onClose();
    } catch (err) {
      toast.error("Failed to update cost",err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      
      {/* 🔹 Blur Background */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* 🔹 Modal */}
      <div className="relative bg-white w-[420px] rounded-2xl shadow-2xl p-8 z-50">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Enter Repair Cost
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Estimated Cost
            </label>
            <input
              type="number"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="Enter amount"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow"
            >
              {loading ? "Updating..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AcceptReq;