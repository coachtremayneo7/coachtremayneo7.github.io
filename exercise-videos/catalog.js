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
  ["resistance-band-overhead-press","Resistance Band Overhead Press","Band Overhead Press","Banded Overhead Press","Resistance Band Shoulder Press","Band Shoulder Press"],
  ["flat-dumbbell-chest-fly","Flat Dumbbell Chest Fly","Flat Dumbbell Fly","Flat Bench Dumbbell Fly","Flat DB Chest Fly","Dumbbell Flat Fly"],
  ["incline-dumbbell-chest-fly","Incline Dumbbell Chest Fly","Incline Dumbbell Fly","Incline DB Fly","Incline DB Chest Fly"],
  ["neutral-grip-dumbbell-bench-press","Neutral-Grip Dumbbell Bench Press","Neutral Grip DB Bench Press","Dumbbell Neutral Grip Bench Press"],
  ["single-arm-dumbbell-bench-press","Single-Arm Dumbbell Bench Press","Single Arm DB Bench Press","One Arm Dumbbell Bench Press","Single Arm Dumbbell Press"],
  ["dumbbell-pullover","Dumbbell Pullover","DB Pullover","Dumbbell Pull Over"],
  ["two-arm-bent-over-dumbbell-row","Two-Arm Bent-Over Dumbbell Row","Double Dumbbell Bent Over Row","Two Arm DB Row","Bent Over Dumbbell Row"],
  ["chest-supported-dumbbell-reverse-fly","Chest-Supported Dumbbell Reverse Fly","Chest Supported DB Reverse Fly","Supported Dumbbell Reverse Fly","Incline Bench Reverse Fly"],
  ["dumbbell-shrug","Dumbbell Shrug","DB Shrug","Dumbbell Shrugs"],
  ["standing-dumbbell-arnold-press","Standing Dumbbell Arnold Press","Dumbbell Arnold Press","DB Arnold Press","Arnold Press"],
  ["dumbbell-scaption-raise","Dumbbell Scaption Raise","DB Scaption Raise","Dumbbell Scaption"],
  ["dumbbell-concentration-curl","Dumbbell Concentration Curl","DB Concentration Curl","Concentration Curl"],
  ["alternating-cross-body-dumbbell-hammer-curl","Alternating Cross-Body Dumbbell Hammer Curl","Alternating DB Cross Body Hammer Curl","Alternating Cross Body Hammer Curl"],
  ["single-arm-cross-body-dumbbell-hammer-curl","Single-Arm Cross-Body Dumbbell Hammer Curl","Single Arm Cross Body Hammer Curl","Cross Body Dumbbell Hammer Curl","Cross Body Hammer Curl"],
  ["dumbbell-spider-curl","Dumbbell Spider Curl","DB Spider Curl","Spider Curl"],
  ["lying-dumbbell-triceps-extension","Lying Dumbbell Triceps Extension","Lying DB Tricep Extension","Dumbbell Skullcrusher","Dumbbell Skull Crusher"],
  ["double-dumbbell-front-squat","Double Dumbbell Front Squat","Double DB Front Squat","Dumbbell Front Squat","DB Front Squat"],
  ["alternating-dumbbell-forward-lunge","Alternating Dumbbell Forward Lunge","Alternating DB Forward Lunge","Alternating Dumbbell Forward Lunges"],
  ["single-side-dumbbell-forward-lunge","Single-Side Dumbbell Forward Lunge","Dumbbell Forward Lunge","DB Forward Lunge","Single Side DB Forward Lunge"],
  ["single-side-dumbbell-lateral-lunge","Single-Side Dumbbell Lateral Lunge","Dumbbell Lateral Lunge","DB Lateral Lunge","Single Side DB Lateral Lunge"],
  ["alternating-dumbbell-lateral-lunge","Alternating Dumbbell Lateral Lunge","Alternating DB Lateral Lunge","Alternating Dumbbell Side Lunge"],
  ["dumbbell-split-squat","Dumbbell Split Squat","DB Split Squat","Dumbbell Static Split Squat"],
  ["single-leg-dumbbell-romanian-deadlift","Single-Leg Dumbbell Romanian Deadlift","Single Leg DB RDL","Single Leg Dumbbell RDL","Dumbbell Single Leg RDL"],
  ["dumbbell-glute-bridge","Dumbbell Glute Bridge","DB Glute Bridge","Weighted Dumbbell Glute Bridge"],
  ["seated-dumbbell-calf-raise","Seated Dumbbell Calf Raise","Seated DB Calf Raise","Dumbbell Seated Calf Raise"],
  ["dumbbell-suitcase-carry","Dumbbell Suitcase Carry","DB Suitcase Carry","Single Arm Dumbbell Suitcase Carry"],
  ["dumbbell-plank-drag","Dumbbell Plank Drag","DB Plank Drag","Dumbbell Plank Pull Through"],
  ["dumbbell-renegade-row","Dumbbell Renegade Row","DB Renegade Row","Renegade Row"],
  ["dumbbell-dead-bug","Dumbbell Dead Bug","DB Dead Bug","Weighted Dumbbell Dead Bug"],
  ["dumbbell-squat-thruster","Dumbbell Squat Thruster","DB Thruster","Dumbbell Thruster","Dumbbell Squat to Press"],
  ["half-kneeling-dumbbell-woodchop","Half-Kneeling Dumbbell Woodchop","Half Kneeling DB Woodchop","Kneeling Dumbbell Woodchop","Kneeling DB Wood Chop"],
  ["dumbbell-jump-squat","Dumbbell Jump Squat","DB Jump Squat","Weighted Dumbbell Jump Squat"],
  ["dumbbell-jack-press","Dumbbell Jack Press","DB Jack Press","Dumbbell Jumping Jack Press"],
  ["dumbbell-squat-to-high-pull","Dumbbell Squat to High Pull","DB Squat to High Pull","Dumbbell Squat High Pull"],
  ["dumbbell-squat-to-halo","Dumbbell Squat to Halo","DB Squat to Halo","Dumbbell Squat Halo"],
  ["single-side-dumbbell-reverse-lunge-to-front-raise","Single-Side Dumbbell Reverse Lunge to Front Raise","Single Side DB Reverse Lunge to Front Raise","Dumbbell Reverse Lunge to Front Raise"],
  ["alternating-dumbbell-reverse-lunge-to-front-raise","Alternating Dumbbell Reverse Lunge to Front Raise","Alternating DB Reverse Lunge to Front Raise"],
  ["dumbbell-squat-to-arnold-press","Dumbbell Squat to Arnold Press","DB Squat to Arnold Press"],
  ["single-arm-dumbbell-jack-press","Single-Arm Dumbbell Jack Press","Single Arm DB Jack Press","One Arm Dumbbell Jack Press"],
  ["dumbbell-curl-jack","Dumbbell Curl Jack","DB Curl Jack","Dumbbell Bicep Curl Jack"],
  ["dumbbell-squat-hold-with-alternating-punches","Dumbbell Squat Hold with Alternating Punches","DB Squat Hold with Punches","Dumbbell Squat Hold Punches"],
  ["dumbbell-server-curl","Dumbbell Server Curl","DB Server Curl","Dumbbell Goblet Curl","Server Curl","Goblet Curl"],
  ["standing-dumbbell-chest-fly","Standing Dumbbell Chest Fly","Standing DB Chest Fly","Standing Dumbbell Fly"],
  ["standing-dumbbell-low-to-high-fly","Standing Dumbbell Low-to-High Fly","Standing DB Low to High Fly","Dumbbell Low to High Fly","Low to High Dumbbell Fly"],
  ["dumbbell-around-the-world-raise","Dumbbell Around-the-World Raise","DB Around the World Raise","Dumbbell Around the World"],
  ["alternating-dumbbell-gorilla-row","Alternating Dumbbell Gorilla Row","Dumbbell Gorilla Row","Alternating DB Gorilla Row","Gorilla Row"],
  // Batch 7 — core demonstrations, January 2027.
  ["abdominal-crunch","Abdominal Crunch","Crunch","Bodyweight Crunch","Ab Crunch"],
  ["bicycle-crunch","Bicycle Crunch","Bicycle Crunches","Bicycle Abs"],
  ["figure-four-cross-body-crunch","Figure-Four Cross-Body Crunch","Figure Four Crunch","Figure 4 Cross Body Crunch","Cross-Body Crunch"],
  ["alternating-cross-body-crunch","Alternating Cross-Body Crunch","Alternating Cross Body Crunches","Alternating Cross Crunch"],
  ["mcgill-curl-up","McGill Curl-Up","McGill Curl Up","McGill Curlup"],
  ["bent-knee-fallout","Bent-Knee Fallout","Bent Knee Fall Out","Bent Knee Fallouts"],
  ["seated-knee-tuck","Seated Knee Tuck","Seated Knee Tucks","Seated Knee Ins"],
  ["hollow-body-rock","Hollow Body Rock","Hollow Body Rocks","Hollow Rock"],
  ["forearm-plank-hip-dips","Forearm Plank Hip Dips","Forearm Plank Hip Dip","Plank Hip Dips","Elbow Plank Hip Dips"],
  ["long-lever-forearm-plank","Long-Lever Forearm Plank","Long Lever Elbow Plank","Extended Forearm Plank"],
  ["long-lever-straight-arm-plank","Long-Lever Straight-Arm Plank","Extended Straight Arm Plank","Long Lever High Plank"],
  ["side-plank-leg-raise","Side Plank Leg Raise","Side Plank Leg Lift","Side Plank with Leg Raise"],
  ["side-plank-knee-to-elbow-crunch","Side Plank Knee-to-Elbow Crunch","Side Plank Knee to Elbow","Side Plank Crunch"],
  ["spiderman-plank","Spiderman Plank","Spider-Man Plank","Spider Plank"],
  ["reverse-plank-hold","Reverse Plank Hold","Reverse Plank","Reverse Plank Isometric"],
  ["standing-plank-walkout","Standing Plank Walkout","Plank Walkout","Inchworm Walkout"],
  ["dumbbell-crunch","Dumbbell Crunch","DB Crunch","Weighted Crunch"],
  ["dumbbell-sit-up","Dumbbell Sit-Up","DB Sit Up","Weighted Sit-Up"],
  ["dumbbell-pullover-crunch-with-knee-tuck","Dumbbell Pullover Crunch with Knee Tuck","DB Pullover Crunch with Knee Tuck","Dumbbell Pullover Crunch"],
  ["dumbbell-hollow-body-hold","Dumbbell Hollow Body Hold","DB Hollow Body Hold","Weighted Hollow Body Hold"],
  ["dumbbell-weighted-forearm-side-plank","Dumbbell Weighted Forearm Side Plank","DB Forearm Side Plank","Dumbbell Weighted Side Plank","Weighted Forearm Side Plank"],
  ["dumbbell-weighted-straight-arm-side-plank","Dumbbell Weighted Straight-Arm Side Plank","DB Weighted Straight Arm Side Plank","Weighted High Side Plank"],
  ["dumbbell-side-plank-dip","Dumbbell Side Plank Dip","DB Side Plank Dip","Dumbbell Side Plank Hip Dip","Weighted Side Plank Dip"],
  ["bench-supported-dumbbell-bird-dog-row","Bench-Supported Dumbbell Bird Dog Row","Dumbbell Bird Dog Row","DB Bird Dog Row","Bench Supported Bird Dog Row"],
  ["single-arm-dumbbell-overhead-march","Single-Arm Dumbbell Overhead March","Single Arm DB Overhead March","Dumbbell Overhead March"],
  ["single-arm-dumbbell-suitcase-march","Single-Arm Dumbbell Suitcase March","Dumbbell Suitcase March","DB Suitcase March"],
  ["double-dumbbell-front-rack-march","Double Dumbbell Front Rack March","Double DB Front Rack March","Dumbbell Front Rack March"],
  ["double-dumbbell-shoulder-rack-march","Double Dumbbell Shoulder Rack March","Double DB Shoulder Rack March","Dumbbell Shoulder Rack March"],
  ["standing-dumbbell-cross-body-knee-drive","Standing Dumbbell Cross-Body Knee Drive","Standing DB Cross Body Knee Drive","Dumbbell Cross Body Knee Drive"],
  ["dumbbell-forearm-side-plank-row","Dumbbell Forearm Side Plank Row","Dumbbell Side Plank Row","DB Forearm Side Plank Row"],
  ["dumbbell-straight-arm-side-plank-row","Dumbbell Straight-Arm Side Plank Row","DB Straight Arm Side Plank Row","Dumbbell High Side Plank Row"]
];
  const normalize = value => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const lookup = new Map();
  for (const [slug, ...aliases] of entries) for (const alias of aliases) lookup.set(normalize(alias), slug);
  // Sports Performance — existing unlisted YouTube demonstrations (Phase 1).
  const sportsEntries = [
  [
    "-6bfUO5jT_s",
    "Speed and acceleration",
    "Power Skips",
    "Power skips",
    "Power Skip"
  ],
  [
    "qdIGPlogoFs",
    "Speed and acceleration",
    "Sprinter Step-Ups",
    "Sprinter Step Ups",
    "Sprinter Step Up"
  ],
  [
    "PX4-xJB3o4E",
    "Speed and acceleration",
    "Two-Point Starts",
    "Two-Point Starts",
    "2 points starts",
    "Two Point Start",
    "2 Point Starts",
    "2 Point Start"
  ],
  [
    "KgQVG85rPhM",
    "Agility and change of direction",
    "Carioca Quick Step",
    "Carioca quick step",
    "Carioca Quick Steps"
  ],
  [
    "Ic8zwmqIc0M",
    "Agility and change of direction",
    "Lateral Short Shuffle",
    "Lateral short shuffle",
    "Lateral Short Shuffles"
  ],
  [
    "0zY1w6Xo-og",
    "Agility and change of direction",
    "Lateral Shuffle",
    "Lateral shuffle",
    "Lateral Shuffles"
  ],
  [
    "2iO9E6_Bv_4",
    "Agility and change of direction",
    "Quarter-Arc Run",
    "Quarter arc run",
    "Quarter Arc Runs"
  ],
  [
    "cASaMuZMyIk",
    "Deceleration and landing",
    "Deceleration Step-Ups",
    "Deceleration Step-Ups",
    "Decel Step Ups",
    "Decel Step Up",
    "Deceleration Step Up"
  ],
  [
    "G-Wt8Zjjzhw",
    "Deceleration and landing",
    "Snap Downs",
    "Snap downs",
    "Snap Down",
    "Snapdown",
    "Snapdowns"
  ],
  [
    "bw8nl63a12g",
    "Deceleration and landing",
    "Two-Point Go and Stops",
    "Two-Point Go and Stops",
    "2 point go and stops",
    "2 Point Go and Stop",
    "Two Point Go and Stop"
  ],
  [
    "1MC4L6cjUVc",
    "Plyometrics and jumping",
    "Alternating Jump Lunges",
    "Alternating jump lunges",
    "Alternating Jump Lunge"
  ],
  [
    "C41izMgCpUk",
    "Plyometrics and jumping",
    "Approach Box Jumps",
    "Approach box jumps",
    "Approach Box Jump"
  ],
  [
    "VmMVb5p4Ros",
    "Plyometrics and jumping",
    "Box Jumps",
    "Box jumps",
    "Box Jump"
  ],
  [
    "7LSmMF-jczU",
    "Plyometrics and jumping",
    "Bulgarian Split Squat Jump",
    "Bulgarian split squat jump",
    "Bulgarian Split Squat Jumps"
  ],
  [
    "MjrhNu3xzGk",
    "Plyometrics and jumping",
    "Lateral Line Hops",
    "Lateral line hops",
    "Lateral Line Hop"
  ],
  [
    "Tqfftiir_XM",
    "Plyometrics and jumping",
    "Lateral Pogo Jumps",
    "Lateral Pogo jumps",
    "Lateral Pogo Jump"
  ],
  [
    "pPGA8vGCluo",
    "Plyometrics and jumping",
    "Line Hops",
    "Line Hops",
    "Line Hop"
  ],
  [
    "_tp_kuEGyIo",
    "Plyometrics and jumping",
    "Low Squat to Vertical Jump",
    "Low squat to vertical jump",
    "Low Squat to Vertical Jumps"
  ],
  [
    "wgFYC86VC04",
    "Plyometrics and jumping",
    "Pogo Jumps",
    "Pogo jumps",
    "Pogo Jump"
  ],
  [
    "ZiCiRzIWf00",
    "Plyometrics and jumping",
    "Single-Leg Forward Pogo Jumps",
    "Single leg forward pogo jumps",
    "Single Leg Forward Pogo Jump"
  ],
  [
    "Fu16p22lpZ4",
    "Plyometrics and jumping",
    "Single-Leg Pogo Jumps",
    "Single leg pogo jumps",
    "Single Leg Pogo Jump"
  ],
  [
    "5sSU9zcuaKo",
    "Medicine-ball power",
    "Half-Kneeling Rotational Medicine Ball Toss",
    "Half-Kneeling Rotational Medicine Ball Toss",
    "Half Kneeling Med Ball Rotational Toss",
    "Half Kneeling Rotational Med Ball Toss"
  ],
  [
    "j5Bbt3mgF3U",
    "Medicine-ball power",
    "Half-Kneeling Single-Arm Medicine Ball Toss",
    "Half-Kneeling Single-Arm Medicine Ball Toss",
    "Half Kneeling Med Ball Single Arm Toss",
    "Half Kneeling Single Arm Med Ball Toss"
  ],
  [
    "lpv8kBAliFw",
    "Medicine-ball power",
    "Kneeling Medicine Ball Side Slams",
    "Kneeling Medicine Ball Side Slams",
    "Kneeling Med Ball Side Slams",
    "Kneeling Medicine Ball Side Slam"
  ],
  [
    "Adc_pwxvLxM",
    "Medicine-ball power",
    "Kneeling Medicine Ball Slams",
    "Kneeling Medicine Ball Slams",
    "Kneeling Med Ball Slams",
    "Kneeling Medicine Ball Slam"
  ],
  [
    "GuobYsxOQv8",
    "Medicine-ball power",
    "Kneeling Medicine Ball Soccer Toss",
    "Kneeling Medicine Ball Soccer Toss",
    "Kneeling Med Ball Soccer Toss"
  ],
  [
    "WhFAj8GSnng",
    "Medicine-ball power",
    "Kneeling Medicine Ball Toss",
    "Kneeling Medicine Ball Toss",
    "Kneeling Med Ball Toss"
  ],
  ["X-EdjytUYec", "Speed and acceleration", "High Knees / Butt Kick Run", "High Knee Butt Kick Run", "High Knees and Butt Kicks Run"],
  ["Bphw3x0sULI", "Speed and acceleration", "Straight-Leg Shuffle / Straight-Leg Bounds", "Straight Leg Shuffle and Straight Leg Bounds"],
  ["Q8EC6XBtuts", "Agility and change of direction", "Crossover Run", "Crossover Runs"],
  ["Aq7x18Mzkx4", "Agility and change of direction", "Lateral Power Shuffle", "Lateral Power Shuffles"],
  ["aX_SEtLpRho", "Agility and change of direction", "Pro Shuffle", "Pro Shuffles"],
  ["baQk8HlhSm4", "Agility and change of direction", "Resisted / Assisted Lateral Shuffle", "Resisted and Assisted Lateral Shuffle"],
  ["z7wL6glpYoA", "Deceleration and landing", "Deceleration Series", "Decel Series"],
  ["1wZc0hI5uZk", "Deceleration and landing", "Depth Drops", "Depth Drop"],
  ["Bbf0E6_qW6k", "Plyometrics and jumping", "Ascending Skater Jumps", "Ascending Skater Jump"],
  ["DNLOrh3dZdk", "Plyometrics and jumping", "Pogo Jumps / Linear Pogos", "Pogo Jumps and Linear Pogos"],
  ["ND2guU6ubwY", "Plyometrics and jumping", "Single-Leg Line Hops / Lateral Line Hops", "Single Leg Line Hops and Lateral Line Hops"],
  ["RAhM1w_ae2U", "Plyometrics and jumping", "Squat Jump / Low Squat / Lunge Jumps", "Squat Jump Low Squat and Lunge Jumps"],
  ["D-wG3FB5ktk", "Plyometrics and jumping", "Squat Jumps — Athlete Demo", "Athlete Squat Jumps"],
  ["Y3FRhijfZqQ", "Athletic strength, stability and mobility", "Two-Way Shoulder Raises", "2 Way Shoulder Raises", "Two Way Shoulder Raise"],
  ["jg3WTE7ZsQ0", "Athletic strength, stability and mobility", "Ab Wheel", "Ab Wheel Exercise"],
  ["o1jOV1MwkYs", "Athletic strength, stability and mobility", "Alternating Step-Ups", "Alternating Step Up"],
  ["2ekr9G0poz4", "Athletic strength, stability and mobility", "Band Dynamic Trunk Stability Circuit", "Resistance Band Dynamic Trunk Stability Circuit"],
  ["B9FXYaApCNw", "Athletic strength, stability and mobility", "Band Face Pull with External Rotation", "Band Face Pull External Rotation", "Band Face Pull External Rotation Red Band"],
  ["oSrue_uWc1g", "Athletic strength, stability and mobility", "Banded Back Squat", "Band Back Squat", "Banded Back Squats"],
  ["x1hnkzZKdpo", "Athletic strength, stability and mobility", "Barbell Curl", "Barbell Curls", "BB Curl", "BB Curls"],
  ["SNi30hELYaY", "Athletic strength, stability and mobility", "Barbell Romanian Deadlift", "Barbell Romanian Deadlifts", "Barbell RDL", "Barbell RDLs", "BB RDL", "BB RDLs"],
  ["9ZVgOXHRl-E", "Athletic strength, stability and mobility", "Overhand Barbell Row", "Barbell Row Overhand", "Overhand Barbell Rows"],
  ["aqUDRwIABLA", "Athletic strength, stability and mobility", "Underhand Barbell Row", "Barbell Row Underhand", "Underhand Barbell Rows"],
  ["BcL3ww5Xc-U", "Athletic strength, stability and mobility", "Bench Press / Band Pull-Apart Superset", "Bench Press SS Band Pull Aparts", "Bench Press and Band Pull Apart Superset"],
  ["ZPyjj7bJEds", "Athletic strength, stability and mobility", "Dumbbell Front Squat — Athlete Demonstration", "Athlete Dumbbell Front Squat", "DB Front Squat Athlete Demo"],
  ["PjiEAUsSlnM", "Athletic strength, stability and mobility", "Front Squat / Glute Bridge with Abduction", "Front Squat and Glute Bridge with Abduction"],
  ["5eKD5VmS4hI", "Athletic strength, stability and mobility", "Glute Bridge with Abduction", "Glute Bridge Abduction", "Glute bride with abduction"],
  ["sH21WpW5lBc", "Athletic strength, stability and mobility", "Half-Kneeling Landmine Press"],
  ["UNWVVCPWHao", "Athletic strength, stability and mobility", "Heel Walks", "Heel Walk"],
  ["a9yNkxy_oRs", "Athletic strength, stability and mobility", "Hip Circle Squats", "Hip Circle Squat"],
  ["BalxO6bthl8", "Athletic strength, stability and mobility", "Incline Neutral-Grip Dumbbell Press", "Incline DB Neutral Press", "Incline Neutral Grip DB Press"],
  ["pKxuFpPtvVg", "Athletic strength, stability and mobility", "Neutral-Grip Pull-Ups", "Neutral Grip Pull Up"],
  ["GE1VB_Pxzps", "Athletic strength, stability and mobility", "Nordic Hamstring Curl", "Nordic Hamstring Curls", "Nordic Hamstrings"],
  ["KPBmzTU4fBM", "Athletic strength, stability and mobility", "Pallof Press Walkouts", "Pallof Press Walkout"],
  ["wtyfJkTvAso", "Athletic strength, stability and mobility", "Prone Cobra"],
  ["-exFbwS4zNQ", "Athletic strength, stability and mobility", "Pull-Ups — Athlete Demonstration", "Athlete Pull Ups"],
  ["JvClGA5G2K4", "Athletic strength, stability and mobility", "Reverse-Grip Triceps Extension", "Reverse Grip Tricep Extensions", "Reverse Grip Triceps Extensions"],
  ["5KpMP97JJBY", "Athletic strength, stability and mobility", "Trap Bar Deadlift / Banded Monster Walk", "Trap Bar Deadlift and Banded Monster Walk"],
  ["Lbl8NiNWTrM", "Athletic strength, stability and mobility", "Trap Bar Deadlift", "Trap Bar Deadlifts", "Hex Bar Deadlift"],
  ["WjsLpmy2ZD8", "Athletic strength, stability and mobility", "Walking Lunges — Athlete Demo", "Athlete Walking Lunges"],
  ["ty7lJNT7NDw", "Athletic strength, stability and mobility", "Wall Slides", "Wall Slide"]
];
  const sportsLookup = new Map();
  for (const [id, category, name, ...aliases] of sportsEntries) {
    for (const alias of [name, ...aliases]) {
      const key = normalize(alias);
      if (!lookup.has(key)) sportsLookup.set(key, id);
    }
  }
  // A read-only, one-row-per-demonstration view for the coach library.
  // The same source continues to power the client-side exercise name resolver.
  window.yightExerciseCatalog = Object.freeze([
    ...entries.map(([slug, name, ...aliases]) => Object.freeze({
      name, aliases: Object.freeze(aliases), category: "General exercise",
      url: "https://coachtremayne.com/exercise-videos/" + slug + ".mp4"
    })),
    ...sportsEntries.map(([id, category, name, ...aliases]) => Object.freeze({
      name, aliases: Object.freeze(aliases), category,
      url: "https://www.youtube.com/watch?v=" + id
    }))
  ]);
  window.yightExerciseVideo = name => {
    const slug = lookup.get(normalize(name));
    if (slug) return "https://coachtremayne.com/exercise-videos/" + slug + ".mp4";
    const videoId = sportsLookup.get(normalize(name));
    return videoId ? "https://www.youtube.com/watch?v=" + videoId : null;
  };
})();

