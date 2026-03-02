import { useEffect, useState } from "react";
import { FaTimes, FaEye, FaRegCommentDots } from "react-icons/fa";
import { viewRequests, updateRequestCost } from "../../api/api";
import { toast } from "react-toastify";

const AssignedRequests = () => {
  const [requests, setRequests] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [costValue, setCostValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await viewRequests();
        setRequests(response.data);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const statusStyles = {
    pending: "bg-slate-600 text-white",
    accepted: "bg-green-500 text-white",
    in_progress: "bg-blue-600 text-white",
    rejected: "bg-red-500 text-white",
  };

  const handleSubmitCost = async (e) => {
    e.preventDefault();
    if (!costValue) return toast.error("Enter cost first");

    try {
      setUpdating(true);

      await updateRequestCost(selectedRequest, {
        cost: costValue,
        status: "accepted",
      });

      setRequests((prev) =>
        prev.map((r) =>
          r._id === selectedRequest
            ? { ...r, cost: costValue, status: "accepted" }
            : r
        )
      );

      toast.success("Cost updated successfully");
      setSelectedRequest(null);
      setCostValue("");
    } catch (err) {
      toast.error("Something went wrong",err);
    } finally {
      setUpdating(false);
    }
  };

  const handleReject = async (id) => {
    try {
      await updateRequestCost(id, { status: "rejected" });

      setRequests((prev) =>
        prev.map((r) =>
          r._id === id ? { ...r, status: "rejected" } : r
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading requests...</p>
      </div>
    );
  }

  return (
    <div className="relative bg-gray-100 min-h-screen px-4 sm:px-8 lg:px-24">

      {/* BLUR CONTENT */}
      <div className={selectedRequest ? "blur-sm pointer-events-none" : ""}>
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
          Assigned Requests
        </h1>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">

          {/* DESKTOP HEADER */}
          <div className="hidden lg:block bg-gray-50 px-8 py-4 border-b border-gray-200">
            <div className="grid grid-cols-7 text-gray-600 font-medium text-sm">
              <span>Customer</span>
              <span>Device</span>
              <span>Device Model</span>
              <span>Issue</span>
              <span>Est. Cost</span>
              <span>Status</span>
              <span>Actions</span>
            </div>
          </div>

          {requests.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No assigned requests found
            </div>
          )}

          {requests.map((req) => {
            if(req.status !== "accepted" && req.status !== "in_progress") return null
            const imageSrc =
              Array.isArray(req.image) ? req.image[0] : req.image;

            return (
              <div
                key={req._id}
                className="border-b border-gray-200 p-4 lg:px-8 lg:py-6"
              >

                {/* DESKTOP TABLE ROW */}
                <div className="hidden lg:grid grid-cols-7 items-center gap-4">
                  <span>{req.userId?.name || "Unknown"}</span>
                  <span>{req.phone}</span>
                  <span>{req.phonemodel}</span>
                  <span>{req.issue}</span>
                  <span className="font-medium">{req.cost || "—"}</span>

                  <span>
                    <span
                      className={`px-4 py-1 rounded-full text-sm font-medium ${
                        statusStyles[req.status] ||
                        "bg-gray-300 text-gray-800"
                      }`}
                    >
                      {(req.status || "pending").replace("_", " ")}
                    </span>
                  </span>

                  <div className="flex items-center gap-2 flex-wrap">
                    {req.status !== "accepted" &&
                      req.status !== "rejected" && (
                        <>
                          <button
                            onClick={() => setSelectedRequest(req._id)}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-sm"
                          >
                            Accept
                          </button>

                          <button
                            onClick={() => handleReject(req._id)}
                            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-xl"
                          >
                            <FaTimes />
                          </button>
                        </>
                      )}

                    <button
                      disabled={!imageSrc}
                      onClick={() => setPreviewImage(imageSrc)}
                      className="p-2 rounded-xl border bg-gray-100 hover:bg-gray-200"
                    >
                      <FaEye />
                    </button>

                    <button className="bg-gray-100 hover:bg-gray-200 p-2 rounded-xl border">
                      <FaRegCommentDots />
                    </button>
                  </div>
                </div>

                {/* MOBILE CARD */}
                <div className="lg:hidden space-y-3">

                  <div className="flex justify-between items-center">
                    <span className="font-semibold">
                      {req.userId?.name || "Unknown"}
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        statusStyles[req.status] ||
                        "bg-gray-300 text-gray-800"
                      }`}
                    >
                      {(req.status || "pending").replace("_", " ")}
                    </span>
                  </div>

                  <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>Device:</strong> {req.phone}</p>
                    <p><strong>Model:</strong> {req.phonemodel}</p>
                    <p><strong>Issue:</strong> {req.issue}</p>
                    <p><strong>Cost:</strong> {req.cost || "—"}</p>
                  </div>

                  <div className="flex gap-2 flex-wrap pt-2">
                    {req.status !== "accepted" &&
                      req.status !== "rejected" && (
                        <>
                          <button
                            onClick={() => setSelectedRequest(req._id)}
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl text-sm"
                          >
                            Accept
                          </button>

                          <button
                            onClick={() => handleReject(req._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 rounded-xl"
                          >
                            <FaTimes />
                          </button>
                        </>
                      )}

                    <button
                      disabled={!imageSrc}
                      onClick={() => setPreviewImage(imageSrc)}
                      className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-xl border"
                    >
                      <FaEye />
                    </button>

                    <button className="bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-xl border">
                      <FaRegCommentDots />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* COST MODAL */}
      {selectedRequest && (
        <div className="absolute inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setSelectedRequest(null)}
          />
          <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 z-50">
            <h2 className="text-lg font-semibold mb-6">
              Enter Repair Cost
            </h2>

            <form onSubmit={handleSubmitCost} className="space-y-5">
              <input
                type="number"
                value={costValue}
                onChange={(e) => setCostValue(e.target.value)}
                placeholder="Enter amount"
                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  className="px-4 py-2 rounded-xl border"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={updating}
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white"
                >
                  {updating ? "Updating..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* IMAGE MODAL */}
      {previewImage && (
        <div
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 px-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-4 -right-4 bg-white rounded-full px-3 py-1 shadow-lg text-lg"
            >
              ✕
            </button>

            <img
              src={previewImage}
              alt="Request"
              className="max-h-[85vh] max-w-full rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignedRequests;