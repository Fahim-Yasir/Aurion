// CHWEncounterForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const topicsDiscussed = [
  "General check in",
  "Chronic conditions (diabetes, hypertension, asthma, etc.)",
  "Medication use and adherence",
  "Nutrition",
  "Physical activity",
  "Substance use",
  "Mental health",
  "Preventive care (screenings, vaccines)",
  "Housing instability",
  "Food insecurity",
  "Transportation needs",
  "Employment or financial needs",
  "Safety concerns",
  "Insurance or benefits navigation",
  "Scheduling appointments",
  "Understanding care plans",
  "Follow up on missed appointments",
  "Support after hospital/ER discharge",
  "Advocacy",
  "Emotional support",
  "Crisis support",
];

const referrals = [
  "Primary care",
  "Specialty care",
  "Behavioral health",
  "Emergency services",
  "Housing services",
  "Food pantry or SNAP",
  "Transportation program",
  "Social services / case management",
  "Community education classes",
  "Legal or immigration support",
];

const stagesOfChange = [
  "Patient is not thinking about making changes.",
  "Patient is thinking about making changes.",
  "Patient plans to make changes soon.",
  "Patient is already making changes.",
  "Patient has been maintaining changes.",
  "Patient tried but slipped back to old habits.",
];

const riskFlags = [
  "Mental health crisis",
  "Suicidal ideation",
  "Domestic violence",
  "Substance misuse",
  "Child or elder safety concern",
  "Medical emergency symptoms",
  "Severe food insecurity",
  "Homelessness",
  "Unmet medication needs",
];

const CHWEncounterForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patientName: "",
    dateOfVisit: "",
    startTime: "",
    endTime: "",
    topics: [],
    topicsOther: "",
    referrals: [],
    referralsOther: "",
    stageOfChange: [], // now an ARRAY for multi-select
    patientGoals: "",
    confidence: "",
    risks: [],
    risksOther: "",
    chwNotes: "",
    followUpPlan: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (groupName, option) => {
    setFormData((prev) => {
      const current = prev[groupName] || [];
      const exists = current.includes(option);
      return {
        ...prev,
        [groupName]: exists
          ? current.filter((item) => item !== option)
          : [...current, option],
      };
    });
  };

  const handleStageChange = (stage) => {
    setFormData((prev) => {
      const current = prev.stageOfChange || [];
      const exists = current.includes(stage);
      return {
        ...prev,
        stageOfChange: exists
          ? current.filter((s) => s !== stage)
          : [...current, stage],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: replace with your backend / API integration
    console.log("CHW Encounter Form Submitted:", formData);
    alert("Encounter form submitted (check console for payload).");
  };

  const handleClear = () => {
    setFormData({
      patientName: "",
      dateOfVisit: "",
      startTime: "",
      endTime: "",
      topics: [],
      topicsOther: "",
      referrals: [],
      referralsOther: "",
      stageOfChange: [],
      patientGoals: "",
      confidence: "",
      risks: [],
      risksOther: "",
      chwNotes: "",
      followUpPlan: "",
    });
  };

  const baseInputClasses =
    "w-full bg-black/40 border border-gray-800 focus:border-[#35d7f3] focus:ring-1 focus:ring-[#35d7f3] rounded-md px-3 py-2 text-sm text-gray-100 outline-none placeholder:text-gray-600";

  return (
    <div className="min-h-screen w-full bg-black text-gray-200 font-sans selection:bg-[#e087ff] selection:text-white relative overflow-y-auto">
      {/* Background glow */}
      <div className="fixed inset-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900/40 via-black to-black pointer-events-none z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 pb-24 flex flex-col gap-8">
        {/* HEADER */}
        <div className="flex justify-between items-end border-b border-gray-800 pb-6 animate-fade-in-up">
          <div>
            <h1 className="text-5xl font-light tracking-[0.3em] text-gray-500">
              A U R I O N
            </h1>
            <p className="text-[#35d7f3] font-mono text-xs tracking-widest mt-2">
              COMMUNITY HEALTH WORKER ENCOUNTER FORM
            </p>
          </div>
          <button
            onClick={() => navigate("/")}
            className="text-gray-500 hover:text-[#e087ff] transition text-sm font-mono uppercase tracking-wider"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* FORM CARD */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl space-y-8 animate-fade-in-up"
        >
          {/* Left highlight bar */}
          <div className="absolute -left-1 top-8 w-1 h-40 bg-gradient-to-b from-[#e087ff] via-[#35d7f3] to-transparent opacity-80" />

          {/* SECTION: Basic Encounter Info */}
          <section className="space-y-4">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
              <span className="text-[#e087ff]">///</span> Encounter Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Patient Name */}
              <div>
                <label
                  htmlFor="patientName"
                  className="text-[11px] font-mono uppercase tracking-widest text-gray-500 flex items-center gap-1"
                >
                  Patient Name
                  <span className="text-[#e087ff]">*</span>
                </label>
                <input
                  id="patientName"
                  name="patientName"
                  type="text"
                  className={baseInputClasses + " mt-1"}
                  placeholder="Enter patient name"
                  value={formData.patientName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Date of Visit */}
              <div>
                <label
                  htmlFor="dateOfVisit"
                  className="text-[11px] font-mono uppercase tracking-widest text-gray-500 flex items-center gap-1"
                >
                  Date of Visit
                  <span className="text-[#e087ff]">*</span>
                </label>
                <input
                  id="dateOfVisit"
                  name="dateOfVisit"
                  type="date"
                  className={baseInputClasses + " mt-1"}
                  value={formData.dateOfVisit}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Times */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="startTime"
                  className="text-[11px] font-mono uppercase tracking-widest text-gray-500"
                >
                  Start Time
                </label>
                <input
                  id="startTime"
                  name="startTime"
                  type="time"
                  className={baseInputClasses + " mt-1"}
                  value={formData.startTime}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  htmlFor="endTime"
                  className="text-[11px] font-mono uppercase tracking-widest text-gray-500"
                >
                  End Time
                </label>
                <input
                  id="endTime"
                  name="endTime"
                  type="time"
                  className={baseInputClasses + " mt-1"}
                  value={formData.endTime}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* SECTION: Topics & Referrals */}
          <section className="space-y-4 pt-4 border-t border-white/5">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
              <span className="text-[#e087ff]">///</span> Topics & Referrals
            </h2>

            {/* Topics Discussed */}
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-widest text-gray-500">
                Topics Discussed
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {topicsDiscussed.map((topic) => (
                  <label
                    key={topic}
                    className="flex items-start gap-2 text-xs md:text-sm text-gray-300 bg-black/40 border border-gray-800 rounded-md px-3 py-2 hover:border-[#e087ff]/60 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 accent-[#e087ff]"
                      checked={formData.topics.includes(topic)}
                      onChange={() =>
                        handleCheckboxChange("topics", topic)
                      }
                    />
                    <span>{topic}</span>
                  </label>
                ))}
              </div>
              <div className="mt-2">
                <label className="text-[11px] font-mono uppercase tracking-widest text-gray-500">
                  Other (specify)
                </label>
                <input
                  type="text"
                  name="topicsOther"
                  className={baseInputClasses + " mt-1"}
                  placeholder="Add other topics..."
                  value={formData.topicsOther}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Referrals Provided */}
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-widest text-gray-500">
                Referrals Provided
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {referrals.map((ref) => (
                  <label
                    key={ref}
                    className="flex items-start gap-2 text-xs md:text-sm text-gray-300 bg-black/40 border border-gray-800 rounded-md px-3 py-2 hover:border-[#35d7f3]/60 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 accent-[#35d7f3]"
                      checked={formData.referrals.includes(ref)}
                      onChange={() =>
                        handleCheckboxChange("referrals", ref)
                      }
                    />
                    <span>{ref}</span>
                  </label>
                ))}
              </div>
              <div className="mt-2">
                <label className="text-[11px] font-mono uppercase tracking-widest text-gray-500">
                  Other (specify)
                </label>
                <input
                  type="text"
                  name="referralsOther"
                  className={baseInputClasses + " mt-1"}
                  placeholder="Add other referrals..."
                  value={formData.referralsOther}
                  onChange={handleChange}
                />
              </div>
            </div>
          </section>

          {/* SECTION: Stage of Change & Goals */}
          <section className="space-y-4 pt-4 border-t border-white/5">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
              <span className="text-[#e087ff]">///</span> Change Readiness & Goals
            </h2>

            {/* Stage of Change */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                Stage of Change Assessment (check all that apply)
              </p>
              <div className="mt-1 grid grid-cols-1 gap-2">
                {stagesOfChange.map((stage) => (
                  <label
                    key={stage}
                    className="flex items-start gap-2 text-xs md:text-sm text-gray-300 bg-black/40 border border-gray-800 rounded-md px-3 py-2 hover:border-[#e087ff]/60 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 accent-[#e087ff]"
                      checked={formData.stageOfChange.includes(stage)}
                      onChange={() => handleStageChange(stage)}
                    />
                    <span>{stage}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Patient Goals */}
            <div>
              <label
                htmlFor="patientGoals"
                className="text-[11px] font-mono uppercase tracking-widest text-gray-500"
              >
                Identified Goals of Patient
              </label>
              <textarea
                id="patientGoals"
                name="patientGoals"
                rows={3}
                className={baseInputClasses + " mt-1 resize-none"}
                placeholder="Describe the patient's goals..."
                value={formData.patientGoals}
                onChange={handleChange}
              />
            </div>

            {/* Confidence */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-1">
                How confident is the patient in achieving their goals?
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                  <span>Very unsure</span>
                  <span>Very confident</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  {["1", "2", "3", "4", "5"].map((val) => (
                    <label
                      key={val}
                      className="flex flex-col items-center gap-1 text-xs text-gray-300 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="confidence"
                        value={val}
                        className="accent-[#35d7f3]"
                        checked={formData.confidence === val}
                        onChange={handleChange}
                      />
                      <span className="font-mono text-[10px]">
                        {val}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: Risks & Notes */}
          <section className="space-y-4 pt-4 border-t border-white/5">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
              <span className="text-[#35d7f3]">///</span> Risks & Follow-Up
            </h2>

            {/* Risks */}
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-gray-500">
                Risks / Red Flags Identified
              </p>
              <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2">
                {riskFlags.map((risk) => (
                  <label
                    key={risk}
                    className="flex items-start gap-2 text-xs md:text-sm text-gray-300 bg-black/40 border border-gray-800 rounded-md px-3 py-2 hover:border-red-400/60 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 accent-red-400"
                      checked={formData.risks.includes(risk)}
                      onChange={() =>
                        handleCheckboxChange("risks", risk)
                      }
                    />
                    <span>{risk}</span>
                  </label>
                ))}
              </div>
              <div className="mt-2">
                <label className="text-[11px] font-mono uppercase tracking-widest text-gray-500">
                  Other (specify)
                </label>
                <input
                  type="text"
                  name="risksOther"
                  className={baseInputClasses + " mt-1"}
                  placeholder="Add other risks..."
                  value={formData.risksOther}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* CHW Notes */}
            <div>
              <label
                htmlFor="chwNotes"
                className="text-[11px] font-mono uppercase tracking-widest text-gray-500"
              >
                Community Health Worker Notes
              </label>
              <textarea
                id="chwNotes"
                name="chwNotes"
                rows={3}
                className={baseInputClasses + " mt-1 resize-none"}
                placeholder="Document narrative notes about this encounter..."
                value={formData.chwNotes}
                onChange={handleChange}
              />
            </div>

            {/* Follow Up Plan */}
            <div>
              <label
                htmlFor="followUpPlan"
                className="text-[11px] font-mono uppercase tracking-widest text-gray-500"
              >
                Follow Up Plan
              </label>
              <textarea
                id="followUpPlan"
                name="followUpPlan"
                rows={3}
                className={baseInputClasses + " mt-1 resize-none"}
                placeholder="Describe follow-up actions, referrals, and timeframes..."
                value={formData.followUpPlan}
                onChange={handleChange}
              />
            </div>
          </section>

          {/* ACTIONS */}
          <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">
              Never submit passwords through this form.
            </div>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={handleClear}
                className="px-4 py-2 rounded-md border border-gray-700 text-gray-400 text-xs font-mono uppercase tracking-widest hover:border-gray-500 hover:text-gray-200 transition"
              >
                Clear Form
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-md bg-[#35d7f3]/20 border border-[#35d7f3]/60 text-[#35d7f3] text-xs font-mono uppercase tracking-widest hover:bg-[#35d7f3]/30 hover:border-[#35d7f3] transition"
              >
                Submit Encounter
              </button>
            </div>
          </div>
        </form>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.02); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>
    </div>
  );
};

export default CHWEncounterForm;