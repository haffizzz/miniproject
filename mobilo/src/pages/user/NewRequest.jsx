import { useState } from "react";
import { Check, Upload } from "lucide-react";
import { createRequest } from "../../api/api";
import { toast } from "react-toastify";

const NewRepairRequest = () => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    phone: "",
    phonemodel: "",
    issue: "",
    description: "",
    image: null,
  });

  const phonebrands = [
    "Apple",
    "Samsung",
    "OnePlus",
    "Google",
    "Xiaomi",
    "Oppo",
    "Vivo",
    "Realme",
    "Other",
  ];

  const issues = [
    "Screen Damage",
    "Battery Replacement",
    "Water Damage",
    "Software issues",
    "Charging Port",
    "Speaker/Mic issues",
    "Camera Repair",
    "Button Repair",
    "Other",
  ];


  let id = localStorage.getItem("userId");
  console.log(id);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!id) {
      alert("User ID not foudn. Please login again.");
      return;
    }

    const fd = new FormData();
    fd.append("phone", formData.phone);
    fd.append("phonemodel", formData.phonemodel);
    fd.append("issue", formData.issue);
    fd.append("description", formData.description);
    fd.append("image", formData.image);
    console.log(formData.image);

    try {
      const response = await createRequest( fd, id );
      toast.success("Request submitted successfully!");
      setStep(4);
      console.log("Request submitted:", response.data);
    } catch (e) {
      console.error("Submission failed:", e);
      toast.error("Failed to submit request. Please try again.");
    }
  };

  return (
    <div className="space-y-6 pl-24 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold">New Repair Request</h1>
        <p className="text-gray-500">
          Submit a new repair request for your device
        </p>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step >= s
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {step > s ? <Check size={18} /> : s}
            </div>
            <span className="ml-2 text-sm font-medium">
              {s === 1 ? "Device Info" : s === 2 ? "issue Details" : "Review"}
            </span>
            {s < 3 && (
              <div
                className={`w-16 h-1 mx-4 ${
                  step > s ? "bg-blue-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold">Device Information</h2>

          <div>
            <label className="block text-sm font-medium mb-1">
              Phone Brand
            </label>
            <select
              className="w-full border rounded-lg p-2"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            >
              <option value="">Select brand</option>
              {phonebrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Phone Model
            </label>
            <input
              className="w-full border rounded-lg p-2"
              placeholder="e.g. iPhone 14 Pro"
              value={formData.phonemodel}
              onChange={(e) =>
                setFormData({ ...formData, phonemodel: e.target.value })
              }
            />
          </div>

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            disabled={!formData.phonemodel || !formData.phone}
            onClick={() => setStep(2)}
          >
            Continue
          </button>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold">issue Details</h2>

          <div>
            <label className="block text-sm font-medium mb-1">
              issue Type
            </label>
            <select
              className="w-full border rounded-lg p-2"
              value={formData.issue}
              onChange={(e) =>
                setFormData({ ...formData, issue: e.target.value })
              }
            >
              <option value="">Select issue</option>
              {issues.map((issue) => (
                <option key={issue} value={issue}>
                  {issue}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              className="w-full border rounded-lg p-2"
              rows="4"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Upload image
            </label>
            <div className="border-2 border-dashed rounded-lg p-6 text-center">
              <input
                type="file"
                name="image"
                id="upload"
                onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
              />
              <label htmlFor="upload" className="cursor-pointer">
                <Upload className="mx-auto mb-2" />
                <p className="text-sm text-gray-500">
                  Click to upload image
                </p>
              </label>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              className="border px-4 py-2 rounded-lg"
              onClick={() => setStep(1)}
            >
              Back
            </button>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
              disabled={!formData.issue}
              onClick={() => setStep(3)}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="bg-white rounded-xl shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold">Review</h2>

          <div className="bg-gray-100 rounded-lg p-4 space-y-2">
            <p>
              <strong>Device:</strong> {formData.phonemodel}{" "}
              {formData.phone}
            </p>
            <p>
              <strong>issue:</strong> {formData.issue}
            </p>
            <p>
              <strong>image:</strong> {" "}
              {formData.image ? formData.image.name : "No image uploaded"}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              className="border px-4 py-2 rounded-lg"
              onClick={() => setStep(2)}
            >
              Back
            </button>
            <button
              className="bg-green-600 text-white px-4 py-2 rounded-lg"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS */}
      {step === 4 && (
        <div className="bg-white rounded-xl shadow p-10 text-center">
          <Check className="mx-auto mb-4 text-green-600" size={40} />
          <h2 className="text-xl font-bold mb-2">Request Submitted!</h2>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            onClick={() => {
              setStep(1);
              setFormData({
                phonemodel: "",
                phone: "",
                issue: "",
                description: "",
                image: null,
              });
            }}
          >
            Submit Another
          </button>
        </div>
      )}
    </div>
  );
};

export default NewRepairRequest;
