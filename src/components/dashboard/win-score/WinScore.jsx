
import WinScoreHeader from "./WinScoreHeader";
import ScoreOverview from "./ScoreOverview";
import ScoreBreakdown from "./ScoreBreakdown";
import ScoreInsights from "./ScoreInsights";
import ScoreRecommendations from "./ScoreRecommendations";

export default function WinScore() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      <WinScoreHeader />

      <ScoreOverview score={86} />

      <div>
        <div className="mb-4">
          <h2 className="font-heading text-lg font-bold text-[#152728]">
            Understand Your Score
          </h2>
          <p className="mt-1 text-xs text-[#697a79]">
            A detailed view of the factors influencing your profile score.
          </p>
        </div>

        <ScoreBreakdown />
      </div>

      <div>
        <div className="mb-4">
          <h2 className="font-heading text-lg font-bold text-[#152728]">
            Profile Insights
          </h2>
          <p className="mt-1 text-xs text-[#697a79]">
            Understand what is working well and what needs attention.
          </p>
        </div>

        <ScoreInsights />
      </div>

      <ScoreRecommendations />

      <div className="rounded-xl border border-[#e6eae7] bg-white px-4 py-4 text-center">
        <p className="text-[11px] leading-5 text-[#697a79]">
          Win Score is an indicative profile assessment, not a guarantee
          of scholarship selection. Actual eligibility and selection depend
          on each scholarship provider's criteria and verification.
        </p>
      </div>
    </div>
  );
}
