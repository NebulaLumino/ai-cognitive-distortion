"use client";

import { useState } from "react";

export default function CognitiveDistortion() {
  const [thoughts, setThoughts] = useState("");
  const [mode, setMode] = useState("cbt");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    if (!thoughts.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const prompt = `You are an expert CBT (Cognitive Behavioral Therapy) practitioner, clinical psychologist, and thought coach. Analyze the following negative thoughts using the CBT cognitive distortion framework.

## The Negative Thoughts
${thoughts}

## Analysis Mode
${mode === "cbt" ? "Classic CBT: Identify distortions, challenge thoughts, generate rational alternatives" : "Deep CBT + Metacognition: Explore deeper beliefs, core schemas, and the metacognitive 'observer' stance"}

## Generate ALL of the following sections using the CBT model:

### THE NEGATIVE THOUGHTS (Acknowledged)
[Restate the negative thoughts exactly as described — this validates the experience before analyzing it. Show empathy first.]

### COGNITIVE DISTORTIONS IDENTIFIED
[Identify and label 4-8 specific cognitive distortions from the classic CBT taxonomy:]
- **All-or-Nothing Thinking** (black-and-white, no middle ground)
- **Overgeneralization** (one event becomes a never-ending pattern)
- **Mental Filter** (dwelling on negatives, ignoring positives)
- **Disqualifying the Positive** (dismissing good things as "doesn't count")
- **Jumping to Conclusions** (mind-reading, fortune-telling)
- **Magnification / Catastrophizing** (blowing things out of proportion)
- **Emotional Reasoning** ("I feel it, so it must be true")
- **Should Statements** (rigid rules about how things should be)
- **Labeling** (attaching a global identity to a specific behavior)
- **Personalization** (taking excessive responsibility)
- **Control Fallacies** (feeling either helpless or overly powerful)
- **Fallacy of Fairness** (resentment when life doesn't match beliefs)

[For each distortion identified:]
- **Name and describe the distortion**
- **Quote specific evidence from the thoughts above**
- **Explain exactly how it distorts reality here**

### EVIDENCE EXAMINATION
[The core CBT technique: examine the evidence. Create a structured evidence balance:]
- **Evidence FOR the thought/belief** (list at least 3)
- **Evidence AGAINST the thought/belief** (list at least 5 — be specific)
- **What would you say to a friend in the same situation?**

### COGNITIVE RESTRUCTURING
[For each major distortion, generate a "rational response" — an alternative way of thinking that is realistic, balanced, and sustainable. These should not be toxic-positivity platitudes but genuinely credible alternative perspectives.]

### THE DEEPER BELIEF / CORE SCHEMA (if applicable)
[If these thoughts reveal a deeper underlying belief or "schema" (e.g., "I must be perfect to be worthy," "Other people's opinions determine my value," "The world is dangerous"), name and describe it. Then offer a perspective that challenges this schema from within.]

### BEHAVIORAL EXPERIMENT / ACTION STEP
[Suggest one concrete behavioral experiment — something the person could do this week to test the validity of their distorted thought. Include what to do, what to observe, and how to evaluate the results.]

### DISTANCE FROM THOUGHTS (Metacognitive Stance)
[Offer 2-3 techniques for creating "cognitive distance" — observing thoughts without fusing with them:]
- Labeling the distortion (just naming it reduces its power)
- The "thoughts are not facts" reframe
- Anchoring in present-moment sensory reality
- The "thoughts are like clouds" visualization

### CLOSING
[A brief, warm, practical takeaway — one thing to remember and one thing to practice]

Use markdown. Be compassionate and precise — this is clinical work.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-500/40 flex items-center justify-center text-2xl">🧩</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-violet-600">
              Cognitive Distortion Tracker
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Describe your negative thoughts and AI will identify distorted thinking patterns using the CBT model and offer evidence-based reframes.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-violet-500/20 text-violet-400 border border-violet-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Negative Thoughts</label>
              <textarea value={thoughts} onChange={(e) => setThoughts(e.target.value)} placeholder="e.g. I completely bombed that presentation. Everyone must think I'm incompetent. I'll never get promoted. My boss probably regrets hiring me..." rows={4} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500/60 focus:ring-1 focus:ring-violet-500/30 transition-all resize-none" />
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Analysis Mode</label>
              <div className="flex gap-3">
                {[{ value: "cbt", label: "🧠 Classic CBT", desc: "Distortion + reframe" }, { value: "deep", label: "🔮 Deep CBT", desc: "Schemas + metacognition" }].map((opt) => (
                  <button key={opt.value} onClick={() => setMode(opt.value)} className={`flex-1 py-3 px-4 rounded-xl border text-sm transition-all ${mode === opt.value ? "border-violet-500/60 bg-violet-500/10 text-violet-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    <div className="font-medium">{opt.label}</div>
                    <div className="text-xs mt-1 opacity-70">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleGenerate} disabled={!thoughts.trim() || loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-violet-500/20 to-violet-600/20 border border-violet-500/50 text-violet-400 hover:from-violet-500/30 hover:to-violet-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Analyzing thought patterns..." : "🧩 Analyze & Reframe Thoughts"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">🧩</div>
                <p className="text-gray-400 text-sm">Examining evidence and restructuring thoughts...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6"><div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div></div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New analysis</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your thought analysis will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · CBT</p>
      </div>
    </div>
  );
}
