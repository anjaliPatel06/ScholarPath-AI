
"use client";

import { useState } from "react";

import { roadmapMilestones } from "./roadmapData";
import RoadmapHeader from "./RoadmapHeader";
import RoadmapProgress from "./RoadmapProgress";
import RoadmapTimeline from "./RoadmapTimeline";
import RoadmapTaskList from "./RoadmapTaskList";
import RoadmapTips from "./RoadmapTips";

export default function Roadmap() {
  const [milestones, setMilestones] = useState(roadmapMilestones);

  const handleToggleTask = (taskId) => {
    setMilestones((previous) =>
      previous.map((milestone) => ({
        ...milestone,
        tasks: milestone.tasks.map((task) =>
          task.id === taskId
            ? { ...task, completed: !task.completed }
            : task
        ),
      }))
    );
  };

  const nextMilestone = milestones.find((milestone) =>
    milestone.tasks.some((task) => !task.completed)
  );

  return (
    <div className="mx-auto max-w-[1500px] space-y-6">
      <RoadmapHeader />

      <RoadmapProgress milestones={milestones} />

      <div>
        <div className="mb-4">
          <h2 className="font-heading text-lg font-bold text-[#152728]">
            Your Scholarship Journey
          </h2>
          <p className="mt-1 text-xs text-[#697a79]">
            A step-by-step plan to help you move forward.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1fr_340px]">
          <div className="space-y-5">
            <RoadmapTimeline milestones={milestones} />

            <RoadmapTaskList
              milestones={milestones}
              onToggleTask={handleToggleTask}
            />
          </div>

          <aside className="xl:sticky xl:top-6">
            <RoadmapTips nextMilestone={nextMilestone} />
          </aside>
        </div>
      </div>

      <div className="rounded-xl border border-[#e6eae7] bg-white px-4 py-4 text-center">
        <p className="text-[11px] leading-5 text-[#697a79]">
          Your roadmap is designed to guide your scholarship journey.
          Actual tasks and milestones may vary based on your profile
          and individual scholarship requirements.
        </p>
      </div>
    </div>
  );
}
