import { useState } from "react";

export default function SetupScreen({ onStart }) {
  const [role, setRole] = useState("Frontend");
  const [difficulty, setDifficulty] = useState("Easy");

  return (
    <div className="bg-slate-800 p-10 rounded-2xl shadow-2xl w-[400px]">

      <h1 className="text-2xl font-bold mb-6 text-center">
        AI Mock Interview
      </h1>

      {/* Role Selection */}
      <div className="mb-5">
        <label className="block mb-2 text-slate-400">Select Role</label>
        <select
          className="w-full p-3 rounded-lg bg-slate-700"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option>Frontend</option>
          <option>Backend</option>
          <option>HR</option>
        </select>
      </div>

      {/* Difficulty */}
      <div className="mb-6">
        <label className="block mb-2 text-slate-400">Difficulty</label>
        <select
          className="w-full p-3 rounded-lg bg-slate-700"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
      </div>

      <button
        onClick={() => onStart({ role, difficulty })}
        className="w-full bg-blue-500 hover:bg-blue-600 transition p-3 rounded-lg font-semibold"
      >
        Start Interview
      </button>
    </div>
  );
}
