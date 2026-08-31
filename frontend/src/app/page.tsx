"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Database,
  HeartPulse,
  Loader2,
  Plus,
  Search,
} from "lucide-react";
import { FormEvent, useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

const defaultForm = {
  id: "P010",
  name: "Ayesha Khan",
  city: "Lahore",
  age: 28,
  gender: "Female",
  height: 1.7,
  weight: 62,
  blood_pressure: { systolic: 118, diastolic: 76 },
};

type PatientForm = typeof defaultForm;

export default function Home() {
  const [patients, setPatients] = useState<Record<string, any>>({});
  const [selectedPatientId, setSelectedPatientId] = useState("P001");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("System ready");
  const [form, setForm] = useState<PatientForm>(defaultForm);

  const setField = <K extends keyof PatientForm>(key: K, value: PatientForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const fetchPatients = async () => {
    try {
      setLoading(true);
      setMessage("Fetching patient records...");
      const res = await fetch(`${API_BASE}/view`);
      if (!res.ok) throw new Error("Failed to load patients");
      const data = await res.json();
      setPatients(data);
      setMessage(`Loaded ${Object.keys(data).length} patient records`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Fetch failed");
    } finally {
      setLoading(false);
    }
  };

  const fetchSinglePatient = async () => {
    if (!selectedPatientId) return;

    try {
      setLoading(true);
      setMessage(`Loading patient ${selectedPatientId}...`);
      const res = await fetch(`${API_BASE}/view/${selectedPatientId}`);
      if (!res.ok) throw new Error("Patient not found");
      const data = await res.json();
      setPatients({ [selectedPatientId]: data });
      setMessage(`Loaded patient ${selectedPatientId}`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Lookup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    try {
      setLoading(true);
      setMessage("Submitting patient data...");

      const payload = {
        ...form,
        age: Number(form.age),
        height: Number(form.height),
        weight: Number(form.weight),
      };

      const res = await fetch(`${API_BASE}/patient`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({ message: "Created successfully" }));
      if (!res.ok) throw new Error(data.detail || data.message || "Request failed");

      setMessage(data.message || `Patient ${form.id} created successfully`);
      setSelectedPatientId(form.id);
      await fetchPatients();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  const patientEntries = Object.entries(patients);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_30%),linear-gradient(135deg,#020617,#0f172a_38%,#111827)] px-4 py-8 text-slate-100 md:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200">
                <HeartPulse className="h-3.5 w-3.5" />
                Patient Intelligence Suite
              </p>
              <h1 className="text-4xl font-black tracking-tight md:text-5xl">
                Smart patient dashboard
              </h1>
            </div>

            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              <span className="font-semibold">Status:</span> {message}
            </div>
          </div>
        </motion.section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-cyan-500/15 p-2 text-cyan-300">
                  <Database className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Live records</p>
                  <h2 className="text-2xl font-bold">Patient data</h2>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={fetchPatients}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-2.5 font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition-all hover:bg-cyan-400"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                Get Patients
              </motion.button>
            </div>

            <div className="mb-4 flex gap-3">
              <input
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                placeholder="Enter patient ID"
                className="flex-1 rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm outline-none ring-0 placeholder:text-slate-500 focus:border-cyan-400"
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={fetchSinglePatient}
                className="rounded-2xl border border-cyan-400/40 bg-cyan-500/10 px-5 py-3 font-medium text-cyan-200"
              >
                View
              </motion.button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {patientEntries.length > 0 ? (
                patientEntries.map(([id, patient]) => (
                  <motion.div
                    key={id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 p-4 shadow-lg shadow-slate-900/40"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                        {id}
                      </span>
                      <Activity className="h-4 w-4 text-cyan-300" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{patient.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{patient.city}</p>
                    <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-300">
                      <div className="rounded-xl bg-slate-950/60 p-2">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500">Age</span>
                        {patient.age}
                      </div>
                      <div className="rounded-xl bg-slate-950/60 p-2">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500">Gender</span>
                        {patient.gender}
                      </div>
                      <div className="rounded-xl bg-slate-950/60 p-2">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500">Weight</span>
                        {patient.weight} kg
                      </div>
                      <div className="rounded-xl bg-slate-950/60 p-2">
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-500">Height</span>
                        {patient.height} m
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full rounded-2xl border border-dashed border-white/10 bg-slate-950/60 p-8 text-center text-slate-400">
                  No patient records loaded yet. Click “Get Patients” to fetch from the API.
                </div>
              )}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmit}
            className="rounded-[28px] border border-white/10 bg-slate-900/80 p-6 backdrop-blur-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-500/15 p-2 text-violet-300">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">New patient</p>
                  <h2 className="text-2xl font-bold">Add record</h2>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                  ID
                  <input
                    value={form.id}
                    onChange={(e) => setField("id", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                  />
                </label>
                <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                  Gender
                  <select
                    value={form.gender}
                    onChange={(e) => setField("gender", e.target.value as "Male" | "Female")}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </label>
              </div>

              <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                Name
                <input
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                />
              </label>

              <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                City
                <input
                  value={form.city}
                  onChange={(e) => setField("city", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                  Age
                  <input
                    type="number"
                    value={form.age}
                    onChange={(e) => setField("age", Number(e.target.value))}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                  />
                </label>
                <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                  Height (m)
                  <input
                    type="number"
                    step="0.1"
                    value={form.height}
                    onChange={(e) => setField("height", Number(e.target.value))}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                  />
                </label>
              </div>

              <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                Weight (kg)
                <input
                  type="number"
                  step="0.1"
                  value={form.weight}
                  onChange={(e) => setField("weight", Number(e.target.value))}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                  Systolic
                  <input
                    type="number"
                    value={form.blood_pressure.systolic}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        blood_pressure: {
                          ...prev.blood_pressure,
                          systolic: Number(e.target.value),
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                  />
                </label>
                <label className="space-y-2 text-xs uppercase tracking-[0.15em] text-slate-400">
                  Diastolic
                  <input
                    type="number"
                    value={form.blood_pressure.diastolic}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        blood_pressure: {
                          ...prev.blood_pressure,
                          diastolic: Number(e.target.value),
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2.5 text-base text-white outline-none focus:border-violet-400"
                  />
                </label>
              </div>

              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 px-5 py-3.5 font-bold text-white shadow-lg shadow-violet-500/30 transition-all hover:shadow-violet-500/40 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                Post Patient
              </motion.button>
            </div>
          </motion.form>
        </section>
      </div>
    </main>
  );
}
