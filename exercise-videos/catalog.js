// YIGHT Coach exercise demonstrations. Add new files and aliases here; playback is on demand.
(function () {
  const entries = [
  [
    "dumbbell-bench-press",
    "Dumbbell Bench Press",
    "Flat Dumbbell Bench Press",
    "Dumbbell Flat Bench Press",
    "DB Bench Press",
    "Flat DB Bench Press",
    "Dumbbell Chest Press",
    "Flat Dumbbell Chest Press",
    "DB Chest Press"
  ],
  [
    "incline-dumbbell-bench-press",
    "Incline Dumbbell Bench Press",
    "Incline Dumbbell Press",
    "Incline DB Bench Press",
    "Incline DB Press",
    "Incline Dumbbell Chest Press"
  ],
  [
    "push-ups",
    "Push-Ups",
    "Push Up",
    "Pushup",
    "Pushups",
    "Standard Push-Ups",
    "Regular Push-Ups"
  ],
  [
    "single-arm-dumbbell-row",
    "Single-Arm Dumbbell Row",
    "Dumbbell Single-Arm Row",
    "One-Arm Dumbbell Row",
    "Single Arm DB Row",
    "One Arm DB Row",
    "Dumbbell Row",
    "Single Arm Dumbbell Rows"
  ],
  [
    "dumbbell-romanian-deadlift",
    "Dumbbell Romanian Deadlift",
    "Dumbbell Romanian Deadlifts",
    "Dumbbell RDL",
    "Dumbbell RDLs",
    "DB Romanian Deadlift",
    "DB Romanian Deadlifts",
    "DB RDL",
    "DB RDLs"
  ],
  [
    "goblet-squat",
    "Goblet Squat",
    "Goblet Squats",
    "Dumbbell Goblet Squat",
    "DB Goblet Squat"
  ],
  [
    "dumbbell-reverse-lunges",
    "Dumbbell Reverse Lunge",
    "Dumbbell Reverse Lunges",
    "DB Reverse Lunge",
    "DB Reverse Lunges",
    "Reverse Lunges",
    "Reverse Lunge"
  ],
  [
    "bulgarian-split-squat",
    "Bulgarian Split Squat",
    "Bulgarian Split Squats",
    "Dumbbell Bulgarian Split Squat",
    "DB Bulgarian Split Squat",
    "Bulg Split Squat",
    "Rear Foot Elevated Split Squat"
  ],
  [
    "hip-thrust",
    "Hip Thrust",
    "Hip Thrusts",
    "Dumbbell Hip Thrust",
    "DB Hip Thrust",
    "Bench Hip Thrust"
  ],
  [
    "standing-calf-raises",
    "Standing Calf Raise",
    "Standing Calf Raises",
    "Calf Raise",
    "Calf Raises",
    "Dumbbell Calf Raise",
    "Standing Dumbbell Calf Raises",
    "Standing DB Calf Raise"
  ],
  [
    "standing-dumbbell-shoulder-press",
    "Standing Dumbbell Shoulder Press",
    "Standing Shoulder Press",
    "Standing DB Shoulder Press",
    "Standing Dumbbell Overhead Press",
    "Standing DB Overhead Press"
  ],
  [
    "dumbbell-lateral-raise",
    "Dumbbell Lateral Raise",
    "Dumbbell Lateral Raises",
    "DB Lateral Raise",
    "DB Lateral Raises",
    "Lateral Raise",
    "Lateral Raises",
    "Standing Dumbbell Lateral Raise"
  ],
  [
    "dumbbell-bicep-curl",
    "Dumbbell Bicep Curl",
    "Dumbbell Bicep Curls",
    "Dumbbell Biceps Curl",
    "DB Bicep Curl",
    "Bicep Curl",
    "Bicep Curls",
    "Biceps Curl",
    "Standing Dumbbell Curl",
    "Dumbbell Curl"
  ],
  [
    "dumbbell-hammer-curl",
    "Dumbbell Hammer Curl",
    "Dumbbell Hammer Curls",
    "DB Hammer Curl",
    "Hammer Curl",
    "Hammer Curls",
    "Hammer Fist"
  ],
  [
    "forearm-plank",
    "Forearm Plank",
    "Plank",
    "Elbow Plank",
    "Front Plank"
  ],
  [
    "rope-tricep-pushdown",
    "Rope Tricep Pushdown",
    "Rope Triceps Pushdown",
    "Tricep Pushdown",
    "Tricep Pushdowns",
    "Tricep Push Downs",
    "Triceps Pushdown",
    "Triceps Pushdowns",
    "Cable Tricep Pushdown",
    "Cable Triceps Pushdown",
    "Rope Pushdown"
  ],
  [
    "cable-face-pull",
    "Cable Face Pull",
    "Cable Face Pulls",
    "Face Pull",
    "Face Pulls",
    "Rope Face Pull"
  ],
  [
    "dead-bug",
    "Dead Bug",
    "Dead Bugs",
    "Deadbug",
    "Deadbugs"
  ],
  [
    "reverse-crunch",
    "Reverse Crunch",
    "Reverse Crunches"
  ],
  [
    "seated-cable-row",
    "Seated Cable Row",
    "Seated Cable Rows",
    "Seated Row",
    "Seated Rows",
    "Cable Row",
    "Cable Rows",
    "Seated Low Cable Row"
  ],
  [
    "seated-leg-curl",
    "Seated Leg Curl",
    "Seated Leg Curls",
    "Leg Curl",
    "Leg Curls",
    "Seated Hamstring Curl",
    "Machine Leg Curl"
  ],
  [
    "lat-pulldown",
    "Lat Pulldown",
    "Lat Pulldowns",
    "Lat Pull Down",
    "Lat Pull Downs",
    "Wide Grip Lat Pulldown",
    "Wide Grip Lat Pull Down",
    "Cable Lat Pulldown"
  ],
  [
    "leg-extension",
    "Leg Extension",
    "Leg Extensions",
    "Machine Leg Extension",
    "Seated Leg Extension"
  ],
  [
    "leg-press",
    "Leg Press",
    "Machine Leg Press",
    "Leg Press Machine"
  ],
  [
    "cable-chest-fly",
    "Cable Chest Fly",
    "Cable Chest Flys",
    "Cable Chest Flies",
    "Cable Fly",
    "Cable Flys",
    "Cable Flies",
    "Standing Cable Chest Fly"
  ]
];
  const normalize = value => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const lookup = new Map();
  for (const [slug, ...aliases] of entries) for (const alias of aliases) lookup.set(normalize(alias), slug);
  window.yightExerciseVideo = name => {
    const slug = lookup.get(normalize(name));
    return slug ? "https://coachtremayne.com/exercise-videos/" + slug + ".mp4" : null;
  };
})();
