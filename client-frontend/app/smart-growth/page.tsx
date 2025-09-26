"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useRouter } from "next/navigation";
import { CheckCircle, Clock, PlayCircle } from "lucide-react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

interface Step {
  id: number;
  title: string;
  desc: string;
  action: string;
  status: "Pending" | "In Progress" | "Completed";
}

interface Stage {
  name: string;
  steps: Step[];
}

interface Pathway {
  userId: string;
  stages: Stage[];
  progress: number;
}

const API_BASE = "http://localhost:5000/api/pathway";
const userId = "demo-user"; // replace with real user id

// Stable step → route mapping
function getRouteForStep(stepId: number): string | null {
  switch (stepId) {
    case 1:
    case 2:
    case 3:
      return "/profile";
    case 4:
      return "/marketing-tools?scheduler=true";
    case 5:
      return "/marketing-tools?campaigns=true";
    case 6:
    case 8:
    case 11:
    case 12:
      return "/dashboard";
    case 7:
      return "/talent-marketplace";
    case 9:
      return "/collaboration";
    case 10:
      return "/marketing-tools?spotlight=true";
    default:
      return null;
  }
}

export default function SmartGrowthPathway() {
  const [pathway, setPathway] = useState<Pathway | null>(null);
  const [stageIndex, setStageIndex] = useState(0);
  const [showReview, setShowReview] = useState(false);
  const router = useRouter();
  const { width, height } = useWindowSize();

  // fetch pathway
  useEffect(() => {
    const fetchPathway = async () => {
      try {
        const res = await axios.get(`${API_BASE}/${userId}`);
        setPathway(res.data);
      } catch (err) {
        console.error("Failed to fetch pathway:", err);
      }
    };
    fetchPathway();
  }, []);

  // restore last stage
  useEffect(() => {
    const savedStage = localStorage.getItem("lastStageIndex");
    if (savedStage) setStageIndex(parseInt(savedStage, 10));
  }, []);

  // save stage
  useEffect(() => {
    localStorage.setItem("lastStageIndex", stageIndex.toString());
  }, [stageIndex]);

  // update step status
  const updateStep = async (stepId: number, status: Step["status"]) => {
    try {
      const res = await axios.post(`${API_BASE}/${userId}/step/${stepId}`, { status });
      setPathway(res.data);
    } catch (err) {
      console.error("Failed to update step:", err);
    }
  };

  if (!pathway) return <div className="text-white p-8">Loading Smart Growth Pathway...</div>;

  const stage = pathway.stages[stageIndex];
  const totalSteps = pathway.stages.reduce((acc, s) => acc + s.steps.length, 0);
  const completedSteps = pathway.stages.flatMap((s) => s.steps).filter((s) => s.status === "Completed").length;
  const isCompleted = completedSteps === totalSteps;

  const nextStage = () => {
    if (stageIndex < pathway.stages.length - 1) setStageIndex(stageIndex + 1);
  };
  const prevStage = () => {
    if (stageIndex > 0) setStageIndex(stageIndex - 1);
  };

  // 🎉 Completion Screen (first time only)
  if (isCompleted && !showReview) {
    return (
      <main className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-center text-white p-8">
        <Confetti width={width} height={height} />
        <h1 className="text-4xl font-bold mb-4">🎉 Congratulations!</h1>
        <p className="text-lg text-gray-300 mb-6">
          You’ve successfully completed the <span className="font-semibold">Smart Growth Pathway</span>.
        </p>
        <div className="flex gap-4">
          <button
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold"
            onClick={() => router.push("/dashboard")}
          >
            Go to Dashboard 🚀
          </button>
          <button
            className="px-6 py-3 rounded-lg bg-gray-700 hover:bg-gray-600 text-white font-semibold"
            onClick={() => setShowReview(true)}
          >
            Review Pathway 🔄
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white flex flex-col items-center">
      <div className="max-w-3xl w-full">
        {/* Header */}
        <h2 className="text-3xl font-bold mb-2">Smart Growth Pathway</h2>
        <p className="text-gray-400 mb-6">
          Based on <span className="font-semibold">Startup Genome’s 4-Stage Model</span>, guiding you step by step 🚀
        </p>

        {/* Progress */}
        <div className="w-full bg-gray-700 h-3 rounded-full mb-3">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 transition-all"
            style={{ width: `${pathway.progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-400 mb-8">
          {completedSteps}/{totalSteps} steps completed ({pathway.progress}%)
        </p>

        {/* Stage Switcher */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={prevStage}
            disabled={stageIndex === 0}
            className={`px-4 py-2 rounded-lg ${
              stageIndex === 0 ? "bg-gray-700 text-gray-500 cursor-not-allowed" : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            ◀ Back
          </button>
          <h3 className="text-xl font-semibold">{stage.name} Stage</h3>
          <button
            onClick={nextStage}
            disabled={stageIndex === pathway.stages.length - 1}
            className={`px-4 py-2 rounded-lg ${
              stageIndex === pathway.stages.length - 1 ? "bg-gray-700 text-gray-500 cursor-not-allowed" : "bg-pink-500 hover:bg-pink-400"
            }`}
          >
            Next ▶
          </button>
        </div>

        {/* Steps */}
        <AnimatePresence mode="wait">
          <motion.div
            key={stage.name}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {stage.steps.map((step) => (
              <div key={step.id} className="p-5 bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  {step.status === "Completed" && <CheckCircle className="w-6 h-6 text-green-400" />}
                  {step.status === "In Progress" && <PlayCircle className="w-6 h-6 text-yellow-400" />}
                  {step.status === "Pending" && <Clock className="w-6 h-6 text-gray-400" />}
                  <h4 className="text-lg font-semibold">{step.title}</h4>
                </div>

                <p className="text-gray-300 text-sm mb-3">{step.desc}</p>

                <div className="flex gap-3">
                  {/* Go to Section */}
                  <button
                    className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-sm font-semibold"
                    onClick={() => {
                      const route = getRouteForStep(step.id);
                      if (!route) {
                        alert(`No route defined for step ${step.id}`);
                        return;
                      }
                      updateStep(step.id, "In Progress");
                      router.push(route);
                    }}
                  >
                    {step.action}
                  </button>

                  {/* Mark Complete / Reopen */}
                  {step.status === "Completed" ? (
                    <button
                      className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-sm font-semibold"
                      onClick={() => updateStep(step.id, "Pending")}
                    >
                      Reopen 🔄
                    </button>
                  ) : (
                    <button
                      className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm font-semibold"
                      onClick={() => updateStep(step.id, "Completed")}
                      disabled={step.status !== "In Progress"}
                    >
                      {step.status === "In Progress" ? "Mark Complete" : "Mark Complete (Start first)"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
