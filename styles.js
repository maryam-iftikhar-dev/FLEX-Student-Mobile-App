import { StyleSheet } from "react-native";

const chartConfig = {
  backgroundColor: "#FFFFFF",
  backgroundGradientFrom: "#FFFFFF",
  backgroundGradientTo: "#FFFFFF",
  decimalPlaces: 1,
  color: (opacity = 1) => `rgba(47, 103, 205, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(66, 84, 102, ${opacity})`,
  style: {
    borderRadius: 15,
  },
  propsForDots: {
    r: "4",
    strokeWidth: "2",
    stroke: "#2F67CD",
  },
};

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  screenContainer: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 110,
  },

  /* HEADER */

  header: {
    marginBottom: 18,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#173A63",
  },

  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#6B7280",
  },

  /* CARDS */

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D9E0E8",
    padding: 20,
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 8,
  },

  cardDescription: {
    color: "#6B7280",
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },

  /* STUDENT INFO */

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: "#EDF0F3",
  },

  infoLabel: {
    fontSize: 14,
    color: "#6B7280",
  },

  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#263238",
    maxWidth: "60%",
    textAlign: "right",
  },

  cgpaBox: {
    marginTop: 15,
    padding: 15,
    borderRadius: 14,
    backgroundColor: "#EEF4FF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cgpaLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#24476F",
  },

  cgpaValue: {
    fontSize: 25,
    fontWeight: "900",
    color: "#2F67CD",
  },

  /* CHART */

  chart: {
    borderRadius: 15,
    marginTop: 5,
    alignSelf: "center",
  },

  /* WARNINGS */

  warningBox: {
    backgroundColor: "#FFF1F1",
    borderLeftWidth: 4,
    borderLeftColor: "#D32F2F",
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
  },

  warningTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#B71C1C",
    marginBottom: 4,
  },

  warningText: {
    fontSize: 13,
    color: "#6B1B1B",
    lineHeight: 19,
  },

  /* SECTION */

  sectionTitle: {
    fontSize: 27,
    fontWeight: "800",
    color: "#173A63",
    marginBottom: 12,
  },

  /* ATTENDANCE TABLE */

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#EEF3F9",
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderRadius: 10,
  },

  tableCell: {
    flex: 1,
    fontSize: 12,
    fontWeight: "800",
    color: "#425466",
    textAlign: "center",
  },

  courseCell: {
    flex: 2.3,
    textAlign: "left",
  },

  attendanceRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  attendanceWarningRow: {
    backgroundColor: "#FFF7F7",
  },

  courseCode: {
    fontSize: 13,
    fontWeight: "800",
    color: "#243B53",
  },

  courseNameSmall: {
    fontSize: 11,
    color: "#7A869A",
    marginTop: 2,
  },

  tableValue: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
    color: "#263238",
  },

  redText: {
    color: "#D32F2F",
  },

  /* MARKS COURSE SELECTOR */

  courseButton: {
    width: 145,
    minHeight: 75,
    borderWidth: 1,
    borderColor: "#D6DDE7",
    borderRadius: 14,
    padding: 12,
    marginRight: 10,
    backgroundColor: "#FFFFFF",
  },

  courseButtonSelected: {
    backgroundColor: "#2F67CD",
    borderColor: "#2F67CD",
  },

  courseButtonCode: {
    fontSize: 13,
    fontWeight: "800",
    color: "#2F67CD",
  },

  courseButtonName: {
    marginTop: 4,
    fontSize: 11,
    color: "#64748B",
    lineHeight: 15,
  },

  courseButtonSelectedText: {
    color: "#FFFFFF",
  },

  /* MARKS SUMMARY */

  selectedCourseTitle: {
    fontSize: 23,
    fontWeight: "800",
    color: "#1F2937",
  },

  selectedCourseCode: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 3,
    marginBottom: 18,
  },

  summaryRow: {
    flexDirection: "row",
    gap: 8,
  },

  summaryBox: {
    flex: 1,
    backgroundColor: "#F7F9FC",
    borderRadius: 12,
    padding: 12,
    minHeight: 82,
    justifyContent: "center",
  },

  summaryValue: {
    fontSize: 18,
    fontWeight: "900",
    color: "#2F67CD",
  },

  summaryLabel: {
    marginTop: 5,
    fontSize: 11,
    color: "#6B7280",
    lineHeight: 15,
  },

  /* ASSESSMENT */

  assessmentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#D9E0E8",
    overflow: "hidden",
    marginBottom: 10,
  },

  assessmentHeader: {
    minHeight: 82,
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  assessmentTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#273444",
  },

  assessmentSubtitle: {
    marginTop: 5,
    fontSize: 13,
    color: "#6B7280",
  },

  expandIcon: {
    fontSize: 29,
    fontWeight: "500",
    color: "#2F67CD",
  },

  assessmentDetails: {
    backgroundColor: "#F8FAFC",
    borderTopWidth: 1,
    borderTopColor: "#E1E6EC",
    paddingHorizontal: 20,
    paddingBottom: 15,
  },

  detailHeaderRow: {
    flexDirection: "row",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#DCE2E8",
  },

  detailHeaderText: {
    fontSize: 12,
    fontWeight: "800",
    color: "#4B5563",
  },

  detailRow: {
    flexDirection: "row",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E7EC",
  },

  detailText: {
    fontSize: 14,
    color: "#263238",
  },

  detailNumber: {
    flex: 1.2,
  },

  detailWeight: {
    flex: 1.3,
    textAlign: "center",
  },

  detailObtained: {
    flex: 1.1,
    textAlign: "center",
  },

  detailTotal: {
    flex: 0.9,
    textAlign: "right",
  },

  totalRow: {
    flexDirection: "row",
    paddingVertical: 15,
    marginTop: 2,
    borderTopWidth: 2,
    borderTopColor: "#B8C2CC",
  },

  totalText: {
    fontSize: 14,
    fontWeight: "900",
    color: "#1F2937",
  },

  calculationNote: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 9,
    fontStyle: "italic",
  },

  /* TARGET PLANNER */

  plannerLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#293241",
    marginBottom: 10,
  },

  targetInputRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  targetInput: {
    width: 150,
    height: 70,
    borderWidth: 1,
    borderColor: "#D4DBE5",
    borderRadius: 15,
    paddingHorizontal: 20,
    fontSize: 24,
    fontWeight: "700",
    color: "#263238",
    backgroundColor: "#FFFFFF",
  },

  percentSymbol: {
    fontSize: 22,
    fontWeight: "700",
    color: "#263238",
    marginLeft: 10,
  },

  plannerCurrent: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 17,
    marginBottom: 14,
  },

  infoBox: {
    backgroundColor: "#EAF2FF",
    borderRadius: 15,
    padding: 18,
  },

  infoTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#243B53",
    marginBottom: 7,
  },

  requiredScore: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2F67CD",
  },

  requiredPercentage: {
    marginTop: 5,
    fontSize: 18,
    fontWeight: "800",
    color: "#243B53",
  },

  explanationText: {
    marginTop: 10,
    fontSize: 13,
    lineHeight: 19,
    color: "#52606D",
  },

  successBox: {
    backgroundColor: "#EAF7ED",
    borderRadius: 15,
    padding: 18,
  },

  successTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#216E39",
    marginBottom: 6,
  },

  successText: {
    fontSize: 13,
    lineHeight: 19,
    color: "#315B3D",
  },

  errorBox: {
    backgroundColor: "#FFF1F1",
    borderRadius: 15,
    padding: 18,
  },

  errorTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#B71C1C",
    marginBottom: 7,
  },

  errorText: {
    fontSize: 13,
    lineHeight: 19,
    color: "#6B1B1B",
    marginBottom: 4,
  },


  /* SIMPLE VIEW SWITCHING */

  viewButton: {
    backgroundColor: "#EEF4FF",
    borderWidth: 1,
    borderColor: "#D6E2F5",
    borderRadius: 14,
    padding: 16,
    marginTop: 10,
  },

  viewButtonTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#24476F",
  },

  viewButtonSubtitle: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    color: "#64748B",
  },

  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 2,
    marginBottom: 8,
  },

  backButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2F67CD",
  },

  targetInputError: {
    borderColor: "#D32F2F",
    backgroundColor: "#FFF8F8",
  },

  targetErrorText: {
    marginTop: 7,
    fontSize: 12,
    lineHeight: 18,
    color: "#B71C1C",
  },

});
export { styles, chartConfig };