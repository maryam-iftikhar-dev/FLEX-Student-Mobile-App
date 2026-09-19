import React, { useMemo, useState } from "react";

import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  StatusBar,
} from "react-native";

import { BarChart, LineChart } from "react-native-chart-kit";

import {
  STUDENT,
  COURSES,
  CATEGORY_WEIGHT,
  COMPLETED_WEIGHT,
  REMAINING_WEIGHT,
  calculateCourse,
} from "./data";

import { styles, chartConfig } from "./styles";

const SCREEN_WIDTH = Dimensions.get("window").width;

/* =========================================================
   COMMON COMPONENTS
========================================================= */

function Header({ title, subtitle }) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>{title}</Text>
      {subtitle ? (
        <Text style={styles.headerSubtitle}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

function BackButton({ onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={styles.backButton}
    >
      <Text style={styles.backButtonText}>← Back to Dashboard</Text>
    </TouchableOpacity>
  );
}

/* =========================================================
   HOME SCREEN
========================================================= */

function HomeScreen({ onOpenAttendance, onOpenMarks }) {
  const attendanceData = COURSES.map((course) => ({
    name: course.code,
    attendance: course.attendance,
  }));

  // Second chart: current academic performance across courses.
  const performanceData = COURSES.map((course) => ({
    name: course.code,
    percentage: Number(
      calculateCourse(course).currentScore.toFixed(1)
    ),
  }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Header
          title="Student Dashboard"
          subtitle="FLEX Student Portal"
        />

        {/* STUDENT INFORMATION */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Student Information</Text>

          <InfoRow label="Name" value={STUDENT.name} />
          <InfoRow label="Roll No." value={STUDENT.rollNo} />
          <InfoRow label="Program" value={STUDENT.program} />
          <InfoRow label="Section" value={STUDENT.section} />
          <InfoRow label="Campus" value={STUDENT.campus} />
          <InfoRow label="Blood Group" value={STUDENT.blood} />

          <View style={styles.cgpaBox}>
            <Text style={styles.cgpaLabel}>CGPA</Text>
            <Text style={styles.cgpaValue}>{STUDENT.cgpa}</Text>
          </View>
        </View>

        {/* SIMPLE VIEW SWITCHING */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Student Portal</Text>
          <Text style={styles.cardDescription}>
            Select a section to view your attendance or assessment marks.
          </Text>

          <TouchableOpacity
            style={styles.viewButton}
            onPress={onOpenAttendance}
            activeOpacity={0.8}
          >
            <Text style={styles.viewButtonTitle}>Attendance</Text>
            <Text style={styles.viewButtonSubtitle}>
              View course-wise attendance and warnings
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.viewButton}
            onPress={onOpenMarks}
            activeOpacity={0.8}
          >
            <Text style={styles.viewButtonTitle}>Marks</Text>
            <Text style={styles.viewButtonSubtitle}>
              View assessments and target grade planner
            </Text>
          </TouchableOpacity>
        </View>

        {/* ATTENDANCE BAR CHART */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Course Attendance</Text>

          <Text style={styles.cardDescription}>
            Courses below 80% are highlighted as an attendance concern.
          </Text>

          <BarChart
            data={{
              labels: attendanceData.map((item) => item.name),
              datasets: [
                {
                  data: attendanceData.map((item) => item.attendance),
                },
              ],
            }}
            width={SCREEN_WIDTH - 56}
            height={240}
            fromZero
            yAxisSuffix="%"
            chartConfig={chartConfig}
            showValuesOnTopOfBars
            withInnerLines
            verticalLabelRotation={0}
            style={styles.chart}
          />

          {COURSES.filter((course) => course.attendance < 80).map((course) => (
            <View key={course.code} style={styles.warningBox}>
              <Text style={styles.warningTitle}>Attendance Warning</Text>
              <Text style={styles.warningText}>
                {course.name} ({course.code}) is below 80% attendance (
                {course.attendance}%).
              </Text>
            </View>
          ))}
        </View>

        {/* MEANINGFUL SECOND CHART */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Current Academic Performance</Text>

          <Text style={styles.cardDescription}>
            Current weighted performance based on the completed absolute marks.
          </Text>

          <LineChart
            data={{
              labels: performanceData.map((item) => item.name),
              datasets: [
                {
                  data: performanceData.map((item) => item.percentage),
                },
              ],
            }}
            width={Dimensions.get("window").width - 48}
            height={220}
            yAxisSuffix="%"
            yAxisInterval={1}
            fromZero={true}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   ATTENDANCE SCREEN
========================================================= */

function AttendanceScreen({ onBack }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <BackButton onPress={onBack} />

        <Header
          title="Attendance"
          subtitle="Course-wise attendance"
        />

        <View style={styles.card}>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableCell, styles.courseCell]}>Course</Text>
            <Text style={styles.tableCell}>Present</Text>
            <Text style={styles.tableCell}>Total</Text>
            <Text style={styles.tableCell}>%</Text>
          </View>

          {COURSES.map((course) => {
            const totalClasses = 10;
            const presentClasses = Math.round(
              (course.attendance / 100) * totalClasses
            );
            const below80 = course.attendance < 80;

            return (
              <View
                key={course.code}
                style={[
                  styles.attendanceRow,
                  below80 && styles.attendanceWarningRow,
                ]}
              >
                <View style={styles.courseCell}>
                  <Text style={styles.courseCode}>{course.code}</Text>
                  <Text style={styles.courseNameSmall}>{course.name}</Text>
                </View>

                <Text style={styles.tableValue}>{presentClasses}</Text>
                <Text style={styles.tableValue}>{totalClasses}</Text>

                <Text
                  style={[
                    styles.tableValue,
                    below80 && styles.redText,
                  ]}
                >
                  {course.attendance}%
                </Text>
              </View>
            );
          })}
        </View>

        {COURSES.filter((course) => course.attendance < 80).map((course) => (
          <View key={course.code} style={styles.warningBox}>
            <Text style={styles.warningTitle}>Attendance Warning</Text>
            <Text style={styles.warningText}>
              {course.name} is below the required 80% attendance.
            </Text>
          </View>
        ))}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   MARKS SCREEN
========================================================= */

function MarksScreen({ onBack }) {
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0]);

  const [expanded, setExpanded] = useState({
    Assignment: true,
    Quiz: false,
    "Sessional-I": false,
    "Sessional-II": false,
  });

  const [target, setTarget] = useState("86");
  const [targetError, setTargetError] = useState("");

  const courseResult = useMemo(
    () => calculateCourse(selectedCourse),
    [selectedCourse]
  );

  function toggleCategory(category) {
    setExpanded((previous) => ({
      ...previous,
      [category]: !previous[category],
    }));
  }

  const targetNumber = target === "" ? 0 : Number(target);

  const requiredFromRemaining =
    targetNumber - courseResult.currentScore;

  const requiredPercentage =
    (requiredFromRemaining / REMAINING_WEIGHT) * 100;

  const validTarget =
    target !== "" &&
    Number.isFinite(targetNumber) &&
    targetNumber >= 0 &&
    targetNumber <= 100;

  const alreadyAchieved =
    validTarget && requiredFromRemaining <= 0;

  const achievable =
    validTarget &&
    requiredFromRemaining >= 0 &&
    requiredFromRemaining <= REMAINING_WEIGHT;

  function handleTargetChange(value) {
    // Keep only numbers and one decimal point.
    const cleaned = value
      .replace(/[^0-9.]/g, "")
      .replace(/(\..*)\./g, "$1");

    setTarget(cleaned);

    if (cleaned === "") {
      setTargetError("Please enter a target percentage from 0 to 100.");
      return;
    }

    const number = Number(cleaned);

    if (!Number.isFinite(number) || number < 0 || number > 100) {
      setTargetError("Target percentage must be between 0 and 100.");
    } else {
      setTargetError("");
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <BackButton onPress={onBack} />

        <Header
          title="Marks"
          subtitle="Assessment details"
        />

        {/* COURSE SELECTOR */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Select Course</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {COURSES.map((course) => {
              const selected = course.code === selectedCourse.code;

              return (
                <TouchableOpacity
                  key={course.code}
                  onPress={() => {
                    setSelectedCourse(course);
                    setExpanded({
                      Assignment: true,
                      Quiz: false,
                      "Sessional-I": false,
                      "Sessional-II": false,
                    });
                  }}
                  style={[
                    styles.courseButton,
                    selected && styles.courseButtonSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.courseButtonCode,
                      selected && styles.courseButtonSelectedText,
                    ]}
                  >
                    {course.code}
                  </Text>

                  <Text
                    style={[
                      styles.courseButtonName,
                      selected && styles.courseButtonSelectedText,
                    ]}
                  >
                    {course.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* SUMMARY */}
        <View style={styles.card}>
          <Text style={styles.selectedCourseTitle}>
            {selectedCourse.name}
          </Text>

          <Text style={styles.selectedCourseCode}>
            {selectedCourse.code}
          </Text>

          <View style={styles.summaryRow}>
            <SummaryBox
              value={`${courseResult.currentScore.toFixed(1)} / 60`}
              label="Current weighted score"
            />

            <SummaryBox
              value={`${REMAINING_WEIGHT}`}
              label="Remaining weight"
            />

            <SummaryBox
              value={courseResult.grade}
              label="Current grade"
            />
          </View>
        </View>

        {/* ASSESSMENTS */}
        <Text style={styles.sectionTitle}>Assessments</Text>

        {Object.keys(selectedCourse.assessments).map((category) => (
          <AssessmentCard
            key={category}
            category={category}
            items={selectedCourse.assessments[category]}
            expanded={expanded[category]}
            onPress={() => toggleCategory(category)}
          />
        ))}

        {/* TARGET PLANNER */}
        <Text style={styles.sectionTitle}>Target Grade Planner</Text>

        <View style={styles.card}>
          <Text style={styles.plannerLabel}>
            Target overall percentage
          </Text>

          <View style={styles.targetInputRow}>
            <TextInput
              value={target}
              onChangeText={handleTargetChange}
              keyboardType="decimal-pad"
              style={[
                styles.targetInput,
                targetError && styles.targetInputError,
              ]}
              placeholder="86"
              placeholderTextColor="#9AA3AF"
              maxLength={5}
            />

            <Text style={styles.percentSymbol}>%</Text>
          </View>

          {targetError ? (
            <Text style={styles.targetErrorText}>{targetError}</Text>
          ) : null}

          <Text style={styles.plannerCurrent}>
            Current: {courseResult.currentScore.toFixed(1)}/60 • Remaining: 40
          </Text>

          {!validTarget ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorTitle}>Invalid target</Text>
              <Text style={styles.errorText}>
                Enter a percentage between 0 and 100 to calculate the required
                marks from the remaining 40.
              </Text>
            </View>
          ) : alreadyAchieved ? (
            <View style={styles.successBox}>
              <Text style={styles.successTitle}>
                Target already achieved
              </Text>

              <Text style={styles.successText}>
                Your current score is {courseResult.currentScore.toFixed(1)}/60,
                which already meets the selected target.
              </Text>
            </View>
          ) : achievable ? (
            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>
                Required from Remaining
              </Text>

              <Text style={styles.requiredScore}>
                {requiredFromRemaining.toFixed(1)} / 40
              </Text>

              <Text style={styles.requiredPercentage}>
                {requiredPercentage.toFixed(1)}% required
              </Text>

              <Text style={styles.explanationText}>
                You need approximately {requiredFromRemaining.toFixed(1)}
                {" "}absolute marks from the remaining 40.
              </Text>
            </View>
          ) : (
            <View style={styles.errorBox}>
              <Text style={styles.errorTitle}>
                Target is not achievable
              </Text>

              <Text style={styles.errorText}>
                You would need {requiredFromRemaining.toFixed(1)}/40 from the
                remaining assessment weight.
              </Text>

              <Text style={styles.errorText}>
                The maximum possible from the remaining assessment is 40/40.
              </Text>
            </View>
          )}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   ASSESSMENT CARD
========================================================= */

function AssessmentCard({
  category,
  items,
  expanded,
  onPress,
}) {
  const itemWeight = CATEGORY_WEIGHT / items.length;

  let categoryAbsolute = 0;

  items.forEach((item) => {
    categoryAbsolute +=
      (item.obtained / item.total) * itemWeight;
  });

  return (
    <View style={styles.assessmentCard}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={styles.assessmentHeader}
      >
        <View>
          <Text style={styles.assessmentTitle}>{category}</Text>

          <Text style={styles.assessmentSubtitle}>
            {CATEGORY_WEIGHT.toFixed(2)} absolute • {categoryAbsolute.toFixed(2)} completed
          </Text>
        </View>

        <Text style={styles.expandIcon}>
          {expanded ? "⌃" : "⌄"}
        </Text>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.assessmentDetails}>
          <View style={styles.detailHeaderRow}>
            <Text
              style={[styles.detailHeaderText, styles.detailNumber]}
            >
              {category} #
            </Text>

            <Text
              style={[styles.detailHeaderText, styles.detailWeight]}
            >
              Weightage
            </Text>

            <Text
              style={[styles.detailHeaderText, styles.detailObtained]}
            >
              Obtained
            </Text>

            <Text
              style={[styles.detailHeaderText, styles.detailTotal]}
            >
              Total
            </Text>
          </View>

          {items.map((item) => {
            const absolute =
              (item.obtained / item.total) * itemWeight;

            return (
              <View key={item.no} style={styles.detailRow}>
                <Text
                  style={[styles.detailText, styles.detailNumber]}
                >
                  {item.no}
                </Text>

                <Text
                  style={[styles.detailText, styles.detailWeight]}
                >
                  {itemWeight.toFixed(2)}
                </Text>

                <Text
                  style={[styles.detailText, styles.detailObtained]}
                >
                  {item.obtained}
                </Text>

                <Text
                  style={[styles.detailText, styles.detailTotal]}
                >
                  {item.total}
                </Text>
              </View>
            );
          })}

          <View style={styles.totalRow}>
            <Text
              style={[styles.totalText, styles.detailNumber]}
            >
              Total
            </Text>

            <Text
              style={[styles.totalText, styles.detailWeight]}
            >
              {CATEGORY_WEIGHT.toFixed(2)}
            </Text>

            <Text
              style={[styles.totalText, styles.detailObtained]}
            >
              {categoryAbsolute.toFixed(2)}
            </Text>

            <Text
              style={[styles.totalText, styles.detailTotal]}
            >
              {CATEGORY_WEIGHT.toFixed(2)}
            </Text>
          </View>

          <Text style={styles.calculationNote}>
            Each item shares the category&apos;s 15 absolute weight equally.
          </Text>
        </View>
      )}
    </View>
  );
}

/* =========================================================
   SMALL COMPONENTS
========================================================= */

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function SummaryBox({ value, label }) {
  return (
    <View style={styles.summaryBox}>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

/* =========================================================
   MAIN APP
========================================================= */

export default function App() {
  const [activeView, setActiveView] = useState("Home");

  if (activeView === "Attendance") {
    return <AttendanceScreen onBack={() => setActiveView("Home")} />;
  }

  if (activeView === "Marks") {
    return <MarksScreen onBack={() => setActiveView("Home")} />;
  }

  return (
    <View style={styles.appContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FB" />
      <View style={styles.screenContainer}>
        <HomeScreen
          onOpenAttendance={() => setActiveView("Attendance")}
          onOpenMarks={() => setActiveView("Marks")}
        />
      </View>
    </View>
  );
}
