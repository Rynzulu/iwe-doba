const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./LiveVideoLessonsModule-B1yHZWtw.js","./rolldown-runtime-CEgmsyvS.js","./pdfGenerator-CODnLYlf.js","./index-BhjAq4Zo.js","./index-CAbgrwn5.css","./DisciplineManagementModule-CUoZD-jk.js","./check-C11iG_1b.js","./copy-DcvxT1q6.js","./download-LT1gnEZ4.js","./layers-Dtd3UrFp.js","./refresh-cw-D1IeP_9B.js","./sparkles-xvMyqKsm.js","./utensils-crossed-Dw_w1U8Y.js","./PrintableReportCardModal-CV4uGEM6.js","./mic-off-DDXTxLu-.js","./square-238wJPVY.js"])))=>i.map(i=>d[i]);
import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { t as Bed } from "./bed-zfFr8T_i.js";
import { D as Clock, a as MODULE_ACCENT_STYLES, c as JollyPhonicsReadingModule, d as TimetableManagementModule, i as NoticeBoardModule, l as ZambiaCurriculumHubModule, n as CommunicationCollaborationModule, o as ModuleShell, r as SchoolCalendarModule, s as LearningMaterialsModule, t as DisciplineManagementModule, u as SyllabusFocusModule } from "./DisciplineManagementModule-CUoZD-jk.js";
import { t as Bus } from "./bus-Dz7T0jPz.js";
import { t as Receipt } from "./receipt-DEI4kJNH.js";
import { n as RecordPaymentModal, t as PrintableFeeReceiptModal } from "./PrintableFeeReceiptModal-D9ybvgMf.js";
import { B as BookOpen, Ct as getReportColumnDisplayCell, E as FileText, F as ChevronRight, H as Banknote, J as apiClient, K as useAuth, L as Calendar, M as CreditCard, N as CircleCheck, O as Eye, Pt as require_react, R as CalendarCheck, S as Library, Tt as getReportTableColumnWidths, U as Award, V as Bell, W as ArrowRight, X as dbStore, _ as MessageSquare, a as Video, f as Send, g as Printer, h as RotateCcw, i as X, k as EyeOff, l as Target, n as lazyWithRetry, o as Users, q as require_jsx_runtime, r as getDailyBibleVerse, t as __vitePreload, w as KeyRound, wt as getReportColumnTotalIndex, x as Lock, y as Mail } from "./index-BhjAq4Zo.js";
import { PrintableReportCardModal, f as LockOpen, l as ShieldAlert } from "./PrintableReportCardModal-CV4uGEM6.js";
//#region src/components/parent/ParentDashboard.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var LiveVideoLessonsModule = lazyWithRetry(() => __vitePreload(() => import("./LiveVideoLessonsModule-B1yHZWtw.js").then((m) => ({ default: m.LiveVideoLessonsModule })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]), import.meta.url));
var PARENT_COMM_MODULES = [
	"internal_messaging",
	"parent_communication",
	"news_management",
	"discussion_groups",
	"polls",
	"reminders",
	"documents",
	"tasks"
];
var ParentDashboard = ({ initialTab, navSeq }) => {
	const { parentChildren, selectedChildId, setSelectedChildId, currentUser, canSwitchRole } = useAuth();
	const canViewGrades = dbStore.isUserAuthorized(currentUser, "can_view_grades");
	const canViewAttendance = dbStore.isUserAuthorized(currentUser, "can_view_attendance");
	const canViewFees = dbStore.isUserAuthorized(currentUser, "can_view_fees");
	const canViewMaterials = dbStore.isUserAuthorized(currentUser, "can_view_materials");
	const canPrintReports = dbStore.isUserAuthorized(currentUser, "can_print_reports");
	const resolveInitialModule = (tab) => {
		if (!tab || tab === "overview") return canViewGrades ? "overview" : canViewFees ? "fees" : "academics";
		if (tab === "academics" || tab === "syllabus_focus" || tab === "moe_zambia" || tab === "phonics" || tab === "grades" && canViewGrades || tab === "materials" && canViewMaterials) return "academics";
		if (tab === "fees" && canViewFees) return "fees";
		if (tab === "schedule" || tab === "calendar" || tab === "child_services" || tab === "timetable" || tab === "discipline" || tab === "attendance" && canViewAttendance) return "schedule";
		if (tab === "live_lessons" || tab === "whiteboard") return "live_lessons";
		if (tab === "alerts" || tab === "notices" || tab === "communication" || PARENT_COMM_MODULES.includes(tab)) return "communication";
		return canViewGrades ? "overview" : "academics";
	};
	const [activeModule, setActiveModule] = (0, import_react.useState)(() => resolveInitialModule(initialTab));
	const [academicsSubTab, setAcademicsSubTab] = (0, import_react.useState)(() => {
		if (initialTab === "syllabus_focus") return "syllabus_focus";
		if (initialTab === "moe_zambia") return "moe_zambia";
		if (initialTab === "phonics") return "phonics";
		if (initialTab === "materials" && canViewMaterials) return "materials";
		return canViewGrades ? "grades" : "syllabus_focus";
	});
	const [scheduleSubTab, setScheduleSubTab] = (0, import_react.useState)(() => {
		if (initialTab === "calendar") return "calendar";
		if (initialTab === "child_services" || initialTab === "timetable" || initialTab === "discipline") return "child_services";
		return canViewAttendance ? "attendance" : "child_services";
	});
	const [commSubTab, setCommSubTab] = (0, import_react.useState)(() => {
		if (initialTab === "alerts") return "alerts";
		if (initialTab === "communication" || initialTab && PARENT_COMM_MODULES.includes(initialTab)) return "comm_suite";
		return "notices";
	});
	const [commSubModule, setCommSubModule] = (0, import_react.useState)(() => initialTab && PARENT_COMM_MODULES.includes(initialTab) ? initialTab : "parent_communication");
	const navigateParentTab = (tabKey) => {
		const mod = resolveInitialModule(tabKey);
		setActiveModule(mod);
		if (tabKey === "grades" && canViewGrades) setAcademicsSubTab("grades");
		else if (tabKey === "syllabus_focus") setAcademicsSubTab("syllabus_focus");
		else if (tabKey === "moe_zambia") setAcademicsSubTab("moe_zambia");
		else if (tabKey === "phonics") setAcademicsSubTab("phonics");
		else if (tabKey === "materials" && canViewMaterials) setAcademicsSubTab("materials");
		else if (tabKey === "attendance" && canViewAttendance) setScheduleSubTab("attendance");
		else if (tabKey === "child_services" || tabKey === "timetable" || tabKey === "discipline") setScheduleSubTab("child_services");
		else if (tabKey === "calendar") setScheduleSubTab("calendar");
		else if (tabKey === "alerts") setCommSubTab("alerts");
		else if (tabKey === "notices") setCommSubTab("notices");
		else if (tabKey === "communication" || PARENT_COMM_MODULES.includes(tabKey)) {
			if (PARENT_COMM_MODULES.includes(tabKey)) setCommSubModule(tabKey);
			setCommSubTab("comm_suite");
		}
	};
	const [, setStoreTick] = (0, import_react.useState)(0);
	const lastActiveTermRef = import_react.useRef(dbStore.getCurrentTerm());
	import_react.useEffect(() => {
		return dbStore.subscribe(() => {
			setStoreTick((t) => t + 1);
			const active = dbStore.getCurrentTerm();
			if (active !== lastActiveTermRef.current) {
				const prevActive = lastActiveTermRef.current;
				lastActiveTermRef.current = active;
				setSelectedTerm((curr) => curr === prevActive ? active : curr);
			}
		});
	}, []);
	import_react.useEffect(() => {
		if (initialTab) navigateParentTab(initialTab);
	}, [initialTab, navSeq]);
	const allStudents = dbStore.getStudents();
	const childrenList = parentChildren.length > 0 ? parentChildren : canSwitchRole ? allStudents : [];
	const activeStudentId = selectedChildId || childrenList[0]?.student_id || 1;
	const currentChild = childrenList.find((c) => c.student_id === activeStudentId) || childrenList[0];
	const availableTerms = dbStore.getAvailableTerms();
	const [selectedTerm, setSelectedTerm] = (0, import_react.useState)(() => dbStore.getCurrentTerm());
	const [feeTermFilter, setFeeTermFilter] = (0, import_react.useState)("all");
	const [showReportCardModal, setShowReportCardModal] = (0, import_react.useState)(false);
	const [selectedFeeForReceipt, setSelectedFeeForReceipt] = (0, import_react.useState)(null);
	const [selectedFeeForPayment, setSelectedFeeForPayment] = (0, import_react.useState)(null);
	const [showPasswordResetModal, setShowPasswordResetModal] = (0, import_react.useState)(false);
	const [resetTargetScope, setResetTargetScope] = (0, import_react.useState)("student_direct");
	const [newChildPassword, setNewChildPassword] = (0, import_react.useState)("");
	const [confirmChildPassword, setConfirmChildPassword] = (0, import_react.useState)("");
	const [showChildPwd, setShowChildPwd] = (0, import_react.useState)(false);
	const [adminResetReason, setAdminResetReason] = (0, import_react.useState)("");
	const [isSubmittingReset, setIsSubmittingReset] = (0, import_react.useState)(false);
	const [resetFeedback, setResetFeedback] = (0, import_react.useState)(null);
	const resultLock = dbStore.getResultLock(selectedTerm);
	const childLockInfo = currentChild ? dbStore.isResultLockedForStudent(currentChild.student_id, selectedTerm) : {
		locked: resultLock.locked_for_learners,
		reason: resultLock.locked_reason || "",
		scope: "term"
	};
	const isLockedForParent = childLockInfo.locked;
	const parentLockReasonText = childLockInfo.reason || resultLock.locked_reason || `Examination results for ${selectedTerm} are only visible once authorized and released by the Headteacher or Administrator.`;
	const dailyVerseData = getDailyBibleVerse();
	if (!currentChild) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-white rounded-xl border border-slate-200 p-12 text-center max-w-lg mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-12 h-12 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-6 h-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-base font-bold text-slate-900",
				children: "No Student Records Found"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 mt-1.5 leading-relaxed",
				children: "There are currently no active students enrolled in the school registry."
			})
		]
	});
	const childReport = dbStore.getOfficialScholasticReport(currentChild.student_id, selectedTerm);
	const reportLayout = dbStore.getReportCardLayout(currentChild.class_id);
	const attendanceData = dbStore.getStudentAttendanceHistory(currentChild.student_id);
	const childFees = dbStore.getFees({ studentId: currentChild.student_id });
	const totalFeeBilled = childFees.reduce((a, f) => a + (Number(f.total_amount) || 0), 0);
	const totalFeePaid = childFees.reduce((a, f) => a + (Number(f.paid_amount) || 0), 0);
	const feeBalance = Math.max(0, totalFeeBilled - totalFeePaid);
	const linkedStudentIds = childrenList.map((c) => c.student_id);
	const allowedClassIds = Array.from(new Set(childrenList.map((c) => c.class_id).filter((id) => Boolean(id))));
	const parentVisibleNotices = dbStore.getNotices({
		role: "parent",
		parentUserId: currentUser?.id ?? null,
		studentIds: linkedStudentIds,
		classIds: allowedClassIds,
		classId: currentChild.class_id || void 0
	});
	const directParentNotices = parentVisibleNotices.filter((n) => n.target_type === "parent");
	const hasAnyFamilyBalance = childrenList.some((c) => dbStore.getFees({ studentId: c.student_id }).some((f) => (Number(f.total_amount) || 0) - (Number(f.paid_amount) || 0) > .01));
	const parentSmsAlerts = dbStore.getSmsCampaigns().filter((c) => {
		if (c.audience_scope === "everyone" || c.audience_scope === "parents") return true;
		if (c.audience_scope === "class" && c.target_class_id && allowedClassIds.includes(Number(c.target_class_id))) return true;
		if (c.audience_scope === "defaulters" && hasAnyFamilyBalance) return true;
		return false;
	});
	const parentEmailAlerts = dbStore.getEmailAlerts().filter((a) => {
		if (a.audience_scope === "everyone" || a.audience_scope === "parents") return true;
		if (a.audience_scope === "class" && a.target_class_id && allowedClassIds.includes(Number(a.target_class_id))) return true;
		if (a.audience_scope === "defaulters" && hasAnyFamilyBalance) return true;
		return false;
	});
	const totalAlertsCount = parentSmsAlerts.length + parentEmailAlerts.length + directParentNotices.length;
	const liveParentMeetings = dbStore.getLiveLessons(currentChild.class_id || void 0, {
		viewerRole: "parent",
		parentClassIds: allowedClassIds
	}).filter((m) => m.status === "live");
	const jpOpen = Boolean(dbStore.getStudentJollyPhonicsPlan(currentChild.student_id)?.unlocked);
	const isChildLinkedToParent = Boolean(currentUser && currentChild.parent_id && Number(currentChild.parent_id) === Number(currentUser.id));
	const handleOpenPasswordResetModal = (mode = "student_direct") => {
		setResetTargetScope(mode === "student_direct" && !isChildLinkedToParent ? "admin_self" : mode);
		setNewChildPassword("");
		setConfirmChildPassword("");
		setAdminResetReason("");
		setResetFeedback(null);
		setShowChildPwd(false);
		setShowPasswordResetModal(true);
	};
	const handlePasswordResetSubmit = async (e) => {
		e.preventDefault();
		setResetFeedback(null);
		if (resetTargetScope === "student_direct") {
			if (!isChildLinkedToParent || !currentUser) {
				setResetFeedback({
					type: "error",
					text: "You can only directly reset passwords for pupils linked to your parent account."
				});
				return;
			}
			if (newChildPassword.trim().length < 6) {
				setResetFeedback({
					type: "error",
					text: "Password must be at least 6 characters long."
				});
				return;
			}
			if (newChildPassword !== confirmChildPassword) {
				setResetFeedback({
					type: "error",
					text: "Passwords do not match."
				});
				return;
			}
			setIsSubmittingReset(true);
			const apiRes = await apiClient.parentResetChildPassword(currentChild.student_id, newChildPassword.trim());
			if (apiRes.reachable && !apiRes.success) {
				setIsSubmittingReset(false);
				setResetFeedback({
					type: "error",
					text: apiRes.message
				});
				return;
			}
			const localRes = dbStore.parentResetChildPasswordLocal(currentUser.id, currentChild.student_id, newChildPassword.trim());
			setIsSubmittingReset(false);
			if (!localRes.success && !apiRes.success) {
				setResetFeedback({
					type: "error",
					text: localRes.message
				});
				return;
			}
			setResetFeedback({
				type: "success",
				text: apiRes.success ? apiRes.message : `Password updated for ${currentChild.first_name} ${currentChild.last_name}.`
			});
			setNewChildPassword("");
			setConfirmChildPassword("");
			return;
		}
		const scope = resetTargetScope === "admin_student" ? "student" : "self";
		if (scope === "student" && !isChildLinkedToParent) {
			setResetFeedback({
				type: "error",
				text: "Please select a child linked to your account or request a reset for yourself."
			});
			return;
		}
		setIsSubmittingReset(true);
		const apiRes = await apiClient.parentRequestAdminReset({
			target_scope: scope,
			student_id: scope === "student" ? currentChild.student_id : void 0,
			reason: adminResetReason.trim() || void 0
		});
		if (!apiRes.reachable) {
			const targetUserId = scope === "student" ? currentChild.user_id : currentUser?.id;
			const targetUser = targetUserId ? dbStore.getUsers().find((u) => Number(u.id) === Number(targetUserId)) : currentUser;
			const localRes = dbStore.submitLocalPasswordResetRequest({
				identifier: targetUser?.username || currentChild.admission_no || currentUser?.username || "parent",
				source: "parent_portal",
				reason: adminResetReason.trim() || (scope === "student" ? `Guardian requested password reset for ${currentChild.first_name} ${currentChild.last_name}` : "Guardian requested own password reset"),
				requestedByUserId: currentUser?.id,
				requestedByName: currentUser?.privileges?.full_name || currentUser?.username,
				targetStudentId: scope === "student" ? currentChild.student_id : void 0
			});
			setIsSubmittingReset(false);
			setResetFeedback({
				type: localRes.success ? "success" : "error",
				text: localRes.message
			});
			return;
		}
		if (apiRes.success && apiRes.request) {
			const targetUser = scope === "student" && currentChild.user_id ? dbStore.getUsers().find((u) => Number(u.id) === Number(currentChild.user_id)) : currentUser;
			dbStore.submitLocalPasswordResetRequest({
				identifier: targetUser?.username || currentUser?.username || "parent",
				source: "parent_portal",
				reason: adminResetReason.trim() || void 0,
				requestedByUserId: currentUser?.id,
				requestedByName: currentUser?.privileges?.full_name || currentUser?.username,
				targetStudentId: scope === "student" ? currentChild.student_id : void 0
			});
		}
		setIsSubmittingReset(false);
		setResetFeedback({
			type: apiRes.success ? "success" : "error",
			text: apiRes.message
		});
	};
	const parentModules = [
		{
			id: "overview",
			label: "Child Overview & Dossier",
			subtitle: "Academic standing, enrollment profile & password access",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4" }),
			accent: "indigo",
			visible: canViewGrades
		},
		{
			id: "academics",
			label: "Academics, MoE & Homework",
			subtitle: "Report card, syllabus focus, MoE books, phonics & tasks",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4" }),
			accent: "violet",
			visible: true
		},
		{
			id: "fees",
			label: "School Fees & Payments",
			subtitle: "Invoices, Mobile Money / Bank payments, receipts & refunds",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "w-4 h-4" }),
			accent: "emerald",
			badge: childFees.length,
			visible: canViewFees
		},
		{
			id: "schedule",
			label: "Attendance, Timetable & Care",
			subtitle: "Attendance history, class timetable, conduct, boarding & calendar",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4" }),
			accent: "sky",
			badge: canViewAttendance ? `${attendanceData.summary.rate}%` : void 0,
			visible: true
		},
		{
			id: "live_lessons",
			label: "Live Parent Meetings",
			subtitle: "Join live PTA briefings & parent-teacher video conferences",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" }),
			accent: "rose",
			badge: liveParentMeetings.length > 0 ? `${liveParentMeetings.length} Live` : void 0,
			visible: true
		},
		{
			id: "communication",
			label: "Alerts, Notices & Comms",
			subtitle: "SMS/email alerts, circulars, messaging & parent polls",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4" }),
			accent: "blue",
			badge: totalAlertsCount + parentVisibleNotices.length,
			visible: true
		}
	];
	const academicsTabs = [
		...canViewGrades ? [{
			id: "grades",
			label: "Grades & Report Card",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-3.5 h-3.5" })
		}] : [],
		{
			id: "syllabus_focus",
			label: "Syllabus Focus & Notes",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5" })
		},
		{
			id: "moe_zambia",
			label: "MoE Zambia Curricula & Books",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "w-3.5 h-3.5" })
		},
		{
			id: "phonics",
			label: "Jolly Phonics",
			icon: jpOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-3.5 h-3.5 text-teal-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 text-slate-400" })
		},
		...canViewMaterials ? [{
			id: "materials",
			label: "Homework & Tasks",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" })
		}] : []
	];
	const scheduleTabs = [
		...canViewAttendance ? [{
			id: "attendance",
			label: "Attendance History",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-3.5 h-3.5" })
		}] : [],
		{
			id: "child_services",
			label: "Timetable, Conduct & Boarding",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5" })
		},
		{
			id: "calendar",
			label: "Academic Calendar",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5" })
		}
	];
	const commTabs = [
		{
			id: "alerts",
			label: "SMS & Email Alerts",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "w-3.5 h-3.5" }),
			badge: totalAlertsCount
		},
		{
			id: "notices",
			label: "School Announcements",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5" }),
			badge: parentVisibleNotices.length
		},
		{
			id: "comm_suite",
			label: "Parent-Teacher Comms & Polls",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" })
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-amber-50/90 border border-amber-200 rounded-xl p-4 sm:p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2.5 bg-amber-100 text-amber-800 rounded-xl shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1 space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-amber-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Daily Word of Encouragement · ", dailyVerseData.dateLabel] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold uppercase tracking-wider text-amber-800",
								children: [
									"Theme: ",
									dailyVerseData.verse.theme,
									" · ",
									dailyVerseData.verse.reference
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm sm:text-base font-serif italic text-slate-900 leading-relaxed",
							children: [
								"“",
								dailyVerseData.verse.text,
								"”"
							]
						})]
					})]
				})
			}),
			liveParentMeetings.length > 0 && activeModule !== "live_lessons" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start sm:items-center gap-2.5 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2 bg-emerald-100 text-emerald-800 rounded-lg shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-bold text-emerald-950",
						children: [
							liveParentMeetings.length,
							" Live Parent Meeting",
							liveParentMeetings.length === 1 ? "" : "s",
							" in Progress"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-emerald-800 mt-0.5",
						children: [
							liveParentMeetings[0].title,
							" · Host: ",
							liveParentMeetings[0].teacher_name,
							" · Code:",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono font-bold",
								children: liveParentMeetings[0].room_code
							})
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActiveModule("live_lessons"),
					className: "inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Join Live Meeting" })]
				})]
			}),
			directParentNotices.length > 0 && !(activeModule === "communication" && commSubTab === "notices") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-amber-50 border border-amber-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start sm:items-center gap-2.5 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-2 bg-amber-100 text-amber-800 rounded-lg shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "font-bold text-amber-950",
						children: [
							directParentNotices.length,
							" Direct Announcement",
							directParentNotices.length === 1 ? "" : "s",
							" Addressed to You"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-amber-800 mt-0.5",
						children: [
							"Latest: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: directParentNotices[0].title
							}),
							" — by ",
							directParentNotices[0].author_name
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => navigateParentTab("notices"),
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-700 hover:bg-amber-800 text-white rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Notice Board" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-[3px] w-full zambia-flag-bar",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 sm:p-6 bg-white space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-[#198A00] text-white flex items-center justify-center shrink-0 shadow-xs",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-lg font-bold text-slate-900",
									children: "Guardian Portal · Sibling Management"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 mt-0.5",
									children: [
										"Welcome,",
										" ",
										currentUser?.username === "robert" || currentUser?.username === "parent_walker" ? "Robert Walker" : currentUser?.username === "meera" ? "Meera Patel" : currentUser?.username ? currentUser.username.charAt(0).toUpperCase() + currentUser.username.slice(1) : "Guardian",
										". Managing ",
										childrenList.length,
										" linked enrolled children."
									]
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-slate-500",
									children: ["Account ID: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono font-medium text-slate-800",
										children: currentUser?.email
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleOpenPasswordResetModal("student_direct"),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#198A00]/10 hover:bg-[#198A00]/15 border border-[#198A00]/30 text-[#136800] rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5 text-[#EF7D00]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Password Reset & Child Login" })]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2",
								children: "Switch Child Profile (Sibling Roster):"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-3",
								children: childrenList.map((child) => {
									const isSelected = child.student_id === currentChild.student_id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedChildId(child.student_id),
										className: `flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${isSelected ? "bg-[#198A00]/5 border-[#198A00] ring-2 ring-[#198A00]/20 shadow-2xs" : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`,
										children: [
											child.passport_photo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: child.passport_photo_url,
												alt: `${child.first_name} ${child.last_name}`,
												className: "w-10 h-12 rounded-lg object-cover border border-[#198A00]/30 shrink-0 bg-slate-100"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "w-10 h-10 rounded-lg bg-[#198A00]/10 border border-[#198A00]/25 text-[#136800] flex items-center justify-center font-bold text-sm uppercase shrink-0",
												children: [child.first_name?.charAt(0), child.last_name?.charAt(0)]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-bold text-slate-900 text-xs",
												children: [
													child.first_name,
													" ",
													child.last_name
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] text-slate-500",
												children: [
													child.class_name,
													" · ",
													child.section,
													" (",
													child.admission_no,
													")"
												]
											})] }),
											isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-indigo-600 ml-1 shrink-0" })
										]
									}, child.student_id);
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 py-2.5 bg-slate-50/80 border-t border-slate-200 flex overflow-x-auto items-center gap-1.5",
						children: parentModules.filter((m) => m.visible).map((mod) => {
							const isActive = activeModule === mod.id;
							const style = MODULE_ACCENT_STYLES[mod.accent];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveModule(mod.id),
								className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${isActive ? style.activeTab : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: isActive ? "text-white" : style.eyebrow,
										children: mod.icon
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mod.label }),
									mod.badge !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums ${isActive ? style.activeBadge : "bg-slate-100 text-slate-600"}`,
										children: mod.badge
									})
								]
							}, mod.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-slate-600 mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-semibold uppercase tracking-wide",
								children: childReport.isPrimary ? `Term Performance (${selectedTerm})` : `Academic Average (${selectedTerm})`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "p-1.5 rounded-lg bg-indigo-50 text-indigo-600",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4" })
							})]
						}), isLockedForParent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-base font-bold text-amber-700 mt-1",
							children: "Pending Release"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-slate-500 mt-1",
							children: "Awaiting Headteacher / Admin authorization"
						})] }) : childReport.isPrimary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold text-rose-700 font-mono tabular-nums",
							children: childReport.division === "Pending" ? "—" : `${childReport.primaryPerformancePct}% (${childReport.primaryTotalPoints} Pts)`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-slate-500 mt-1",
							children: [
								childReport.primaryGradeBand,
								" · Best 6 subjects (",
								childReport.primarySectionTitle,
								")"
							]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-2xl font-bold text-slate-900 font-mono tabular-nums",
							children: childReport.division === "Pending" ? "—" : `${childReport.average}% (${childReport.division})`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-slate-500 mt-1",
							children: [
								"Evaluated across ",
								childReport.subjects.filter((s) => s.hasScore).length,
								" of ",
								childReport.totalCount,
								" subjects"
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-slate-600 mb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold uppercase tracking-wide",
									children: "Attendance Record"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "p-1.5 rounded-lg bg-emerald-50 text-emerald-600",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-4 h-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-2xl font-bold text-slate-900 font-mono tabular-nums",
								children: [attendanceData.summary.rate, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-slate-500 mt-1",
								children: [
									attendanceData.summary.present,
									" days present of ",
									attendanceData.summary.total
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-slate-600 mb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold uppercase tracking-wide",
									children: "Tuition Due Balance"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "p-1.5 rounded-lg bg-amber-50 text-amber-600",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "w-4 h-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-2xl font-bold font-mono tabular-nums text-slate-900",
								children: ["K ", (Number(feeBalance) || 0).toFixed(2)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-slate-500 mt-1",
								children: feeBalance === 0 ? "All fees settled" : "Payment due shortly"
							})
						]
					})
				]
			}),
			activeModule === "overview" && canViewGrades && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Ward Summary",
				title: `Student Standing & Dossier: ${currentChild.first_name} ${currentChild.last_name}`,
				description: "Monitor subject standings, enrollment profile, password recovery, and quick portal modules.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5" }),
				accent: "indigo",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-bold text-slate-900 text-sm",
								children: ["Subject Performance Overview · ", selectedTerm]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: selectedTerm,
									onChange: (e) => setSelectedTerm(e.target.value),
									className: "px-2.5 py-1 text-xs font-semibold border border-slate-300 rounded-lg bg-slate-50 text-slate-800",
									children: availableTerms.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: t,
										children: [t, dbStore.isTermActive(t) ? " (Active)" : " (Previous)"]
									}, t))
								}), canPrintReports && !isLockedForParent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowReportCardModal(true),
									className: "flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print Report Card" })]
								})]
							})]
						}), isLockedForParent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 bg-amber-50 border border-amber-200 rounded-xl text-center text-xs text-amber-900 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-sm text-amber-800",
								children: childLockInfo.scope === "student" ? `Results Withheld for ${currentChild.first_name} (${selectedTerm})` : `Results for ${selectedTerm} Pending Official Authorization`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-md mx-auto text-amber-700",
								children: parentLockReasonText
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: childReport.subjects.filter((s) => s.hasScore || s.didNotSit).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-6 bg-slate-50 border border-slate-200 rounded-lg text-center text-xs text-slate-500",
								children: [
									"No marks recorded yet for ",
									selectedTerm,
									"."
								]
							}) : childReport.subjects.filter((s) => s.hasScore || s.didNotSit).map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-slate-900",
									children: childReport.isPrimary ? s.primaryDisplayName : s.subject
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-slate-500 text-[11px] mt-0.5 italic",
									children: s.teacherComment || "Evaluated for current term."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-right",
									children: s.didNotSit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold text-rose-600",
										children: "DNS"
									}) : childReport.isPrimary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-base font-bold font-mono text-violet-900",
										children: s.endOfTermPrimary150 !== null && s.endOfTermPrimary150 !== void 0 ? `${s.endOfTermPrimary150}/150` : "—"
									}), s.continuousAssessmentPct !== null && s.continuousAssessmentPct !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-semibold text-sky-700 ml-2",
										children: [
											"CA: ",
											s.continuousAssessmentPct,
											"%"
										]
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-base font-bold font-mono text-slate-900",
										children: [s.marks100, childReport.isRawScale ? "" : "%"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold text-indigo-700 ml-2",
										children: ["Grade ", s.grade]
									})] })
								})]
							}, idx))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-slate-900 text-sm",
									children: "Student Enrollment Dossier"
								}), currentChild.passport_photo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: currentChild.passport_photo_url,
									alt: `${currentChild.first_name} ${currentChild.last_name}`,
									className: "w-14 h-[72px] rounded-lg object-cover border border-slate-300 shrink-0 bg-slate-50"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-14 h-[72px] rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-base uppercase shrink-0",
									children: [currentChild.first_name?.charAt(0), currentChild.last_name?.charAt(0)]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 text-xs text-slate-600",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1 border-b border-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Full Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-slate-900",
											children: [
												currentChild.first_name,
												" ",
												currentChild.last_name
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1 border-b border-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Admission No"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-slate-800",
											children: currentChild.admission_no
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1 border-b border-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Class"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-slate-900",
											children: [
												currentChild.class_name,
												" · ",
												currentChild.section
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1 border-b border-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Date of Birth"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-slate-800",
											children: currentChild.dob
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1 border-b border-slate-100",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Blood Group"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-900",
											children: currentChild.blood_group || "O+"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Registered Address"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-800 text-right",
											children: currentChild.address || "Katete, Eastern Province, Zambia"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2 border-t border-slate-100 flex flex-wrap gap-2",
								children: [isChildLinkedToParent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleOpenPasswordResetModal("student_direct"),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#198A00] hover:bg-[#136800] text-white rounded-lg text-[11px] font-semibold cursor-pointer whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Reset ",
										currentChild.first_name,
										"'s Password"
									] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleOpenPasswordResetModal("admin_self"),
									className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[11px] font-semibold cursor-pointer whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Request Admin Reset" })]
								})]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-slate-900",
						children: "Quick Guardian Modules"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
						children: parentModules.filter((m) => m.visible && m.id !== "overview").map((mod) => {
							const style = MODULE_ACCENT_STYLES[mod.accent];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveModule(mod.id),
								className: `p-3.5 rounded-xl border border-slate-200 bg-white text-left transition-all cursor-pointer flex items-start gap-3 ${style.cardHover}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${style.cardIcon}`,
									children: mod.icon
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-bold text-slate-900 truncate",
											children: mod.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-slate-400 shrink-0" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500 line-clamp-2 mt-0.5",
										children: mod.subtitle
									})]
								})]
							}, mod.id);
						})
					})]
				})]
			}),
			activeModule === "academics" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Scholastic Progress & Resources",
				title: "Grades, Curriculum, MoE Zambia & Homework",
				description: "Inspect terminal report cards, syllabus guides, Zambia MoE books, Jolly Phonics progress, and assigned study tasks.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5" }),
				accent: "violet",
				tabs: academicsTabs,
				activeTab: academicsSubTab,
				onTabChange: (t) => setAcademicsSubTab(t),
				children: [
					academicsSubTab === "grades" && canViewGrades && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-6 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-bold text-slate-900 text-sm",
								children: [
									"Scholastic Terminal Report: ",
									currentChild.first_name,
									" ",
									currentChild.last_name
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: childReport.isPrimary ? `${childReport.primarySectionTitle} · Best 6 Subjects (900-Point Primary Scale)` : "Official term grades, 9-point scale rubric, and teacher comments"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: selectedTerm,
									onChange: (e) => setSelectedTerm(e.target.value),
									className: "px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg text-slate-800 bg-slate-50",
									children: availableTerms.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: t,
										children: [t, dbStore.isTermActive(t) ? " (Active)" : " (Previous)"]
									}, t))
								}), canPrintReports && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										if (isLockedForParent) return;
										setShowReportCardModal(true);
									},
									disabled: isLockedForParent,
									className: `flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer shadow-2xs ${isLockedForParent ? "bg-slate-300 text-slate-500 cursor-not-allowed" : "bg-slate-900 hover:bg-slate-800 text-white"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLockedForParent ? "Report Withheld by Admin" : "Print Official Terminal Report" })]
								})]
							})]
						}), isLockedForParent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 bg-amber-50 border border-amber-200 rounded-xl text-center text-xs text-amber-900 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-sm text-amber-800",
								children: childLockInfo.scope === "student" ? `Results Withheld for ${currentChild.first_name} (${selectedTerm})` : `Results Withheld by Administration (${selectedTerm})`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-md mx-auto text-amber-700",
								children: parentLockReasonText
							})]
						}) : childReport.isPrimary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-rose-50/70 rounded-lg border border-rose-200 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-rose-700 uppercase font-semibold",
											children: "Performance"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xl font-bold font-mono text-rose-700",
											children: childReport.division === "Pending" ? "—" : `${childReport.primaryPerformancePct}%`
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-indigo-50/70 rounded-lg border border-indigo-200 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-indigo-700 uppercase font-semibold",
											children: childReport.marksCriteria?.total_basis === "all_subjects" ? "Points (All Subjects)" : `Points (Best ${childReport.marksCriteria?.best_subjects_count || 6})`
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xl font-bold font-mono text-indigo-900",
											children: childReport.division === "Pending" ? "—" : `${childReport.primaryTotalPoints} / ${(childReport.marksCriteria?.total_basis === "all_subjects" ? Math.max(1, childReport.subjects.filter((s) => s.hasScore && !s.didNotSit).length) : childReport.marksCriteria?.best_subjects_count || 6) * 150}`
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-emerald-50/70 rounded-lg border border-emerald-200 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-emerald-700 uppercase font-semibold",
											children: "Grading Scale"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-bold text-emerald-800 mt-1",
											children: childReport.primaryGradeBand
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-slate-50 rounded-lg border border-slate-200 text-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-500 uppercase font-semibold",
											children: "Grade"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-bold text-slate-900 mt-1",
											children: childReport.primaryGradeDisplay
										})]
									})
								]
							}),
							(() => {
								const reportCols = childReport.reportColumns || dbStore.getReportCardColumns(selectedTerm, currentChild.class_id);
								const assessmentColsForTerm = childReport.assessmentColumns || dbStore.getAssessmentColumns(selectedTerm);
								const { subjectWidthPct, colWidthPcts } = getReportTableColumnWidths(reportCols);
								const totalColIdx = getReportColumnTotalIndex(reportCols, assessmentColsForTerm);
								const reportColTargetIds = new Set(reportCols.filter((c) => c.kind === "assessment").map((c) => c.col_id || c.id));
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto border border-[#4f81bd] rounded-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										"data-main-marks-table": "true",
										className: "text-left border-collapse",
										style: {
											tableLayout: "fixed",
											width: `${reportLayout.tableWidthPct}%`,
											margin: "0 auto",
											borderCollapse: "collapse"
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("colgroup", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: `${subjectWidthPct}%` } }), colWidthPcts.map((w, wIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("col", { style: { width: `${w}%` } }, wIdx))] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "bg-white border-b border-[#4f81bd] text-slate-900 font-bold italic uppercase",
												style: { fontSize: `${reportLayout.tableHeaderPx}px` },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pt-1.5 pb-2.5 px-2.5 text-left border-r border-[#4f81bd]",
													children: "Subject"
												}), reportCols.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "pt-1.5 pb-2.5 px-2 text-center",
													children: col.label
												}, col.id))]
											}) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [childReport.subjects.map((s, idx) => {
												const visibleBreakdown = s.breakdownRows.filter((br) => !reportColTargetIds.has(br.id));
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: idx % 2 === 0 ? "bg-[#d2edf9]" : "bg-white",
													style: { borderBottom: "1px solid #d1d5db" },
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "font-bold italic text-[#005a87] border-r border-[#4f81bd]",
														style: {
															padding: `${reportLayout.tableRowPadTopPx}px 12px ${reportLayout.tableRowPadBottomPx}px 10px`,
															borderBottom: "1px solid #d1d5db",
															fontSize: `${reportLayout.subjectFontPt}pt`,
															lineHeight: reportLayout.tableLineHeight,
															verticalAlign: "middle",
															whiteSpace: "normal",
															overflowWrap: "break-word"
														},
														children: s.primaryDisplayName
													}), reportCols.map((col) => {
														const cell = getReportColumnDisplayCell(col, s, childReport.isPrimary, assessmentColsForTerm);
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: `text-center ${cell.isDns ? "font-bold text-rose-600" : col.kind === "ca_summary" ? "font-semibold text-[#3f4894]" : "font-bold text-[#4b2c85]"}`,
															style: {
																padding: `${reportLayout.tableRowPadTopPx}px 8px ${reportLayout.tableRowPadBottomPx}px 8px`,
																borderBottom: "1px solid #d1d5db",
																fontSize: `${reportLayout.scoreFontPt}pt`,
																lineHeight: reportLayout.tableLineHeight,
																verticalAlign: "middle"
															},
															children: cell.text
														}, col.id);
													})]
												}), childReport.marksCriteria?.show_assessment_rows_on_report && !s.didNotSit && visibleBreakdown.map((br) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													style: {
														backgroundColor: idx % 2 === 0 ? "#eef7fc" : "#f8fafc",
														borderBottom: "1px solid #e2e8f0"
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "border-r border-[#4f81bd] text-slate-700 font-semibold",
														style: {
															padding: `${Math.max(2, reportLayout.tableRowPadTopPx - 2)}px 12px ${Math.max(2, reportLayout.tableRowPadBottomPx - 4)}px 22px`,
															borderBottom: "1px solid #e2e8f0",
															fontSize: `${Math.max(7.5, reportLayout.subjectFontPt - 2)}pt`,
															lineHeight: reportLayout.tableLineHeight,
															verticalAlign: "middle"
														},
														children: [
															"↳ ",
															br.label,
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-slate-500 font-normal",
																children: [
																	"(Max ",
																	br.maxMarks,
																	")"
																]
															})
														]
													}), reportCols.map((col, cIdx) => {
														const belongsHere = col.kind === "ca_summary" && br.category === "ca" || col.kind === "eot_summary" && br.category === "end_of_term" || col.kind === "assessment" && (col.col_id || col.id) === br.id || cIdx === 0 && !reportCols.some((rc) => rc.kind === "ca_summary" && br.category === "ca" || rc.kind === "eot_summary" && br.category === "end_of_term");
														let text = "";
														if (belongsHere) {
															if (br.didNotSit) text = "DNS";
															else if (br.score !== null) text = br.category === "ca" ? `${br.score}/${br.maxMarks} (${br.pct}%)` : `${br.score}/${br.maxMarks}`;
															else text = "—";
														}
														return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: `text-center font-semibold ${belongsHere && br.didNotSit ? "text-rose-600 font-bold" : "text-slate-600"}`,
															style: {
																padding: `${Math.max(2, reportLayout.tableRowPadTopPx - 2)}px 8px ${Math.max(2, reportLayout.tableRowPadBottomPx - 4)}px 8px`,
																borderBottom: "1px solid #e2e8f0",
																fontSize: `${Math.max(7.5, reportLayout.scoreFontPt - 1.5)}pt`,
																lineHeight: reportLayout.tableLineHeight,
																verticalAlign: "middle"
															},
															children: text
														}, col.id);
													})]
												}, `${idx}-${br.id}`))] }, idx);
											}), childReport.showTotalRow !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: `border-t border-[#4f81bd] ${childReport.subjects.length % 2 === 0 ? "bg-[#d2edf9]" : "bg-white"}`,
												style: { borderBottom: "1px solid #d1d5db" },
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "font-bold italic text-slate-900 border-r border-[#4f81bd]",
													style: {
														padding: `${reportLayout.tableRowPadTopPx}px 12px ${reportLayout.tableRowPadBottomPx}px 10px`,
														borderBottom: "1px solid #d1d5db",
														fontSize: `${reportLayout.subjectFontPt}pt`,
														lineHeight: reportLayout.tableLineHeight,
														verticalAlign: "middle"
													},
													children: "TOTAL"
												}), reportCols.map((col, cIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: cIdx === totalColIdx ? "text-center font-extrabold text-slate-900" : void 0,
													style: {
														padding: `${reportLayout.tableRowPadTopPx}px 8px ${reportLayout.tableRowPadBottomPx}px 8px`,
														borderBottom: "1px solid #d1d5db",
														...cIdx === totalColIdx ? {
															fontSize: `${reportLayout.scoreFontPt}pt`,
															lineHeight: reportLayout.tableLineHeight
														} : {},
														verticalAlign: "middle"
													},
													children: cIdx === totalColIdx ? childReport.division === "Pending" ? "—" : childReport.primaryTotalPoints : null
												}, col.id))]
											})] })
										]
									})
								});
							})(),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "italic text-emerald-700",
								style: { fontSize: `${reportLayout.noteFontPx}px` },
								children: childReport.reportTotalNote
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-rose-50/70 rounded-lg border border-rose-200 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-rose-700 uppercase font-semibold",
										children: "Average"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xl font-bold font-mono text-rose-700",
										children: childReport.division === "Pending" ? "—" : `${childReport.average}%`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-indigo-50/70 rounded-lg border border-indigo-200 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-indigo-700 uppercase font-semibold",
										children: "Points (Best 6)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xl font-bold font-mono text-indigo-900",
										children: childReport.division === "Pending" ? "—" : `${childReport.totalPoints} Pts`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-emerald-50/70 rounded-lg border border-emerald-200 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-emerald-700 uppercase font-semibold",
										children: "Passed"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xl font-bold font-mono text-emerald-700",
										children: [
											childReport.passedCount,
											"/",
											childReport.totalCount
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-slate-50 rounded-lg border border-slate-200 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-slate-500 uppercase font-semibold",
										children: "Division"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-sm font-bold text-slate-900 mt-1",
										children: childReport.division
									})]
								})
							]
						}), (() => {
							const secCols = dbStore.getSecondaryReportColumns(selectedTerm, currentChild.class_id);
							const renderSecondaryCell = (colId, s) => {
								switch (colId) {
									case "marks100": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 px-3 text-center font-mono font-bold text-slate-900",
										children: s.didNotSit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-600 font-bold",
											children: "DNS"
										}) : s.marks100
									}, colId);
									case "classAvg": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 px-3 text-center font-mono text-slate-500",
										children: s.classAvg !== null && s.classAvg !== void 0 ? `${s.classAvg}%` : "—"
									}, colId);
									case "grade": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 px-3 text-center font-bold text-slate-900",
										children: s.didNotSit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-600",
											children: "DNS"
										}) : s.grade
									}, colId);
									case "standard": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 px-3 text-center font-bold text-[10px] uppercase",
										children: s.didNotSit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-700",
											children: "DID NOT SIT"
										}) : s.standard
									}, colId);
									case "teacherComment": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-3 px-3 text-slate-700 italic",
										children: s.teacherComment
									}, colId);
								}
							};
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto border border-slate-200 rounded-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left text-xs border-collapse",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold uppercase text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Subject"
										}), secCols.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: `py-2.5 px-3 ${col.id === "teacherComment" ? "" : "text-center"}`,
											children: col.label
										}, col.id))]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-slate-100",
										children: childReport.subjects.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: s.didNotSit ? "bg-rose-50/40" : "hover:bg-slate-50/50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-3 px-3 font-semibold text-slate-900",
												children: [
													s.subject,
													" ",
													s.isElective && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] text-purple-600 font-normal",
														children: "(Elective)"
													})
												]
											}), secCols.map((col) => renderSecondaryCell(col.id, s))]
										}, idx))
									})]
								})
							});
						})()] })]
					}),
					academicsSubTab === "syllabus_focus" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyllabusFocusModule, {
						userRole: "parent",
						studentId: currentChild.student_id,
						classId: currentChild.class_id || void 0
					}),
					academicsSubTab === "moe_zambia" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZambiaCurriculumHubModule, {}),
					academicsSubTab === "phonics" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JollyPhonicsReadingModule, {
						userRole: "parent",
						student: currentChild
					}),
					academicsSubTab === "materials" && canViewMaterials && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearningMaterialsModule, {
						forcedRole: "student",
						studentId: currentChild.student_id,
						classId: currentChild.class_id || void 0
					})
				]
			}),
			activeModule === "fees" && canViewFees && (() => {
				const filteredChildFees = feeTermFilter === "all" ? childFees : childFees.filter((f) => dbStore.normalizeTermKey(f.term || dbStore.getCurrentTerm()) === dbStore.normalizeTermKey(feeTermFilter));
				const childTransactions = dbStore.getStudentFeeTransactions(currentChild.student_id);
				const childRefunds = dbStore.getFeeRefunds(currentChild.student_id);
				const totalRefunded = childRefunds.filter((r) => r.status === "processed").reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleShell, {
					eyebrow: "Guardian Finance Ledger",
					title: `Tuition, Mobile Money & Receipts: ${currentChild.first_name}`,
					description: "Inspect term invoices, settle tuition via ZMW channels, print receipts, and track fee refunds.",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "w-5 h-5" }),
					accent: "emerald",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-xl border border-slate-200 p-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "font-bold text-slate-900 text-sm",
											children: ["Tuition & Invoices for ", currentChild.first_name]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500",
											children: "View charges, outstanding balance, and generate official receipts across terms"
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "text-xs font-medium text-slate-700",
												children: "Term:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: feeTermFilter,
												onChange: (e) => setFeeTermFilter(e.target.value),
												className: "px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg text-slate-800 bg-slate-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "all",
													children: "All Terms (History)"
												}), availableTerms.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: t,
													children: [t, dbStore.isTermActive(t) ? " (Active)" : " (Previous)"]
												}, t))]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-slate-700",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-emerald-950",
													children: "Accepted ZMW Channels:"
												}),
												" ",
												(() => {
													const gw = dbStore.getFinanceGatewaySettings();
													const parts = [];
													if (gw.mtn_momo_enabled) parts.push(`MTN MoMo (${gw.mtn_momo_merchant_code})`);
													if (gw.airtel_money_enabled) parts.push(`Airtel Money (${gw.airtel_money_merchant_code})`);
													if (gw.zamtel_kwacha_enabled) parts.push(`Zamtel Kwacha (${gw.zamtel_kwacha_merchant_code})`);
													if (gw.online_card_enabled) parts.push("Online Card");
													parts.push(`${gw.bank_name} Acc ${gw.bank_account_number}`);
													return parts.join(" · ");
												})()
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-[11px] font-semibold text-emerald-700",
											children: "Currency: ZMW (K)"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto border border-slate-200 rounded-lg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left text-xs border-collapse",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold uppercase text-[11px]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3",
														children: "Invoice Item"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3",
														children: "Term"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-right",
														children: "Invoiced Amount"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-right",
														children: "Amount Paid"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-center",
														children: "Status"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3",
														children: "Due Date"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-right",
														children: "Actions"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y divide-slate-100",
												children: filteredChildFees.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: "hover:bg-slate-50/50",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3 px-3 font-semibold text-slate-900",
															children: f.title
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3 px-3 font-mono text-[11px] text-slate-500",
															children: f.term || dbStore.getCurrentTerm()
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900",
															children: ["K ", (Number(f.total_amount) || 0).toFixed(2)]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-3 px-3 text-right font-mono tabular-nums font-bold text-emerald-700",
															children: ["K ", (Number(f.paid_amount) || 0).toFixed(2)]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3 px-3 text-center",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: `inline-block px-2 py-0.5 rounded text-[11px] font-bold uppercase ${f.status === "paid" ? "bg-emerald-100 text-emerald-800" : f.status === "partial" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"}`,
																children: f.status
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-3 px-3 font-mono text-slate-500",
															children: f.due_date
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-3 px-3 text-right space-x-1",
															children: [f.status !== "paid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setSelectedFeeForPayment(f),
																className: "px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-semibold text-[11px] cursor-pointer inline-flex items-center gap-1 shadow-2xs",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pay Fee" })]
															}), Number(f.paid_amount || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setSelectedFeeForReceipt(f),
																className: "px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded font-medium text-[11px] cursor-pointer inline-flex items-center gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Receipt" })]
															})]
														})
													]
												}, f.fee_id))
											})]
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-xl border border-slate-200 p-6 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "font-bold text-slate-900 text-sm",
											children: [
												"Payment History (",
												childTransactions.length,
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono font-semibold text-emerald-700 tabular-nums",
										children: ["Total Applied: K ", totalFeePaid.toFixed(2)]
									})]
								}), childTransactions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 py-3",
									children: [
										"No individual payment receipts recorded for ",
										currentChild.first_name,
										" yet."
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto border border-slate-200 rounded-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs border-collapse",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[10px]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3",
													children: "Date & Reference"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3",
													children: "Invoice"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3",
													children: "Channel"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3",
													children: "Term"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3 text-right",
													children: "Amount Paid"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-slate-100",
											children: childTransactions.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-slate-50/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 px-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-mono font-semibold text-slate-900",
															children: tx.reference_no
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[11px] font-mono text-slate-500 tabular-nums",
															children: String(tx.timestamp || "").slice(0, 10)
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 font-medium text-slate-800",
														children: tx.invoice_title
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 text-slate-600",
														children: tx.payment_channel
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 font-mono text-[11px] text-slate-500",
														children: tx.term
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 px-3 text-right font-mono tabular-nums font-bold text-emerald-700",
														children: ["K ", (Number(tx.amount) || 0).toFixed(2)]
													})
												]
											}, tx.transaction_id))
										})]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-xl border border-slate-200 p-6 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "font-bold text-slate-900 text-sm",
											children: [
												"Fee Refunds & Credit Reversals (",
												childRefunds.length,
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono font-semibold text-indigo-700 tabular-nums",
										children: ["Refunded: K ", totalRefunded.toFixed(2)]
									})]
								}), childRefunds.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 py-3",
									children: [
										"No fee refund entries on record for ",
										currentChild.first_name,
										"."
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "overflow-x-auto border border-slate-200 rounded-lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs border-collapse",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[10px]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3",
													children: "Date & Ref"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3",
													children: "Reason"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3",
													children: "Method"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3",
													children: "Status"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2 px-3 text-right",
													children: "Refund Amount"
												})
											]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-slate-100",
											children: childRefunds.map((rf) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "hover:bg-slate-50/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 px-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-mono font-semibold text-slate-900",
															children: rf.reference
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "text-[11px] font-mono text-slate-500 tabular-nums",
															children: String(rf.refunded_at || "").slice(0, 10)
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 text-slate-700",
														children: rf.reason
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 text-slate-600",
														children: rf.method
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "py-2.5 px-3 uppercase font-bold text-[11px] text-slate-700",
														children: rf.status
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "py-2.5 px-3 text-right font-mono tabular-nums font-bold text-indigo-700",
														children: ["K ", (Number(rf.amount) || 0).toFixed(2)]
													})
												]
											}, rf.refund_id))
										})]
									})
								})]
							})
						]
					})
				});
			})(),
			activeModule === "schedule" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Daily Attendance & Welfare",
				title: "Attendance History, Timetable, Boarding & Calendar",
				description: "Follow daily class roll calls, weekly lesson timetables, boarding/bus allocations, conduct logs, and school events.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5" }),
				accent: "sky",
				tabs: scheduleTabs,
				activeTab: scheduleSubTab,
				onTabChange: (t) => setScheduleSubTab(t),
				children: [
					scheduleSubTab === "attendance" && canViewAttendance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-6 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-bold text-slate-900 text-sm",
							children: [
								"Attendance Records: ",
								currentChild.first_name,
								" ",
								currentChild.last_name
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto border border-slate-200 rounded-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs border-collapse",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold uppercase text-[11px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Remarks"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-slate-100",
									children: attendanceData.records.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-slate-50/50",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-mono font-medium text-slate-800",
												children: a.date
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `inline-block px-2 py-0.5 rounded text-[11px] font-bold uppercase ${a.status === "present" ? "bg-emerald-100 text-emerald-800" : a.status === "absent" ? "bg-rose-100 text-rose-800" : "bg-amber-100 text-amber-800"}`,
													children: a.status
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-slate-600",
												children: a.remarks || "—"
											})
										]
									}, a.attendance_id))
								})]
							})
						})]
					}),
					scheduleSubTab === "child_services" && (() => {
						const hostelAlloc = dbStore.getHostelAllocations().find((ha) => Number(ha.student_id) === Number(currentChild.student_id));
						const transportAlloc = dbStore.getTransportAssignments().find((ta) => Number(ta.student_id) === Number(currentChild.student_id));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white rounded-xl border border-slate-200 p-5 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-slate-900 font-bold text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bed, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hostel & Boarding Status" })]
										}), hostelAlloc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5 text-xs text-slate-600",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between py-1 border-b border-slate-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hostel Block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-slate-900",
														children: hostelAlloc.block_name
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between py-1 border-b border-slate-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Room & Bed" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono font-semibold text-slate-900",
														children: [
															"Room ",
															hostelAlloc.room_number,
															" · Bed ",
															hostelAlloc.bed_number
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between py-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "uppercase font-bold text-emerald-700",
														children: hostelAlloc.status
													})]
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-500",
											children: [currentChild.first_name, " is enrolled as a day scholar (no active boarding allocation)."]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-white rounded-xl border border-slate-200 p-5 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-slate-900 font-bold text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bus, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "School Transport & Bus Route" })]
										}), transportAlloc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5 text-xs text-slate-600",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between py-1 border-b border-slate-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Route" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-slate-900",
														children: transportAlloc.route_name || transportAlloc.route_id
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between py-1 border-b border-slate-100",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pickup / Drop-off Stop" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-slate-900",
														children: transportAlloc.stop_name
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex justify-between py-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Schedule" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono text-slate-800",
														children: [
															transportAlloc.pickup_time || "06:45 AM",
															" / ",
															transportAlloc.dropoff_time || "16:15 PM"
														]
													})]
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-500",
											children: [
												"No active school transport bus route assigned for ",
												currentChild.first_name,
												"."
											]
										})]
									})]
								}),
								currentChild.class_id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "font-bold text-slate-900 text-sm",
											children: [
												"Class Timetable · ",
												currentChild.class_name,
												" (",
												currentChild.section,
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimetableManagementModule, {
										userRole: "parent",
										defaultClassId: currentChild.class_id,
										lockClassSelection: true
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 px-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
											className: "font-bold text-slate-900 text-sm",
											children: [
												"Conduct & Discipline Records (",
												currentChild.first_name,
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisciplineManagementModule, {
										userRole: "parent",
										studentId: currentChild.student_id
									})]
								})
							]
						});
					})(),
					scheduleSubTab === "calendar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchoolCalendarModule, {})
				]
			}),
			activeModule === "live_lessons" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleShell, {
				eyebrow: "Virtual Conferences",
				title: "Live Parent Meetings & Briefings",
				description: "Join live video conferences, class consultations, and PTA meetings hosted by teachers and leadership.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-5 h-5" }),
				accent: "rose",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-8 text-center text-xs text-slate-500",
						children: "Loading Live Parent Meetings..."
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveVideoLessonsModule, {
						userRole: "parent",
						defaultClassId: currentChild.class_id || void 0,
						parentClassIds: allowedClassIds
					})
				})
			}),
			activeModule === "communication" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "School Communications",
				title: "SMS Alerts, Notices & Parent-Teacher Collaboration",
				description: "Review SMS broadcasts, official emails, school announcements, direct messages, and parent polls.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5" }),
				accent: "blue",
				tabs: commTabs,
				activeTab: commSubTab,
				onTabChange: (t) => setCommSubTab(t),
				children: [
					commSubTab === "alerts" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-slate-900 text-sm",
									children: "Notifications, SMS & Email Alerts"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "School circulars, direct guardian notices, bulk SMS alerts, and email dispatches relevant to your family"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setCommSubModule("parent_communication");
										setCommSubTab("comm_suite");
									},
									className: "inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Message Teacher / School" })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between border-b border-slate-100 pb-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "font-bold text-slate-900 text-sm",
											children: [
												"SMS Alerts (",
												parentSmsAlerts.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono text-slate-500",
											children: "Broadcast Feed"
										})]
									}), parentSmsAlerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500 py-4",
										children: "No SMS alerts received for your linked classes or guardian account."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2.5",
										children: parentSmsAlerts.map((sms) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-slate-900",
														children: sms.title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-[11px] text-slate-500 tabular-nums shrink-0",
														children: String(sms.sent_at || "").slice(0, 10)
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-slate-700 leading-relaxed",
													children: sms.message
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-slate-500",
													children: [
														"Sent by ",
														sms.sent_by_name,
														sms.target_class_name ? ` · ${sms.target_class_name}` : ""
													]
												})
											]
										}, sms.campaign_id))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between border-b border-slate-100 pb-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "font-bold text-slate-900 text-sm",
											children: [
												"Email Notifications (",
												parentEmailAlerts.length,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-mono text-slate-500",
											children: "Official Bulletins"
										})]
									}), parentEmailAlerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500 py-4",
										children: "No email notifications on record for your account."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2.5",
										children: parentEmailAlerts.map((em) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5 text-xs",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-slate-900",
														children: em.subject
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-mono text-[11px] text-slate-500 tabular-nums shrink-0",
														children: String(em.sent_at || "").slice(0, 10)
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] font-semibold text-indigo-700",
													children: em.category
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-slate-700 leading-relaxed whitespace-pre-line",
													children: em.body
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-slate-500",
													children: [
														"From ",
														em.sent_by_name,
														em.target_class_name ? ` · ${em.target_class_name}` : ""
													]
												})
											]
										}, em.alert_id))
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-slate-100 pb-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "font-bold text-slate-900 text-sm",
										children: [
											"School Announcements (",
											parentVisibleNotices.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCommSubTab("notices"),
										className: "text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer",
										children: "Open Full Notice Board →"
									})]
								}), parentVisibleNotices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 py-3",
									children: "No active school notices posted."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-3",
									children: parentVisibleNotices.slice(0, 6).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3.5 rounded-lg border border-slate-200 bg-white space-y-1 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-slate-900",
													children: n.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono text-[11px] text-slate-500 tabular-nums shrink-0",
													children: String(n.created_at || "").slice(0, 10)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-slate-600 line-clamp-3",
												children: n.content
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] text-slate-400",
												children: ["Posted by ", n.author_name]
											})
										]
									}, n.notice_id))
								})]
							})
						]
					}),
					commSubTab === "notices" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoticeBoardModule, {
						viewerRole: "parent",
						parentUserId: currentUser?.id || null,
						linkedStudentIds,
						allowedClassIds,
						forcedClassId: currentChild.class_id || null,
						readOnly: true
					}),
					commSubTab === "comm_suite" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommunicationCollaborationModule, { initialModule: commSubModule })
				]
			}),
			showReportCardModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintableReportCardModal, {
				student: currentChild,
				initialTerm: selectedTerm,
				onClose: () => setShowReportCardModal(false)
			}),
			selectedFeeForPayment && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordPaymentModal, {
				fee: selectedFeeForPayment,
				onClose: () => setSelectedFeeForPayment(null),
				onSuccess: (updatedFee, meta) => {
					setStoreTick((t) => t + 1);
					if (updatedFee && !meta?.verifiedOnline) setSelectedFeeForReceipt(updatedFee);
				}
			}),
			selectedFeeForReceipt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintableFeeReceiptModal, {
				fee: selectedFeeForReceipt,
				onClose: () => setSelectedFeeForReceipt(null)
			}),
			showPasswordResetModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: (e) => {
					if (e.target === e.currentTarget) setShowPasswordResetModal(false);
				},
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-5 py-4 bg-slate-900 text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-5 h-5 text-indigo-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-sm",
								children: "Guardian Portal Password Reset"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-300",
								children: "Update linked pupil password or submit a reset request to Admin"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowPasswordResetModal(false),
							className: "text-slate-400 hover:text-white cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5 space-y-4 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setResetTargetScope("student_direct");
											setResetFeedback(null);
										},
										disabled: !isChildLinkedToParent,
										className: `py-1.5 px-2 rounded-lg font-semibold text-[11px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${resetTargetScope === "student_direct" ? "bg-white text-indigo-900 shadow-2xs font-bold" : "text-slate-600"}`,
										children: "Child Password"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setResetTargetScope("admin_student");
											setResetFeedback(null);
										},
										disabled: !isChildLinkedToParent,
										className: `py-1.5 px-2 rounded-lg font-semibold text-[11px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${resetTargetScope === "admin_student" ? "bg-white text-indigo-900 shadow-2xs font-bold" : "text-slate-600"}`,
										children: "Ask Admin (Child)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setResetTargetScope("admin_self");
											setResetFeedback(null);
										},
										className: `py-1.5 px-2 rounded-lg font-semibold text-[11px] cursor-pointer ${resetTargetScope === "admin_self" ? "bg-white text-indigo-900 shadow-2xs font-bold" : "text-slate-600"}`,
										children: "Ask Admin (Self)"
									})
								]
							}),
							resetFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `p-3 rounded-xl border text-xs flex items-start gap-2 ${resetFeedback.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-900" : "bg-rose-50 border-rose-200 text-rose-800"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: resetFeedback.text })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handlePasswordResetSubmit,
								className: "space-y-3",
								children: [resetTargetScope === "student_direct" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700",
										children: [
											"Setting a new login password for",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-slate-900",
												children: [
													currentChild.first_name,
													" ",
													currentChild.last_name
												]
											}),
											" ",
											"(",
											currentChild.admission_no,
											")."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-slate-700 font-bold mb-1",
										children: "New Password (min 6 chars) *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: showChildPwd ? "text" : "password",
											required: true,
											minLength: 6,
											value: newChildPassword,
											onChange: (e) => setNewChildPassword(e.target.value),
											placeholder: "Enter new pupil password",
											className: "w-full px-3 py-2 pr-9 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowChildPwd((v) => !v),
											className: "absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer",
											tabIndex: -1,
											children: showChildPwd ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
										})]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-slate-700 font-bold mb-1",
										children: "Confirm New Password *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showChildPwd ? "text" : "password",
										required: true,
										minLength: 6,
										value: confirmChildPassword,
										onChange: (e) => setConfirmChildPassword(e.target.value),
										placeholder: "Re-enter password",
										className: "w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
									})] })
								] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700",
									children: resetTargetScope === "admin_student" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										"Submitting an Administrator password reset request for",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "text-slate-900",
											children: [
												currentChild.first_name,
												" ",
												currentChild.last_name
											]
										}),
										"."
									] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										"Submitting a password reset request to School Administration for your Guardian account (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono font-semibold",
											children: currentUser?.username
										}),
										")."
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-bold mb-1",
									children: "Reason / Note for Admin (Optional)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 3,
									value: adminResetReason,
									onChange: (e) => setAdminResetReason(e.target.value),
									placeholder: "e.g. Pupil forgot password / need temporary reset...",
									className: "w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								})] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-end gap-2 pt-3 border-t border-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPasswordResetModal(false),
										className: "px-4 py-2 border border-slate-200 rounded-xl text-slate-700 font-semibold cursor-pointer",
										children: "Close"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: isSubmittingReset,
										className: "inline-flex items-center gap-1.5 px-4 py-2 bg-[#198A00] hover:bg-[#136800] disabled:opacity-50 text-white font-bold rounded-xl cursor-pointer transition-colors",
										children: resetTargetScope === "student_direct" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSubmittingReset ? "Updating..." : "Update Child Password" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSubmittingReset ? "Sending..." : "Send Request to Admin" })] })
									})]
								})]
							})
						]
					})]
				})
			})
		]
	});
};
//#endregion
export { ParentDashboard };
