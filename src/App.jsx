import { useState } from "react";
import SetupScreen from "./components/SetupScreen";
import InterviewScreen from "./components/InterviewScreen";
import ResultDashboard from "./components/ResultDashboard";

function App() {
  const [stage, setStage] = useState("setup");
  const [config, setConfig] = useState(null);
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">

      {stage === "setup" && (
        <SetupScreen
          onStart={(data) => {
            setConfig(data);
            setStage("interview");
          }}
        />
      )}

      {stage === "interview" && (
        <InterviewScreen
          config={config}
          onFinish={(data) => {
            setResult(data);
            setStage("result");
          }}
        />
      )}

      {stage === "result" && (
        <ResultDashboard
          result={result}
          onRestart={() => setStage("setup")}
        />
      )}
    </div>
  );
}

export default App;
