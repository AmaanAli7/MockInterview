import { useState, useEffect, useRef } from "react";
import { questions } from "../data/questions";

export default function InterviewScreen({ config, onFinish }) {
  const { role } = config;
  const questionList = questions[role];

  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);
  const [scores, setScores] = useState([]);
  const [isRecording, setIsRecording] = useState(false);

  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);

  const currentQuestion = questionList[current];
  const progress = ((current + 1) / questionList.length) * 100;

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  /* ---------------- WEBCAM ---------------- */
  useEffect(() => {
    startCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
    } catch (error) {
      console.log("Camera error:", error);
    }
  };

  /* ---------------- RECORDING ---------------- */
  const toggleRecording = () => {
    if (!mediaRecorderRef.current) return;

    if (!isRecording) {
      mediaRecorderRef.current.start();
      setIsRecording(true);
    } else {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  /* ---------------- FAKE AI EVALUATION ---------------- */
  const evaluateAnswer = () => {
    let technical = 0;
    let communication = 0;

    if (answer.length > 50) communication += 5;
    if (answer.includes("React") || answer.includes("API"))
      technical += 5;

    return {
      technical,
      communication,
      total: technical + communication,
    };
  };

  const handleNext = () => {
    const result = evaluateAnswer();
    const updatedScores = [...scores, result];
    setScores(updatedScores);

    setAnswer("");
    setTimeLeft(30);

    if (current + 1 < questionList.length) {
      setCurrent((prev) => prev + 1);
    } else {
      const finalScore = updatedScores.reduce(
        (acc, s) => {
          acc.technical += s.technical;
          acc.communication += s.communication;
          acc.total += s.total;
          return acc;
        },
        { technical: 0, communication: 0, total: 0 }
      );

      onFinish(finalScore);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-900 text-white p-4 gap-6">

      {/* LEFT PANEL - Interview */}
      <div className="flex-1 bg-slate-800 p-6 rounded-2xl shadow-2xl">

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-slate-400 mt-2">
            Question {current + 1} / {questionList.length}
          </p>
        </div>

        {/* Timer */}
        <div className="text-right mb-4">
          <span
            className={`font-semibold ${
              timeLeft < 10 ? "text-red-500" : "text-blue-400"
            }`}
          >
            ⏳ {timeLeft}s
          </span>
        </div>

        {/* Question */}
        <h2 className="text-xl font-semibold mb-6">
          {currentQuestion}
        </h2>

        {/* Recording Indicator */}
        <div className="flex items-center gap-2 mb-4">
          <div
            className={`w-3 h-3 rounded-full ${
              isRecording ? "bg-red-500 animate-pulse" : "bg-gray-400"
            }`}
          ></div>
          <span className="text-sm text-slate-400">
            {isRecording ? "Recording..." : "Recorder Paused"}
          </span>
        </div>

        {/* Textarea */}
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="w-full h-32 p-3 rounded-lg bg-slate-700 resize-none"
          placeholder="Speak or type your answer here..."
        />

        {/* Buttons */}
        <div className="flex gap-4 mt-6 flex-wrap">
          <button
            onClick={toggleRecording}
            className="flex-1 bg-red-500 hover:bg-red-600 p-3 rounded-lg"
          >
            {isRecording ? "Stop Recording" : "Start Recording"}
          </button>

          <button
            onClick={handleNext}
            className="flex-1 bg-blue-500 hover:bg-blue-600 p-3 rounded-lg"
          >
            Next Question
          </button>
        </div>
      </div>

      {/* RIGHT PANEL - Webcam */}
      <div className="w-full lg:w-[350px] bg-slate-800 rounded-2xl shadow-2xl p-4 flex flex-col items-center">
        <h3 className="mb-4 text-slate-400">Your Camera</h3>

        <video
          ref={videoRef}
          autoPlay
          muted
          className="rounded-xl w-full object-cover"
        ></video>
      </div>
    </div>
  );
}
