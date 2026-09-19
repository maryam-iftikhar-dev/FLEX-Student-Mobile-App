const STUDENT = {
  name: "Maryam Iftikhar",
  rollNo: "23I-3046",
  program: "BS Software Engineering",
  section: "BSE-233A",
  campus: "Islamabad",
  blood: "O+",
  cgpa: "3.92",
};

/* =========================================================
   COURSE DATA
   Each category = 15 absolute marks.
   Four categories = 60 completed absolute marks.
   Remaining overall assessment = 40.
========================================================= */

const COURSES = [
  {
    code: "AI2002",
    name: "Artificial Intelligence",
    attendance: 90,

    assessments: {
      Assignment: [
        { no: 1, obtained: 9, total: 10 },
        { no: 2, obtained: 8, total: 10 },
        { no: 3, obtained: 10, total: 10 },
      ],

      Quiz: [
        { no: 1, obtained: 9, total: 10 },
        { no: 2, obtained: 8, total: 10 },
        { no: 3, obtained: 10, total: 10 },
      ],

      "Sessional-I": [
        { no: 1, obtained: 43, total: 50 },
      ],

      "Sessional-II": [
        { no: 1, obtained: 44, total: 50 },
      ],
    },
  },

  {
    code: "CS3002",
    name: "Information Security",
    attendance: 76,

    assessments: {
      Assignment: [
        { no: 1, obtained: 9, total: 10 },
        { no: 2, obtained: 9, total: 10 },
        { no: 3, obtained: 8, total: 10 },
      ],

      Quiz: [
        { no: 1, obtained: 8, total: 10 },
        { no: 2, obtained: 9, total: 10 },
        { no: 3, obtained: 8, total: 10 },
      ],

      "Sessional-I": [
        { no: 1, obtained: 40, total: 50 },
      ],

      "Sessional-II": [
        { no: 1, obtained: 42, total: 50 },
      ],
    },
  },

  {
    code: "CS3006",
    name: "Software Engineering",
    attendance: 88,

    assessments: {
      Assignment: [
        { no: 1, obtained: 9, total: 10 },
        { no: 2, obtained: 9, total: 10 },
        { no: 3, obtained: 10, total: 10 },
      ],

      Quiz: [
        { no: 1, obtained: 9, total: 10 },
        { no: 2, obtained: 9, total: 10 },
        { no: 3, obtained: 9, total: 10 },
      ],

      "Sessional-I": [
        { no: 1, obtained: 44, total: 50 },
      ],

      "Sessional-II": [
        { no: 1, obtained: 45, total: 50 },
      ],
    },
  },

  {
    code: "CS4039",
    name: "Computer Networks",
    attendance: 82,

    assessments: {
      Assignment: [
        { no: 1, obtained: 8, total: 10 },
        { no: 2, obtained: 9, total: 10 },
        { no: 3, obtained: 9, total: 10 },
      ],

      Quiz: [
        { no: 1, obtained: 8, total: 10 },
        { no: 2, obtained: 8, total: 10 },
        { no: 3, obtained: 9, total: 10 },
      ],

      "Sessional-I": [
        { no: 1, obtained: 41, total: 50 },
      ],

      "Sessional-II": [
        { no: 1, obtained: 43, total: 50 },
      ],
    },
  },

  {
    code: "SE4091",
    name: "Process Mining & Simulation",
    attendance: 91,

    assessments: {
      Assignment: [
        { no: 1, obtained: 10, total: 10 },
        { no: 2, obtained: 9, total: 10 },
        { no: 3, obtained: 10, total: 10 },
      ],

      Quiz: [
        { no: 1, obtained: 10, total: 10 },
        { no: 2, obtained: 9, total: 10 },
        { no: 3, obtained: 10, total: 10 },
      ],

      "Sessional-I": [
        { no: 1, obtained: 45, total: 50 },
      ],

      "Sessional-II": [
        { no: 1, obtained: 46, total: 50 },
      ],
    },
  },
];

/* =========================================================
   CONSTANTS
========================================================= */

const CATEGORY_WEIGHT = 15;
const COMPLETED_WEIGHT = 60;
const REMAINING_WEIGHT = 40;

/* =========================================================
   GRADE SYSTEM
========================================================= */

function getGrade(percent) {
  if (percent >= 90) return "A+";
  if (percent >= 86) return "A-";
  if (percent >= 82) return "A";
  if (percent >= 78) return "B+";
  if (percent >= 74) return "B";
  if (percent >= 70) return "B-";
  if (percent >= 66) return "C+";
  if (percent >= 62) return "C";
  if (percent >= 58) return "D+";
  if (percent >= 54) return "D";
  return "F";
}

/* =========================================================
   CALCULATIONS
========================================================= */

function calculateCategory(items) {
  if (!items || items.length === 0) {
    return {
      completed: false,
      absolute: 0,
      percentage: 0,
    };
  }

  const itemWeight = CATEGORY_WEIGHT / items.length;

  let absolute = 0;

  items.forEach((item) => {
    const ratio = item.obtained / item.total;
    absolute += ratio * itemWeight;
  });

  return {
    completed: true,
    absolute,
    percentage: (absolute / CATEGORY_WEIGHT) * 100,
  };
}

function calculateCourse(course) {
  let currentScore = 0;

  Object.values(course.assessments).forEach((items) => {
    const result = calculateCategory(items);

    if (result.completed) {
      currentScore += result.absolute;
    }
  });

  /*
   * The four displayed assessment categories represent
   * the completed 60 absolute marks.
   *
   * Remaining overall assessment weight = 40.
   */
  const currentPercent =
    (currentScore / COMPLETED_WEIGHT) * 100;

  return {
    currentScore,
    completedWeight: COMPLETED_WEIGHT,
    remainingWeight: REMAINING_WEIGHT,
    currentPercent,
    grade: getGrade(currentPercent),
  };
}


export {
  STUDENT,
  COURSES,
  CATEGORY_WEIGHT,
  COMPLETED_WEIGHT,
  REMAINING_WEIGHT,
  getGrade,
  calculateCategory,
  calculateCourse,
};
