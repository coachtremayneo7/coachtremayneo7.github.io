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
  ],
  ["pec-deck-fly","Pec Deck Fly","Pec Deck","Machine Chest Fly","Pec Deck Chest Fly","Pec Deck Flys","Pec Deck Flies"],
  ["reverse-pec-deck-fly","Reverse Pec Deck Fly","Reverse Pec Deck","Reverse Pec Deck Flys","Reverse Pec Deck Flies","Rear Delt Machine Fly","Machine Rear Delt Fly"],
  ["chest-supported-dumbbell-row","Chest-Supported Dumbbell Row","Chest Supported Dumbbell Rows","Chest Supported DB Row","Incline Bench Dumbbell Row","Chest Supported Row"],
  ["seated-dumbbell-shoulder-press","Seated Dumbbell Shoulder Press","Seated DB Shoulder Press","Seated Dumbbell Overhead Press","Seated DB Overhead Press","Seated Dumbbell Press"],
  ["dumbbell-front-raise","Dumbbell Front Raise","Dumbbell Front Raises","DB Front Raise","DB Front Raises","Front Raise","Front Raises"],
  ["dumbbell-sumo-squat","Dumbbell Sumo Squat","Dumbbell Sumo Squats","DB Sumo Squat","DB Sumo Squats","Sumo Squat"],
  ["dumbbell-step-up","Dumbbell Step-Up","Dumbbell Step Ups","DB Step Up","DB Step Ups","Dumbbell Stepup"],
  ["bodyweight-squat","Bodyweight Squat","Bodyweight Squats","Body Weight Squat","Air Squat","Air Squats","BW Squat"],
  ["glute-bridge","Glute Bridge","Glute Bridges","Bodyweight Glute Bridge","Floor Glute Bridge"],
  ["lying-leg-curl","Lying Leg Curl","Lying Leg Curls","Laying Leg Curl","Laying Leg Curls","Prone Leg Curl"],
  ["overhead-dumbbell-tricep-extension","Overhead Dumbbell Tricep Extension","Overhead Dumbbell Triceps Extension","Dumbbell Overhead Tricep Extension","DB Overhead Tricep Extension","Standing Dumbbell Tricep Extension","Overhead DB Triceps Extension"],
  ["dumbbell-tricep-kickback","Dumbbell Tricep Kickback","Dumbbell Triceps Kickback","Dumbbell Tricep Kickbacks","DB Tricep Kickback","DB Triceps Kickbacks"],
  ["bird-dog","Bird Dog","Bird Dogs","Birddog","Quadruped Bird Dog"],
  ["side-plank","Side Plank","Side Planks","Side Forearm Plank"],
  ["resistance-band-row","Resistance Band Row","Resistance Band Rows","Band Row","Band Rows","Bent Over Band Row","Resistance Band Bent Over Row"],
  ["resistance-band-chest-press","Resistance Band Chest Press","Band Chest Press","Standing Band Chest Press","Standing Resistance Band Chest Press"],
  ["resistance-band-lateral-walk","Resistance Band Lateral Walk","Resistance Band Lateral Walks","Band Lateral Walk","Band Lateral Walks","Lateral Band Walk","Lateral Band Walks","Banded Lateral Walk"],
  ["resistance-band-pallof-press","Resistance Band Pallof Press","Band Pallof Press","Banded Pallof Press","Pallof Press with Band","Pallof Press Band"],
  ["hip-abduction-machine","Hip Abduction Machine","Hip Abductor Machine","Machine Hip Abduction","Seated Hip Abduction","Hip Abductor","Abductor","Abductor Machine"],
  ["hip-adduction-machine","Hip Adduction Machine","Hip Adductor Machine","Machine Hip Adduction","Seated Hip Adduction","Hip Adductor","Adductor","Adductor Machine"],
  ["machine-chest-press","Machine Chest Press","Chest Press Machine","Seated Machine Chest Press","Seated Chest Press","Machine Chest Presses"],
  ["cable-bicep-curl","Cable Bicep Curl","Cable Bicep Curls","Cable Biceps Curl","Cable Biceps Curls","Cable Curl","Cable Curls","Standing Cable Curl"],
  ["cable-woodchop","Cable Woodchop","Cable Woodchops","Cable Wood Chop","Cable Wood Chops","Cable Woodchopper"],
  ["cable-pallof-press","Cable Pallof Press","Pallof Press Cable","Pallof Press with Cable","Cable Paloff Press"],
  ["cable-glute-kickback","Cable Glute Kickback","Cable Glute Kickbacks","Cable Kickback","Cable Glute","Standing Cable Glute Kickback"],
  ["assisted-pull-up","Assisted Pull-Up","Assisted Pull-Ups","Assisted Pullup","Assisted Pullups","Machine Assisted Pull-Up","Assisted Pull Up Machine"],
  ["dumbbell-floor-press","Dumbbell Floor Press","DB Floor Press","Dumbbell Floor Chest Press","Floor Dumbbell Press"],
  ["dumbbell-reverse-curl","Dumbbell Reverse Curl","DB Reverse Curl","Reverse Dumbbell Curl","Dumbbell Reverse Bicep Curl"],
  ["incline-dumbbell-bicep-curl","Incline Dumbbell Bicep Curl","Incline DB Bicep Curl","Incline Dumbbell Curl","Incline Dumbbell Biceps Curl"],
  ["dumbbell-reverse-wrist-curl","Dumbbell Reverse Wrist Curl","DB Reverse Wrist Curl","Dumbbell Wrist Extension","DB Wrist Extension"],
  ["dumbbell-forearm-rotation","Dumbbell Forearm Rotation","DB Forearm Rotation","Dumbbell Forearm Rotations","DB Forearm Rotations","Dumbbell Pronation Supination"],
  ["dumbbell-push-press","Dumbbell Push Press","DB Push Press","Dumbbell Forward-to-Overhead Press"],
  ["dumbbell-farmer-carry","Dumbbell Farmer Carry","DB Farmer Carry","Dumbbell Farmers Carry","Dumbbell Farmer's Carry","DB Farmers Walk","Dumbbell Farmer Walk"],
  ["standing-dumbbell-squeeze-press","Standing Dumbbell Squeeze Press","Standing DB Squeeze Press","Dumbbell Standing Squeeze Press","Dumbbell Squeeze Press","DB Squeeze Press"],
  ["dumbbell-zottman-curl","Dumbbell Zottman Curl","DB Zottman Curl","Zottman Curl","Dumbbell Zottman Curls"],
  ["dumbbell-floor-tate-press","Dumbbell Floor Tate Press","DB Floor Tate Press","Dumbbell Tate Press","Floor Tate Press","DB Tate Press"],
  ["dumbbell-serratus-press-floor","Dumbbell Serratus Press (Floor)","Dumbbell Floor Serratus Press","DB Serratus Press","Dumbbell Serratus Press","Dumbbell Serratus Punch","Supine Dumbbell Serratus Punch"],
  ["side-lying-dumbbell-external-rotation","Side-Lying Dumbbell External Rotation","Side Lying DB External Rotation","Side Lying Dumbbell External Rotation","Dumbbell Side-Lying External Rotation"],
  ["dumbbell-lateral-step-down","Dumbbell Lateral Step-Down","DB Lateral Step Down","Dumbbell Lateral Step Downs","Lateral Dumbbell Step Down"],
  ["single-arm-kettlebell-clean","Single-Arm Kettlebell Clean","Single Arm KB Clean","One Arm Kettlebell Clean","Single Arm Kettlebell Clean"],
  ["double-kettlebell-clean-and-press","Double Kettlebell Clean and Press","Double KB Clean and Press","Two Kettlebell Clean and Press","Double Kettlebell Clean & Press"],
  ["double-kettlebell-high-pull","Double Kettlebell High Pull","Double KB High Pull","Two Kettlebell High Pull","Double Kettlebell High Pulls"],
  ["double-kettlebell-front-rack-carry","Double Kettlebell Front Rack Carry","Double KB Front Rack Carry","Two Kettlebell Front Rack Carry","Double Kettlebell Rack Carry"],
  ["double-kettlebell-overhead-carry","Double Kettlebell Overhead Carry","Double KB Overhead Carry","Two Kettlebell Overhead Carry"],
  ["single-arm-kettlebell-bottoms-up-carry","Single-Arm Kettlebell Bottoms-Up Carry","Single Arm KB Bottoms Up Carry","Kettlebell Bottoms-Up Carry","KB Bottoms Up Carry","Single Arm Kettlebell Bottoms Up Carry"],
  ["kettlebell-goblet-march","Kettlebell Goblet March","KB Goblet March","Kettlebell Goblet Marches","Goblet Kettlebell March"],
  ["kettlebell-cossack-squat","Kettlebell Cossack Squat","KB Cossack Squat","Kettlebell Cossack Squats","Goblet Kettlebell Cossack Squat"],
  ["kettlebell-arm-bar","Kettlebell Arm Bar","KB Arm Bar","Kettlebell Armbar","Kettlebell Arm Bar Partial Roll"],
  ["single-arm-kettlebell-clean-and-jerk","Single-Arm Kettlebell Clean and Jerk","Single Arm KB Clean and Jerk","One Arm Kettlebell Clean and Jerk","Single Arm Kettlebell Clean & Jerk"],
  ["kettlebell-turkish-get-up","Kettlebell Turkish Get-Up","KB Turkish Get Up","Kettlebell Full Turkish Get Up","Full Kettlebell Turkish Get-Up","Turkish Get Up"],
  ["kettlebell-windmill","Kettlebell Windmill","KB Windmill","Kettlebell Windmills","Single Arm Kettlebell Windmill"],
  ["barbell-back-squat","Barbell Back Squat","BB Back Squat","Barbell Back Squats","Back Squat","Barbell Squat"],
  ["barbell-front-squat","Barbell Front Squat","BB Front Squat","Barbell Front Squats","Front Squat"],
  ["barbell-good-morning","Barbell Good Morning","BB Good Morning","Barbell Good Mornings","Good Morning","Good Mornings"],
  ["barbell-floor-press","Barbell Floor Press","BB Floor Press","Barbell Floor Chest Press"],
  ["barbell-glute-bridge","Barbell Glute Bridge","BB Glute Bridge","Barbell Glute Bridges","Barbell Floor Glute Bridge"],
  ["landmine-squat","Landmine Squat","Landmine Squats","Landmine Goblet Squat"],
  ["single-arm-landmine-row","Single-Arm Landmine Row","Single Arm Landmine Row","One Arm Landmine Row","Landmine Single Arm Row","Landmine One Arm Row"],
  ["landmine-rotational-press","Landmine Rotational Press","Single Arm Landmine Rotational Press","Rotational Landmine Press"],
  ["hollow-body-hold","Hollow Body Hold","Hollow Hold","Hollow Holds","Hollow Body Holds"],
  ["superman","Superman","Supermans","Superman Hold","Superman Exercise"],
  ["scissor-kicks","Scissor Kicks","Scissor Kick","Scissor Kicks (Core)","Vertical Scissor Kicks"],
  ["quadruped-fire-hydrant","Quadruped Fire Hydrant","Fire Hydrant","Fire Hydrants","Quadruped Fire Hydrants"],
  ["side-lying-hip-adduction","Side-Lying Hip Adduction","Side Lying Hip Adduction","Side Lying Hip Adductor Raise","Side Lying Inner Thigh Raise"],
  ["cable-straight-arm-pulldown","Cable Straight-Arm Pulldown","Cable Straight Arm Pulldown","Straight Arm Cable Pulldown","Straight Arm Pulldown","Straight Arm Pull Down","Cable Straight Arm Pull Down"],
  ["cable-overhead-triceps-extension","Cable Overhead Triceps Extension","Cable Overhead Tricep Extension","Overhead Cable Triceps Extension","Overhead Cable Tricep Extension","Cable Overhead Triceps Extensions"],
  ["cable-lateral-raise","Cable Lateral Raise","Cable Lateral Raises","Single Arm Cable Lateral Raise","Standing Cable Lateral Raise"],
  ["cable-pull-through","Cable Pull-Through","Cable Pull Through","Cable Pull Throughs","Cable Pullthrough"],
  ["standing-cable-hip-abduction","Standing Cable Hip Abduction","Cable Hip Abduction","Standing Cable Hip Abductions","Single Leg Cable Hip Abduction"],
  ["cable-shoulder-external-rotation","Cable Shoulder External Rotation","Cable External Rotation","Cable Shoulder External Rotations","Standing Cable External Rotation"],
  ["cable-shoulder-internal-rotation","Cable Shoulder Internal Rotation","Cable Internal Rotation","Cable Shoulder Internal Rotations","Standing Cable Internal Rotation"],
  ["resistance-band-clamshell","Resistance Band Clamshell","Band Clamshell","Banded Clamshell","Resistance Band Clamshells","Banded Clamshells"],
  ["standing-resistance-band-hamstring-curl","Standing Resistance Band Hamstring Curl","Standing Band Hamstring Curl","Band Hamstring Curl","Resistance Band Hamstring Curl","Standing Banded Hamstring Curl"],
  ["resistance-band-triceps-pushdown","Resistance Band Triceps Pushdown","Resistance Band Tricep Pushdown","Band Tricep Pushdown","Band Triceps Pushdown","Banded Triceps Pushdown"],
  ["resistance-band-shoulder-internal-rotation","Resistance Band Shoulder Internal Rotation","Band Internal Rotation","Resistance Band Internal Rotation","Band Shoulder Internal Rotation"],
  ["resistance-band-shoulder-external-rotation","Resistance Band Shoulder External Rotation","Band External Rotation","Resistance Band External Rotation","Band Shoulder External Rotation"],
  ["resistance-band-overhead-press","Resistance Band Overhead Press","Band Overhead Press","Banded Overhead Press","Resistance Band Shoulder Press","Band Shoulder Press"]
];
  const normalize = value => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const lookup = new Map();
  for (const [slug, ...aliases] of entries) for (const alias of aliases) lookup.set(normalize(alias), slug);
  window.yightExerciseVideo = name => {
    const slug = lookup.get(normalize(name));
    return slug ? "https://coachtremayne.com/exercise-videos/" + slug + ".mp4" : null;
  };
})();
