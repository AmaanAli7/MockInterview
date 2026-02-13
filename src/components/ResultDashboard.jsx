import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

export default function ResultDashboard({ result, onRestart }) {
  const { technical, communication, total } = result;

  const data = [
    { name: "Technical", score: technical },
    { name: "Communication", score: communication },
  ];

  const radarData = [
    {
      subject: "Technical",
      A: technical,
      fullMark: 15,
    },
    {
      subject: "Communication",
      A: communication,
      fullMark: 15,
    },
  ];

  const getLevel = () => {
    if (total >= 20) return "🔥 Excellent";
    if (total >= 12) return "💪 Good";
    return "📈 Needs Improvement";
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-5xl">

        {/* Header */}
        <h1 className="text-3xl font-bold text-center mb-8">
          AI Interview Report
        </h1>

        {/* Score Summary */}
        <div className="text-center mb-8">
          <h2 className="text-xl text-slate-400">Total Score</h2>
          <p className="text-4xl font-bold text-blue-500 mt-2">
            {total}
          </p>
          <p className="mt-3 text-lg font-semibold text-blue-400">
            {getLevel()}
          </p>
        </div>

        {/* Charts Section */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Bar Chart */}
          <div className="bg-slate-700 p-6 rounded-xl">
            <h3 className="mb-4 text-center font-semibold">
              Performance Breakdown
            </h3>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <XAxis dataKey="name" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Bar
                  dataKey="score"
                  fill="#3b82f6"
                  radius={[8, 8, 0, 0]}
                  animationDuration={1200}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Chart */}
          <div className="bg-slate-700 p-6 rounded-xl">
            <h3 className="mb-4 text-center font-semibold">
              Skill Radar
            </h3>

            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" stroke="#ccc" />
                <PolarRadiusAxis stroke="#ccc" />
                <Radar
                  name="Score"
                  dataKey="A"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.6}
                  animationDuration={1200}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Restart Button */}
        <button
          onClick={onRestart}
          className="mt-10 w-full bg-blue-500 hover:bg-blue-600 transition p-3 rounded-lg font-semibold"
        >
          Start New Interview
        </button>
      </div>
    </div>
  );
}
