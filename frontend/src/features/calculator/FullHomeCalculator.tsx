import React, { useState } from "react";
import type {
  CalculatorBuildData,
  RoomCounts,
  CustomerDetails,
  QuoteRequest,
} from "./types";
import { useQuote } from "./useQuote";

export const FullHomeCalculator = () => {
  const [step, setStep] = useState(1);
  const { mutate, isPending } = useQuote();

  const [buildData, setBuildData] = useState<CalculatorBuildData>({
    bhkType: null,
    rooms: { living: 1, kitchen: 1, bedroom: 2, bathroom: 2, dining: 1 },
    packageLevel: null,
    customerDetails: null,
  });

  const steps = ["BHK TYPE", "ROOMS TO DESIGN", "PACKAGE", "GET QUOTE"];

  const updateBuild = (key: keyof CalculatorBuildData, value: any) => {
    setBuildData((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 4));
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const submitToBackend = (customerDetails: CustomerDetails) => {
    // Flatten the object to match the QuoteRequest interface
    const finalPayload: QuoteRequest = {
      bhkType: buildData.bhkType || "",
      rooms: buildData.rooms,
      package: buildData.packageLevel || "",
      name: customerDetails.name,
      phone: customerDetails.phone,
      email: customerDetails.email,
    };

    mutate(finalPayload);
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-100">
        {/* Progress Bar Header */}
        <div className="bg-white px-8 py-6 border-b border-gray-100 flex justify-between items-center relative">
          <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-gray-200 -z-0"></div>
          <div
            className="absolute top-1/2 left-10 h-0.5 bg-[#13503B] transition-all duration-500 -z-0"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          ></div>

          {steps.map((label, index) => (
            <div
              key={label}
              className="flex flex-col items-center z-10 bg-white px-2"
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors duration-300 ${
                  step > index + 1
                    ? "bg-[#13503B] text-white"
                    : step === index + 1
                      ? "bg-[#C5A059] text-white ring-4 ring-[#C5A059]/20"
                      : "bg-gray-200 text-gray-400"
                }`}
              >
                {step > index + 1 ? "✓" : index + 1}
              </div>
              <span
                className={`text-[10px] mt-2 tracking-widest uppercase font-semibold ${
                  step >= index + 1 ? "text-[#13503B]" : "text-gray-400"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        <div className="p-8 md:p-12 min-h-[400px] flex flex-col">
          {step === 1 && (
            <Step1Bhk
              current={buildData.bhkType}
              onSelect={(val) => {
                updateBuild("bhkType", val);
                handleNext();
              }}
            />
          )}
          {step === 2 && (
            <Step2Rooms
              counts={buildData.rooms}
              onChange={(val) => updateBuild("rooms", val)}
            />
          )}
          {step === 3 && (
            <Step3Package
              current={buildData.packageLevel}
              onSelect={(val) => {
                updateBuild("packageLevel", val);
                handleNext();
              }}
            />
          )}
          {step === 4 && (
            <Step4Quote onSubmit={submitToBackend} loading={isPending} />
          )}

          <div className="mt-auto pt-8 flex justify-between">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="text-gray-500 font-semibold tracking-wide hover:text-[#13503B] px-4 py-2"
              >
                BACK
              </button>
            )}
            {step === 2 && (
              <button
                onClick={handleNext}
                className="bg-[#EF4444] hover:bg-[#DC2626] text-white px-10 py-3 rounded-full font-semibold tracking-wide transition-colors shadow-lg shadow-red-500/30"
              >
                NEXT
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SUB COMPONENTS ---

const Step1Bhk = ({
  current,
  onSelect,
}: {
  current: string | null;
  onSelect: (val: string) => void;
}) => {
  const options = ["1 BHK", "2 BHK", "3 BHK", "4+ BHK / Villa"];
  return (
    <div className="text-center animate-fadeIn">
      <h2 className="text-2xl font-serif font-bold text-[#13503B] mb-2">
        Select your floor plan
      </h2>
      <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto mt-8">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={`py-4 rounded-lg border-2 font-semibold transition-all ${
              current === opt
                ? "border-[#C5A059] bg-[#C5A059]/10 text-[#13503B]"
                : "border-gray-200 text-gray-600 hover:border-[#13503B]"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

const Step2Rooms = ({
  counts,
  onChange,
}: {
  counts: RoomCounts;
  onChange: (val: RoomCounts) => void;
}) => {
  const updateCount = (room: keyof RoomCounts, delta: number) => {
    onChange({ ...counts, [room]: Math.max(0, counts[room] + delta) });
  };
  const roomsList: { key: keyof RoomCounts; label: string }[] = [
    { key: "living", label: "Living Room" },
    { key: "kitchen", label: "Kitchen" },
    { key: "bedroom", label: "Bedroom" },
    { key: "bathroom", label: "Bathroom" },
    { key: "dining", label: "Dining" },
  ];
  return (
    <div className="text-center animate-fadeIn flex flex-col items-center">
      <h2 className="text-2xl font-serif font-bold text-[#13503B] mb-8">
        Select the rooms
      </h2>
      <div className="w-full max-w-md space-y-4">
        {roomsList.map(({ key, label }) => (
          <div
            key={key}
            className="flex items-center justify-between border border-gray-200 rounded-lg p-4 bg-white"
          >
            <span className="font-semibold text-gray-700">{label}</span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => updateCount(key, -1)}
                className="w-8 h-8 rounded-full bg-[#EF4444] text-white font-bold"
              >
                -
              </button>
              <span className="w-4 font-bold">{counts[key]}</span>
              <button
                onClick={() => updateCount(key, 1)}
                className="w-8 h-8 rounded-full bg-[#EF4444] text-white font-bold"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Step3Package = ({
  current,
  onSelect,
}: {
  current: string | null;
  onSelect: (val: string) => void;
}) => {
  const packages = [
    { name: "Essential", desc: "Standard materials." },
    { name: "Premium", desc: "High-quality finishes." },
    { name: "Luxe", desc: "Imported materials." },
  ];
  return (
    <div className="text-center animate-fadeIn">
      <h2 className="text-2xl font-serif font-bold text-[#13503B] mb-8">
        Choose your finish quality
      </h2>
      <div className="space-y-4 max-w-lg mx-auto">
        {packages.map((pkg) => (
          <button
            key={pkg.name}
            onClick={() => onSelect(pkg.name)}
            className={`w-full p-6 text-left rounded-lg border-2 transition-all ${
              current === pkg.name
                ? "border-[#C5A059] bg-[#C5A059]/5"
                : "border-gray-200 hover:border-[#13503B]"
            }`}
          >
            <span className="font-bold text-lg text-[#13503B]">{pkg.name}</span>
            <p className="text-sm text-gray-500">{pkg.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

const Step4Quote = ({
  onSubmit,
  loading,
}: {
  onSubmit: (data: CustomerDetails) => void;
  loading: boolean;
}) => {
  const [form, setForm] = useState<CustomerDetails>({
    name: "",
    phone: "",
    email: "",
  });

  return (
    <div className="text-center animate-fadeIn max-w-sm mx-auto w-full">
      <h2 className="text-2xl font-serif font-bold text-[#13503B] mb-8">
        Almost there!
      </h2>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          className="w-full p-3 border border-gray-300 rounded outline-none focus:border-[#C5A059]"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full p-3 border border-gray-300 rounded outline-none focus:border-[#C5A059]"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email ID"
          className="w-full p-3 border border-gray-300 rounded outline-none focus:border-[#C5A059]"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button
          onClick={() => onSubmit(form)}
          disabled={!form.name || !form.phone || loading}
          className="w-full mt-4 bg-[#13503B] text-white py-4 rounded font-bold uppercase disabled:opacity-50"
        >
          {loading ? "SENDING..." : "Get My Quote"}
        </button>
      </div>
    </div>
  );
};
