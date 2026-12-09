const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./LiveVideoLessonsModule-B1yHZWtw.js","./rolldown-runtime-CEgmsyvS.js","./pdfGenerator-CODnLYlf.js","./index-BhjAq4Zo.js","./index-CAbgrwn5.css","./DisciplineManagementModule-CUoZD-jk.js","./check-C11iG_1b.js","./copy-DcvxT1q6.js","./download-LT1gnEZ4.js","./layers-Dtd3UrFp.js","./refresh-cw-D1IeP_9B.js","./sparkles-xvMyqKsm.js","./utensils-crossed-Dw_w1U8Y.js","./PrintableReportCardModal-CV4uGEM6.js","./mic-off-DDXTxLu-.js","./square-238wJPVY.js"])))=>i.map(i=>d[i]);
import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { a as ExamManagementModule, c as AddStudentModal, g as ArrowRightLeft, h as DoorOpen, i as OnlineExamManagerModule, l as Wallet, n as FinancialManagementModule, o as DeletedClassRecoveryModal, p as LayoutDashboard, r as SubjectCombinationsModule, s as EditStudentModal, t as HumanResourceManagementModule } from "./HumanResourceManagementModule-z1rUppSv.js";
import { D as Clock, a as MODULE_ACCENT_STYLES, c as JollyPhonicsReadingModule, d as TimetableManagementModule, i as NoticeBoardModule, j as ChartColumn, l as ZambiaCurriculumHubModule, m as UserCheck, n as CommunicationCollaborationModule, o as ModuleShell, r as SchoolCalendarModule, s as LearningMaterialsModule, t as DisciplineManagementModule, u as SyllabusFocusModule, v as Pen } from "./DisciplineManagementModule-CUoZD-jk.js";
import { a as Save, s as Briefcase, t as LibraryManagementModule } from "./LibraryManagementModule-DzvCVx09.js";
import { t as Check } from "./check-C11iG_1b.js";
import { t as Copy } from "./copy-DcvxT1q6.js";
import { t as Download } from "./download-LT1gnEZ4.js";
import { t as Layers } from "./layers-Dtd3UrFp.js";
import { n as Plus } from "./refresh-cw-D1IeP_9B.js";
import { t as Sparkles } from "./sparkles-xvMyqKsm.js";
import { B as BookOpen, C as Laptop, D as FileSpreadsheet, E as FileText, F as ChevronRight, K as useAuth, L as Calendar, N as CircleCheck, P as CircleAlert, Pt as require_react, R as CalendarCheck, S as Library, T as GraduationCap, U as Award, V as Bell, X as dbStore, _ as MessageSquare, a as Video, c as Upload, g as Printer, h as RotateCcw, i as X, l as Target, n as lazyWithRetry, o as Users, p as Search, q as require_jsx_runtime, t as __vitePreload, x as Lock } from "./index-BhjAq4Zo.js";
import { BulkUploadHubModal, a as generateCanonicalPupilsCsvTemplate, f as safeFileSlug, i as formatClassLabelForCsv, l as exportDetailedEnteredResultsCsv, n as CANONICAL_PUPILS_CSV_HEADERS, o as parsePupilsCsvImport, p as triggerCsvDownload, r as exportPupilsCsv } from "./BulkUploadHubModal-Cl9MpIUe.js";
import { PrintableReportCardModal, f as LockOpen, l as ShieldAlert, o as Trash2 } from "./PrintableReportCardModal-CV4uGEM6.js";
//#region src/components/modals/BulkImportStudentsModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BulkImportStudentsModal = ({ classes: propClasses, defaultClassId, onClose, onImported }) => {
	const { currentRole, teacherProfile } = useAuth();
	const classes = (0, import_react.useMemo)(() => {
		const base = propClasses ?? dbStore.getClasses();
		if (currentRole === "teacher") {
			if (!teacherProfile) return [];
			const allowedIds = new Set(dbStore.getTeacherClasses(teacherProfile.teacher_id).map((c) => c.class_id));
			return base.filter((c) => allowedIds.has(c.class_id));
		}
		return base;
	}, [
		propClasses,
		currentRole,
		teacherProfile
	]);
	const [selectedClassId, setSelectedClassId] = (0, import_react.useState)(() => {
		if (defaultClassId && classes.some((c) => c.class_id === defaultClassId)) return defaultClassId;
		return classes[0]?.class_id || 0;
	});
	const [strictClassMatch, setStrictClassMatch] = (0, import_react.useState)(true);
	const [rawText, setRawText] = (0, import_react.useState)("");
	const [parsedRows, setParsedRows] = (0, import_react.useState)([]);
	const [copiedSample, setCopiedSample] = (0, import_react.useState)(false);
	const [isProcessing, setIsProcessing] = (0, import_react.useState)(false);
	const [importSummary, setImportSummary] = (0, import_react.useState)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const selectedClassObj = (0, import_react.useMemo)(() => classes.find((c) => c.class_id === selectedClassId) || classes[0], [classes, selectedClassId]);
	const parseContent = (content, fallbackClassId, strictFlag = strictClassMatch) => {
		const rows = parsePupilsCsvImport({
			rawText: content,
			targetClassId: fallbackClassId,
			classes,
			strictClassIsolation: strictFlag
		});
		setParsedRows(rows);
	};
	const handleTextChange = (e) => {
		const text = e.target.value;
		setRawText(text);
		parseContent(text, selectedClassId);
	};
	const handleClassChange = (newClassId) => {
		setSelectedClassId(newClassId);
		if (rawText) parseContent(rawText, newClassId);
	};
	const handleLoadSample = () => {
		const sample = generateCanonicalPupilsCsvTemplate(selectedClassObj);
		setRawText(sample);
		parseContent(sample, selectedClassId);
	};
	const handleCopySample = () => {
		const sample = generateCanonicalPupilsCsvTemplate(selectedClassObj);
		navigator.clipboard.writeText(sample);
		setCopiedSample(true);
		setTimeout(() => setCopiedSample(false), 2e3);
	};
	const handleDownloadTemplate = () => {
		const sample = generateCanonicalPupilsCsvTemplate(selectedClassObj);
		const blob = new Blob([`\uFEFF${sample}`], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `Pupils_Import_Template_${(selectedClassObj?.class_name || "class").replace(/[^a-zA-Z0-9]+/g, "_")}.csv`;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	};
	const handleExportCurrentClassPupils = () => {
		if (!selectedClassObj) return;
		const classStudents = dbStore.getStudentsByClass(selectedClassObj.class_id);
		exportPupilsCsv({
			students: classStudents,
			classes,
			users: dbStore.getUsers(),
			classLabel: formatClassLabelForCsv(selectedClassObj)
		});
	};
	const handleFileUpload = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (evt) => {
			const content = evt.target?.result;
			if (content) {
				setRawText(content);
				parseContent(content, selectedClassId);
			}
		};
		reader.onerror = () => {
			setRawText("");
		};
		reader.readAsText(file);
	};
	const handleExecuteImport = () => {
		const validRows = parsedRows.filter((r) => r.isValid);
		if (validRows.length === 0) return;
		setIsProcessing(true);
		try {
			const payload = validRows.map((r) => ({
				first_name: r.first_name,
				last_name: r.last_name,
				admission_no: r.admission_no,
				gender: r.gender,
				dob: r.dob,
				class_id: r.class_id,
				parent_name: r.parent_name,
				parent_phone: r.parent_phone,
				email: r.email,
				address: r.address
			}));
			const result = dbStore.bulkImportStudents(payload);
			setImportSummary({
				count: result.count,
				message: `Successfully processed ${result.count} pupils for ${selectedClassObj?.class_name || "class"}. Each new pupil can sign in with their username or Admission No (password: password123).${result.errors.length > 0 ? ` (${result.errors.length} skipped due to cross-class duplicate IDs)` : ""}`
			});
			onImported();
			setTimeout(() => {
				onClose();
			}, 2400);
		} catch (err) {
			console.error("Bulk import error:", err);
		} finally {
			setIsProcessing(false);
		}
	};
	const validCount = parsedRows.filter((r) => r.isValid).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-4xl my-4 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 max-h-[92vh] flex flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-2 bg-indigo-100 text-indigo-700 rounded-xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-bold text-slate-900 text-base flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bulk Import & Export Class Pupils" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "px-2 py-0.5 text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 rounded border border-indigo-200",
								children: "UNIFIED CSV FORMAT"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Export and import use the exact same column structure with strict class data isolation"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-6 space-y-5 overflow-y-auto flex-1 text-xs",
					children: [
						importSummary && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-emerald-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: importSummary.message
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-emerald-700",
								children: "Closing window and updating class roster..."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block font-semibold text-slate-700",
										children: "Target Class Cohort (Isolated) *"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: selectedClassId,
										onChange: (e) => handleClassChange(Number(e.target.value)),
										className: "w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500",
										children: classes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: c.class_id,
											children: [
												"[",
												dbStore.getClassDivision(c),
												"] ",
												c.class_name,
												" · ",
												c.section,
												" (",
												c.room_number || "Room 101",
												")"
											]
										}, c.class_id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer select-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: strictClassMatch,
											onChange: (e) => {
												const checked = e.target.checked;
												setStrictClassMatch(checked);
												if (rawText) parseContent(rawText, selectedClassId, checked);
											},
											className: "rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reject CSV rows whose Class column belongs to a different class" })]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-700",
									children: "Matching Export & Template Tools"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 pt-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleExportCurrentClassPupils,
											className: "flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-semibold transition-colors cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export This Class (.csv)" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleDownloadTemplate,
											className: "flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-colors cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Template (.csv)" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleLoadSample,
											className: "flex items-center gap-1.5 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl font-semibold transition-colors cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Load Sample" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleCopySample,
											className: "flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-colors cursor-pointer",
											children: [copiedSample ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedSample ? "Copied!" : "Copy CSV" })]
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "font-semibold text-slate-700 flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Paste Student Data (CSV / TSV / Exported Class Sheet)" }), parsedRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded text-[11px]",
											children: [validCount, " valid entries detected"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										ref: fileInputRef,
										accept: ".csv,.txt,.tsv",
										onChange: handleFileUpload,
										className: "hidden"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => fileInputRef.current?.click(),
										className: "flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload .CSV File" })]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 5,
									value: rawText,
									onChange: handleTextChange,
									placeholder: generateCanonicalPupilsCsvTemplate(selectedClassObj),
									className: "w-full p-3 font-mono text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 resize-y"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500",
									children: ["Standard Export & Import Columns: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono text-slate-700",
										children: CANONICAL_PUPILS_CSV_HEADERS.join(", ")
									})]
								})
							]
						}),
						parsedRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 pt-2 border-t border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-bold text-slate-800 text-xs flex items-center gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Batch Validation Preview (",
										parsedRows.length,
										" Rows)"
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-emerald-700 font-semibold flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [validCount, " Valid"] })]
									}), parsedRows.length - validCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-rose-600 font-semibold flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3 h-3 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [parsedRows.length - validCount, " Blocked / Incomplete"] })]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border border-slate-200 rounded-xl overflow-hidden max-h-56 overflow-y-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-left text-xs border-collapse",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold sticky top-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-3 w-8",
												children: "#"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-3",
												children: "Admission ID"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-3",
												children: "Student Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-3",
												children: "Gender"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-3",
												children: "Section / Class"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-3",
												children: "Guardian"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 px-3",
												children: "Status"
											})
										] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-slate-100",
										children: parsedRows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: r.isValid ? "hover:bg-slate-50" : "bg-rose-50/50 text-rose-900",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 font-mono text-slate-400",
													children: i + 1
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 font-mono text-slate-600",
													children: r.admission_no
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2 px-3 font-semibold text-slate-900",
													children: [
														r.first_name,
														" ",
														r.last_name
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3 text-slate-700",
													children: r.gender
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2 px-3 text-slate-700",
													children: [r.section_name ? `${r.section_name} · ` : "", r.class_name]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2 px-3 text-slate-600",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: r.parent_name || "N/A" }), r.parent_phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-mono text-[10px] text-indigo-700",
														children: r.parent_phone
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2 px-3",
													children: r.isValid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-emerald-700 text-[11px] font-medium",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Ready" })]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-rose-600 text-[11px] font-medium",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3.5 h-3.5 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r.message })]
													})
												})
											]
										}, i))
									})]
								})
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer",
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: validCount === 0 || isProcessing,
						onClick: handleExecuteImport,
						className: "flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-300 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer disabled:cursor-not-allowed",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isProcessing ? "Enrolling Pupils..." : `Confirm & Import ${validCount > 0 ? `${validCount} Students` : ""}` })]
					})]
				})
			]
		})
	});
};
//#endregion
//#region src/components/teacher/ClassBatchManagementModule.tsx
var ClassBatchManagementModule = ({ userRole = "teacher", onNavigateToAttendance, onNavigateToExams }) => {
	const { teacherProfile } = useAuth();
	const getScopedClasses = () => {
		if (userRole === "teacher") return teacherProfile ? dbStore.getTeacherClasses(teacherProfile.teacher_id) : [];
		return dbStore.getClasses();
	};
	const getScopedStudents = () => {
		if (userRole === "teacher") return teacherProfile ? dbStore.getTeacherStudents(teacherProfile.teacher_id) : [];
		return dbStore.getStudents();
	};
	const [classes, setClasses] = (0, import_react.useState)(getScopedClasses);
	const [batches, setBatches] = (0, import_react.useState)(dbStore.getBatches());
	const [teachers, setTeachers] = (0, import_react.useState)(dbStore.getTeachers());
	const [students, setStudents] = (0, import_react.useState)(getScopedStudents);
	const refreshData = () => {
		setClasses(getScopedClasses());
		setBatches(dbStore.getBatches());
		setTeachers(dbStore.getTeachers());
		setStudents(getScopedStudents());
	};
	(0, import_react.useEffect)(() => {
		const unsubscribe = dbStore.subscribe(refreshData);
		return () => unsubscribe();
	}, [userRole, teacherProfile?.teacher_id]);
	const [viewTab, setViewTab] = (0, import_react.useState)("classes");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [filterBatch, setFilterBatch] = (0, import_react.useState)("all");
	const [filterDivision, setFilterDivision] = (0, import_react.useState)("ALL");
	const [filterShift, setFilterShift] = (0, import_react.useState)("all");
	const [filterStatus, setFilterStatus] = (0, import_react.useState)("all");
	const [onlyMyClasses, setOnlyMyClasses] = (0, import_react.useState)(false);
	const [studentToEdit, setStudentToEdit] = (0, import_react.useState)(null);
	const [showBulkImport, setShowBulkImport] = (0, import_react.useState)(false);
	const [showDeletedClassRecovery, setShowDeletedClassRecovery] = (0, import_react.useState)(false);
	const [confirmDeleteClassId, setConfirmDeleteClassId] = (0, import_react.useState)(null);
	const [confirmDeleteBatchId, setConfirmDeleteBatchId] = (0, import_react.useState)(null);
	const [confirmDeleteStudentId, setConfirmDeleteStudentId] = (0, import_react.useState)(null);
	const [notification, setNotification] = (0, import_react.useState)(null);
	const showToast = (message, type = "success") => {
		setNotification({
			message,
			type
		});
		setTimeout(() => setNotification(null), 3500);
	};
	const [isClassModalOpen, setIsClassModalOpen] = (0, import_react.useState)(false);
	const [editingClassId, setEditingClassId] = (0, import_react.useState)(null);
	const [classForm, setClassForm] = (0, import_react.useState)({
		class_name: "",
		section: "",
		batch_name: "Batch 2025-2026",
		academic_year: "2025-2026",
		room_number: "",
		capacity: 35,
		shift: "Morning",
		class_teacher_id: teacherProfile?.teacher_id || 1,
		status: "active",
		description: ""
	});
	const [isBatchModalOpen, setIsBatchModalOpen] = (0, import_react.useState)(false);
	const [editingBatchId, setEditingBatchId] = (0, import_react.useState)(null);
	const [batchForm, setBatchForm] = (0, import_react.useState)({
		batch_name: "",
		academic_year: "2025-2026",
		start_date: "2025-09-01",
		end_date: "2026-06-30",
		shift: "Morning",
		status: "active",
		teacher_in_charge_id: teacherProfile?.teacher_id || 1,
		description: ""
	});
	const [selectedClassForRoster, setSelectedClassForRoster] = (0, import_react.useState)(null);
	const [targetTransferClassId, setTargetTransferClassId] = (0, import_react.useState)("");
	const [selectedStudentIdsForTransfer, setSelectedStudentIdsForTransfer] = (0, import_react.useState)([]);
	const [selectedClassForSubjects, setSelectedClassForSubjects] = (0, import_react.useState)(null);
	const [newSubjectToAssign, setNewSubjectToAssign] = (0, import_react.useState)("MATHEMATICS");
	const [newTeacherForSubject, setNewTeacherForSubject] = (0, import_react.useState)(1);
	const [newSubjectIsElective, setNewSubjectIsElective] = (0, import_react.useState)(false);
	const handleOpenCreateClass = () => {
		setEditingClassId(null);
		setClassForm({
			class_name: "",
			section: "",
			batch_name: batches[0]?.batch_name || "Batch 2025-2026",
			academic_year: "2025-2026",
			room_number: `Room ${100 + classes.length + 1}`,
			capacity: 35,
			shift: "Morning",
			class_teacher_id: teacherProfile?.teacher_id || teachers[0]?.teacher_id || 1,
			status: "active",
			description: ""
		});
		setIsClassModalOpen(true);
	};
	const handleOpenEditClass = (c) => {
		setEditingClassId(c.class_id);
		setClassForm({
			class_name: c.class_name,
			section: c.section,
			batch_name: c.batch_name || "Batch 2025-2026",
			academic_year: c.academic_year || "2025-2026",
			room_number: c.room_number || "",
			capacity: c.capacity || 35,
			shift: c.shift || "Morning",
			class_teacher_id: c.class_teacher_id || teacherProfile?.teacher_id || 1,
			status: c.status || "active",
			description: c.description || ""
		});
		setIsClassModalOpen(true);
	};
	const handleSaveClass = (e) => {
		e.preventDefault();
		if (!classForm.class_name.trim() || !classForm.section.trim()) {
			showToast("Class name and section are required.", "error");
			return;
		}
		const teacherObj = teachers.find((t) => t.teacher_id === Number(classForm.class_teacher_id));
		const teacherName = teacherObj ? `${teacherObj.first_name} ${teacherObj.last_name}` : void 0;
		if (editingClassId !== null) {
			if (dbStore.updateClass(editingClassId, {
				class_name: classForm.class_name.trim(),
				section: classForm.section.trim(),
				batch_name: classForm.batch_name,
				academic_year: classForm.academic_year,
				room_number: classForm.room_number.trim(),
				capacity: Number(classForm.capacity) || 35,
				shift: classForm.shift,
				class_teacher_id: Number(classForm.class_teacher_id),
				class_teacher_name: teacherName,
				status: classForm.status,
				description: classForm.description.trim()
			})) showToast(`Class "${classForm.class_name} - ${classForm.section}" updated successfully.`);
		} else {
			const teacherDiv = userRole === "teacher" && teacherProfile ? teacherProfile.section_division && teacherProfile.section_division !== "ALL" ? teacherProfile.section_division : dbStore.getTeacherAssignedDivisions(teacherProfile.teacher_id)[0] : void 0;
			const newClass = dbStore.addClass({
				class_name: classForm.class_name.trim(),
				section: classForm.section.trim(),
				batch_name: classForm.batch_name,
				academic_year: classForm.academic_year,
				room_number: classForm.room_number.trim(),
				capacity: Number(classForm.capacity) || 35,
				shift: classForm.shift,
				class_teacher_id: Number(classForm.class_teacher_id),
				class_teacher_name: teacherName,
				status: classForm.status,
				description: classForm.description.trim(),
				...teacherDiv ? { section_division: teacherDiv } : {}
			});
			showToast(`Class "${newClass.class_name} - ${newClass.section}" created successfully!`);
		}
		setIsClassModalOpen(false);
		refreshData();
	};
	const handleDeleteClass = (c) => {
		const res = dbStore.deleteClass(c.class_id);
		setConfirmDeleteClassId(null);
		showToast(res.message);
		refreshData();
		if (selectedClassForRoster?.class_id === c.class_id) setSelectedClassForRoster(null);
	};
	const handleOpenCreateBatch = () => {
		setEditingBatchId(null);
		setBatchForm({
			batch_name: "",
			academic_year: "2025-2026",
			start_date: "2025-09-01",
			end_date: "2026-06-30",
			shift: "Morning",
			status: "active",
			teacher_in_charge_id: teacherProfile?.teacher_id || teachers[0]?.teacher_id || 1,
			description: ""
		});
		setIsBatchModalOpen(true);
	};
	const handleOpenEditBatch = (b) => {
		setEditingBatchId(b.batch_id);
		setBatchForm({
			batch_name: b.batch_name,
			academic_year: b.academic_year,
			start_date: b.start_date || "2025-09-01",
			end_date: b.end_date || "2026-06-30",
			shift: b.shift,
			status: b.status,
			teacher_in_charge_id: b.teacher_in_charge_id || teacherProfile?.teacher_id || 1,
			description: b.description || ""
		});
		setIsBatchModalOpen(true);
	};
	const handleSaveBatch = (e) => {
		e.preventDefault();
		if (!batchForm.batch_name.trim() || !batchForm.academic_year.trim()) {
			showToast("Batch name and academic year are required.", "error");
			return;
		}
		const teacherObj = teachers.find((t) => t.teacher_id === Number(batchForm.teacher_in_charge_id));
		const teacherName = teacherObj ? `${teacherObj.first_name} ${teacherObj.last_name}` : void 0;
		if (editingBatchId !== null) {
			if (dbStore.updateBatch(editingBatchId, {
				batch_name: batchForm.batch_name.trim(),
				academic_year: batchForm.academic_year.trim(),
				start_date: batchForm.start_date,
				end_date: batchForm.end_date,
				shift: batchForm.shift,
				status: batchForm.status,
				teacher_in_charge_id: Number(batchForm.teacher_in_charge_id),
				teacher_name: teacherName,
				description: batchForm.description.trim()
			})) showToast(`Batch "${batchForm.batch_name}" successfully updated.`);
		} else {
			const newB = dbStore.addBatch({
				batch_name: batchForm.batch_name.trim(),
				academic_year: batchForm.academic_year.trim(),
				start_date: batchForm.start_date,
				end_date: batchForm.end_date,
				shift: batchForm.shift,
				status: batchForm.status,
				teacher_in_charge_id: Number(batchForm.teacher_in_charge_id),
				teacher_name: teacherName,
				description: batchForm.description.trim(),
				class_ids: []
			});
			showToast(`New Batch "${newB.batch_name}" created successfully!`);
		}
		setIsBatchModalOpen(false);
		refreshData();
	};
	const handleDeleteBatch = (b) => {
		const res = dbStore.deleteBatch(b.batch_id);
		setConfirmDeleteBatchId(null);
		showToast(res.message);
		refreshData();
	};
	const handleExecuteTransfer = () => {
		if (!targetTransferClassId) {
			showToast("Please select a destination class.", "error");
			return;
		}
		if (selectedStudentIdsForTransfer.length === 0) {
			showToast("Please select at least one student to transfer.", "error");
			return;
		}
		const targetClass = classes.find((c) => c.class_id === Number(targetTransferClassId));
		dbStore.transferStudentsBatch(selectedStudentIdsForTransfer, Number(targetTransferClassId));
		showToast(`Transferred ${selectedStudentIdsForTransfer.length} student(s) to ${targetClass?.class_name} (${targetClass?.section}).`);
		setSelectedStudentIdsForTransfer([]);
		setTargetTransferClassId("");
		refreshData();
		if (selectedClassForRoster) {
			const updated = dbStore.getClassById(selectedClassForRoster.class_id);
			setSelectedClassForRoster(updated || null);
		}
	};
	const filteredClasses = classes.filter((c) => {
		const q = searchQuery.toLowerCase();
		const matchesSearch = c.class_name.toLowerCase().includes(q) || c.section.toLowerCase().includes(q) || c.batch_name && c.batch_name.toLowerCase().includes(q) || c.class_teacher_name && c.class_teacher_name.toLowerCase().includes(q) || c.room_number && c.room_number.toLowerCase().includes(q);
		const matchesBatch = filterBatch === "all" || c.batch_name === filterBatch;
		const matchesDiv = filterDivision === "ALL" || dbStore.getClassDivision(c) === filterDivision;
		const matchesShift = filterShift === "all" || c.shift === filterShift;
		const matchesStatus = filterStatus === "all" || c.status === filterStatus;
		const matchesTeacher = !onlyMyClasses || teacherProfile && c.class_teacher_id === teacherProfile.teacher_id;
		return matchesSearch && matchesBatch && matchesDiv && matchesShift && matchesStatus && matchesTeacher;
	});
	const filteredBatches = batches.filter((b) => {
		const q = searchQuery.toLowerCase();
		const matchesSearch = b.batch_name.toLowerCase().includes(q) || b.academic_year.toLowerCase().includes(q) || b.teacher_name && b.teacher_name.toLowerCase().includes(q) || b.description && b.description.toLowerCase().includes(q);
		const matchesShift = filterShift === "all" || b.shift === filterShift;
		const matchesStatus = filterStatus === "all" || b.status === filterStatus;
		return matchesSearch && matchesShift && matchesStatus;
	});
	const totalStudentsEnrolled = classes.reduce((sum, c) => sum + (c.total_students || 0), 0);
	const totalCapacity = classes.reduce((sum, c) => sum + (c.capacity || 0), 0);
	const utilizationRate = totalCapacity > 0 ? Math.round(totalStudentsEnrolled / totalCapacity * 100) : 0;
	const activeBatchesCount = batches.filter((b) => b.status === "active").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			notification && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `p-3.5 rounded-xl border flex items-center justify-between text-xs transition-all shadow-sm ${notification.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-rose-50 border-rose-200 text-rose-800"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 font-medium",
					children: [notification.type === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-rose-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: notification.message })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setNotification(null),
					className: "text-slate-400 hover:text-slate-600 ml-4 cursor-pointer",
					children: "×"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 bg-gradient-to-r from-indigo-900 via-indigo-850 to-slate-900 rounded-2xl text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-indigo-800/80 text-indigo-200 text-[11px] font-semibold mb-2 border border-indigo-700/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Academic Cohort & Stream Architecture" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xl sm:text-2xl font-bold tracking-tight text-white",
						children: "Class & Batch Management"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-indigo-200/80 mt-1 max-w-2xl leading-relaxed",
						children: "Create, configure, and edit academic grades, division sections, and student cohort batches. Changes immediately synchronize to the attendance registry and examination marks entry."
					})
				] }), userRole === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2.5 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleOpenCreateClass,
						className: "flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer hover:shadow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create New Class" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleOpenCreateBatch,
						className: "flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-semibold transition-all cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-indigo-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "New Batch / Cohort" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-slate-500 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium",
									children: "Academic Classes"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-4 h-4 text-indigo-600" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-bold text-slate-900 font-mono",
								children: classes.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-slate-500 mt-1",
								children: [classes.filter((c) => c.status === "active").length, " active streams"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-slate-500 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium",
									children: "Batches / Cohorts"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-purple-600" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-bold text-slate-900 font-mono",
								children: batches.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-slate-500 mt-1",
								children: [activeBatchesCount, " active academic years"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-slate-500 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium",
									children: "Enrolled Students"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-4 h-4 text-emerald-600" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-bold text-slate-900 font-mono",
								children: totalStudentsEnrolled
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-slate-500 mt-1",
								children: "Across all class divisions"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200 shadow-2xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-slate-500 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium",
									children: "Seat Capacity"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoorOpen, { className: "w-4 h-4 text-amber-600" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-2xl font-bold text-slate-900 font-mono",
								children: [utilizationRate, "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-slate-500 mt-1",
								children: [
									totalStudentsEnrolled,
									" / ",
									totalCapacity,
									" desks filled"
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setViewTab("classes"),
							className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${viewTab === "classes" ? "bg-white text-indigo-950 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Classes & Sections (",
								classes.length,
								")"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setViewTab("batches"),
							className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${viewTab === "batches" ? "bg-white text-indigo-950 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-purple-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Academic Batches & Cohorts (",
								batches.length,
								")"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setViewTab("combinations"),
							className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${viewTab === "combinations" ? "bg-white text-indigo-950 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-indigo-600" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Subject Combination Batches" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-1.5 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] rounded font-mono font-bold",
									children: "New"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setViewTab("transfers"),
							className: `flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${viewTab === "transfers" ? "bg-white text-indigo-950 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Student Reallocation & Transfers" })]
						})
					]
				}), teacherProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer self-start sm:self-auto bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: onlyMyClasses,
						onChange: (e) => setOnlyMyClasses(e.target.checked),
						className: "rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Filter to My Assigned Classes" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 bg-white rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1 max-w-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-4 h-4 text-slate-400 absolute left-3 top-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						value: searchQuery,
						onChange: (e) => setSearchQuery(e.target.value),
						placeholder: viewTab === "classes" ? "Search by class name, section, room, or teacher..." : "Search batches, academic year, notes...",
						className: "w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						viewTab === "classes" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 font-medium",
								children: "Section:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: filterDivision,
								onChange: (e) => setFilterDivision(e.target.value),
								className: "px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ALL",
										children: "All Sections"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ECE",
										children: "ECE"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "PRIMARY",
										children: "Primary"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "SECONDARY",
										children: "Secondary"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 font-medium",
								children: "Batch:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: filterBatch,
								onChange: (e) => setFilterBatch(e.target.value),
								className: "px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Batches"
								}), batches.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: b.batch_name,
									children: b.batch_name
								}, b.batch_id))]
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 font-medium",
								children: "Shift:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: filterShift,
								onChange: (e) => setFilterShift(e.target.value),
								className: "px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All Shifts"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Morning",
										children: "Morning"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Afternoon",
										children: "Afternoon"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Full Day",
										children: "Full Day"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-slate-500 font-medium",
								children: "Status:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: filterStatus,
								onChange: (e) => setFilterStatus(e.target.value),
								className: "px-2.5 py-1.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "active",
										children: "Active"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "archived",
										children: "Archived / Past"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "upcoming",
										children: "Upcoming"
									})
								]
							})]
						})
					]
				})]
			}),
			viewTab === "classes" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-slate-500 font-medium",
						children: [
							"Showing ",
							filteredClasses.length,
							" of ",
							classes.length,
							" academic classes"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [userRole === "admin" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowDeletedClassRecovery(true),
							className: "flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 rounded-lg border border-amber-200 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Recover Deleted Class" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleOpenCreateClass,
							className: "flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg border border-indigo-200 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Class / Section" })]
						})]
					})]
				}), filteredClasses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-12 text-center bg-white rounded-xl border border-slate-200 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-10 h-10 text-slate-300 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-slate-700",
							children: "No classes found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 max-w-sm mx-auto",
							children: "No classes match your current search and filter criteria. You can create a new class or reset your filters."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleOpenCreateClass,
							className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-500 cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create New Class" })]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
					children: filteredClasses.map((c) => {
						const enrolled = c.total_students || 0;
						const capacity = c.capacity || 35;
						const pct = Math.round(enrolled / capacity * 100);
						const isOverCapacity = enrolled > capacity;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 bg-white rounded-xl border border-slate-200 shadow-2xs hover:border-indigo-300 hover:shadow-sm transition-all flex flex-col justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 flex-wrap",
										children: [
											(() => {
												const clsDiv = dbStore.getClassDivision(c);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `px-2 py-0.5 text-[10px] font-bold uppercase rounded border ${clsDiv === "ECE" ? "bg-pink-50 text-pink-700 border-pink-200" : clsDiv === "PRIMARY" ? "bg-amber-50 text-amber-800 border-amber-200" : "bg-blue-50 text-blue-800 border-blue-200"}`,
													children: clsDiv
												});
											})(),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-indigo-50 text-indigo-800 border border-indigo-100",
												children: c.section
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 text-[10px] font-medium rounded bg-slate-100 text-slate-600",
												children: c.shift || "Morning"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-2 py-0.5 text-[10px] font-bold rounded capitalize ${c.status === "archived" ? "bg-slate-100 text-slate-500" : c.status === "upcoming" ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`,
										children: c.status || "active"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-base font-bold text-slate-900 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.class_name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-mono text-slate-400",
										children: ["#", c.class_id]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs text-indigo-700 font-medium mt-0.5 flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3 h-3" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.batch_name || "Batch 2025-2026" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-slate-400",
											children: [
												"(",
												c.academic_year || "2025-2026",
												")"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400",
												children: "Classroom:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-slate-800 flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoorOpen, { className: "w-3.5 h-3.5 text-slate-400" }), c.room_number || "Room 101"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400",
												children: "Lead Teacher:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-slate-800 flex items-center gap-1 truncate max-w-[170px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-indigo-500" }), c.class_teacher_name || "Unassigned"]
											})]
										}),
										c.description && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-slate-500 italic mt-1 line-clamp-2",
											children: [
												"\"",
												c.description,
												"\""
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 pt-3 border-t border-slate-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs mb-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500 font-medium",
											children: "Enrollment Capacity"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `font-mono font-bold ${isOverCapacity ? "text-rose-600" : "text-slate-800"}`,
											children: [
												enrolled,
												" / ",
												capacity,
												" (",
												pct,
												"%)"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full bg-slate-100 h-1.5 rounded-full overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `h-full rounded-full transition-all ${pct >= 95 ? "bg-amber-500" : pct > 100 ? "bg-rose-500" : "bg-indigo-600"}`,
											style: { width: `${Math.min(100, pct)}%` }
										})
									})]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setSelectedClassForRoster(c),
											className: "px-2 py-1 text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer flex items-center gap-1",
											title: "View student roster and reassign students",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Roster (",
												enrolled,
												")"
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => {
												const div = dbStore.getClassDivision(c);
												const divSubs = dbStore.getSubjectsForDivision(div);
												const compatTeachers = teachers.filter((t) => !t.section_division || t.section_division === "ALL" || String(t.section_division).toUpperCase().trim() === div);
												if (divSubs[0]) setNewSubjectToAssign(divSubs[0].name);
												if (compatTeachers[0]) setNewTeacherForSubject(compatTeachers[0].teacher_id);
												setSelectedClassForSubjects(c);
											},
											className: "px-2 py-1 text-xs font-semibold text-purple-700 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer flex items-center gap-1",
											title: "View all subjects in this class",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Subjects (",
												dbStore.getClassSubjects(c.class_id).length,
												")"
											] })]
										}),
										onNavigateToExams && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => onNavigateToExams(c.class_id),
											className: "px-2 py-1 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer flex items-center gap-1",
											title: "Open Master Marks Script for all subjects in this class",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Marks Script" })]
										}),
										onNavigateToAttendance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => onNavigateToAttendance(c.class_id),
											className: "px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer flex items-center gap-1",
											title: "Open Attendance Register for this class",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Roll Call" })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1",
									children: confirmDeleteClassId === c.class_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-lg",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold text-rose-800",
												children: "Delete?"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleDeleteClass(c),
												className: "px-1.5 py-0.5 bg-rose-600 text-white rounded text-[10px] font-bold cursor-pointer",
												children: "Yes"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirmDeleteClassId(null),
												className: "px-1.5 py-0.5 bg-white border border-slate-200 text-slate-600 rounded text-[10px] cursor-pointer",
												children: "No"
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleOpenEditClass(c),
										className: "p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer",
										title: "Edit Class Information",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setConfirmDeleteClassId(c.class_id),
										className: "p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer",
										title: "Delete Class",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})] })
								})]
							})]
						}, c.class_id);
					})
				})]
			}),
			viewTab === "batches" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-slate-500 font-medium",
						children: [
							"Showing ",
							filteredBatches.length,
							" of ",
							batches.length,
							" academic batches & cohorts"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleOpenCreateBatch,
						className: "flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create New Batch" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
					children: filteredBatches.map((b) => {
						const linkedClasses = classes.filter((c) => b.class_ids && b.class_ids.includes(c.class_id) || c.batch_name === b.batch_name);
						const batchTotalStudents = linkedClasses.reduce((acc, c) => acc + (c.total_students || 0), 0);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 bg-white rounded-xl border border-slate-200 shadow-2xs hover:border-purple-300 transition-all flex flex-col justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 mb-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 text-[10px] font-bold rounded bg-purple-50 text-purple-800 border border-purple-100",
										children: b.academic_year
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `px-2 py-0.5 text-[10px] font-bold rounded capitalize ${b.status === "graduated" ? "bg-slate-100 text-slate-600" : b.status === "upcoming" ? "bg-amber-50 text-amber-700 border border-amber-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`,
										children: b.status
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold text-slate-900",
									children: b.batch_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs text-slate-500 mt-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-slate-400" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [b.shift, " Shift"] }),
										b.start_date && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"· ",
											b.start_date.slice(0, 4),
											" – ",
											b.end_date?.slice(0, 4)
										] })
									]
								}),
								b.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 mt-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100",
									children: b.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400",
												children: "Teacher in Charge:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-slate-800",
												children: b.teacher_name || "Dr. Elena Morrison"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400",
												children: "Total Enrollment:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold font-mono text-purple-700",
												children: [batchTotalStudents, " Students"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-slate-400 block mb-1",
											children: [
												"Associated Classes (",
												linkedClasses.length,
												"):"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-wrap gap-1",
											children: linkedClasses.length > 0 ? linkedClasses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px] font-medium",
												children: [
													c.class_name,
													" (",
													c.section,
													")"
												]
											}, c.class_id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400 italic text-[11px]",
												children: "No active classes mapped yet"
											})
										})] })
									]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 pt-3 border-t border-slate-100 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setFilterBatch(b.batch_name);
										setViewTab("classes");
									},
									className: "text-xs font-semibold text-purple-700 hover:text-purple-900 flex items-center gap-1 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Filter Classes →" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-1",
									children: confirmDeleteBatchId === b.batch_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-lg",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] font-semibold text-rose-800",
												children: "Delete?"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleDeleteBatch(b),
												className: "px-1.5 py-0.5 bg-rose-600 text-white rounded text-[10px] font-bold cursor-pointer",
												children: "Yes"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirmDeleteBatchId(null),
												className: "px-1.5 py-0.5 bg-white border border-slate-200 text-slate-600 rounded text-[10px] cursor-pointer",
												children: "No"
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleOpenEditBatch(b),
										className: "p-1.5 text-slate-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer",
										title: "Edit Batch",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => setConfirmDeleteBatchId(b.batch_id),
										className: "p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer",
										title: "Delete Batch",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})] })
								})]
							})]
						}, b.batch_id);
					})
				})]
			}),
			viewTab === "combinations" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectCombinationsModule, { userRole }),
			viewTab === "transfers" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 bg-white rounded-xl border border-slate-200 space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-bold text-slate-900",
					children: "Batch & Class Student Reallocation Tool"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500",
					children: "Quickly reassign or promote students between classes, sections, and academic batches."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 uppercase tracking-wider",
								children: "1. Select Source Class / Cohort"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								onChange: (e) => {
									const cId = Number(e.target.value);
									const cls = classes.find((c) => c.class_id === cId);
									setSelectedClassForRoster(cls || null);
									setSelectedStudentIdsForTransfer([]);
								},
								value: selectedClassForRoster?.class_id || "",
								className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "-- Choose Class to View Students --"
								}), classes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c.class_id,
									children: [
										c.class_name,
										" · ",
										c.section,
										" (",
										c.batch_name || "Standard",
										" – ",
										c.total_students || 0,
										" students)"
									]
								}, c.class_id))]
							}),
							selectedClassForRoster && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-slate-200 rounded-xl p-3 space-y-2 bg-slate-50/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs pb-2 border-b border-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-slate-800",
										children: [
											"Students in ",
											selectedClassForRoster.class_name,
											" (",
											selectedClassForRoster.section,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => {
											const classStuds = students.filter((s) => s.class_id === selectedClassForRoster.class_id).map((s) => s.student_id);
											if (selectedStudentIdsForTransfer.length === classStuds.length) setSelectedStudentIdsForTransfer([]);
											else setSelectedStudentIdsForTransfer(classStuds);
										},
										className: "text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer",
										children: selectedStudentIdsForTransfer.length > 0 ? "Deselect All" : "Select All"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-h-64 overflow-y-auto space-y-1.5 pr-1",
									children: [students.filter((s) => s.class_id === selectedClassForRoster.class_id).map((s) => {
										const isSelected = selectedStudentIdsForTransfer.includes(s.student_id);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: `flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer border transition-colors ${isSelected ? "bg-indigo-50 border-indigo-200 text-indigo-900 font-medium" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: isSelected,
													onChange: (e) => {
														if (e.target.checked) setSelectedStudentIdsForTransfer((prev) => [...prev, s.student_id]);
														else setSelectedStudentIdsForTransfer((prev) => prev.filter((id) => id !== s.student_id));
													},
													className: "rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold",
													children: [
														s.first_name,
														" ",
														s.last_name
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px] text-slate-400 font-mono ml-2",
													children: [
														"(",
														s.admission_no,
														")"
													]
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-slate-400 font-mono",
												children: s.gender
											})]
										}, s.student_id);
									}), students.filter((s) => s.class_id === selectedClassForRoster.class_id).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-400 italic py-4 text-center",
										children: "No students enrolled in this class yet."
									})]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-slate-700 uppercase tracking-wider",
								children: "2. Target Destination Class"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: targetTransferClassId,
								onChange: (e) => setTargetTransferClassId(e.target.value ? Number(e.target.value) : ""),
								className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "-- Choose Destination Class --"
								}), classes.filter((c) => c.class_id !== selectedClassForRoster?.class_id).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c.class_id,
									children: [
										c.class_name,
										" · ",
										c.section,
										" (",
										c.batch_name || "Standard",
										" – Capacity:",
										" ",
										c.total_students || 0,
										"/",
										c.capacity,
										")"
									]
								}, c.class_id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-indigo-50/60 border border-indigo-100 rounded-xl text-xs space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 font-bold text-indigo-950",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Transfer Confirmation" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 text-slate-700 text-[11px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												"Selected for Move:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
													className: "text-indigo-800 font-mono",
													children: [selectedStudentIdsForTransfer.length, " student(s)"]
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												"Source:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-slate-900",
													children: selectedClassForRoster ? `${selectedClassForRoster.class_name} (${selectedClassForRoster.section})` : "None"
												})
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												"Destination:",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-slate-900",
													children: classes.find((c) => c.class_id === Number(targetTransferClassId)) ? `${classes.find((c) => c.class_id === Number(targetTransferClassId))?.class_name} (${classes.find((c) => c.class_id === Number(targetTransferClassId))?.section})` : "None"
												})
											] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: selectedStudentIdsForTransfer.length === 0 || !targetTransferClassId,
										onClick: handleExecuteTransfer,
										className: "w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold rounded-lg text-xs shadow-sm transition-colors cursor-pointer",
										children: [
											"Execute Batch Transfer (",
											selectedStudentIdsForTransfer.length,
											")"
										]
									})
								]
							})
						]
					})]
				})]
			}),
			isClassModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-5 animate-in fade-in zoom-in-95 duration-150",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3 border-b border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-slate-900",
							children: editingClassId !== null ? "Edit Academic Class" : "Create New Class & Section"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Configure class nomenclature, room, capacity, and instructor"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setIsClassModalOpen(false),
							className: "text-slate-400 hover:text-slate-600 p-1 rounded-lg text-lg leading-none cursor-pointer",
							children: "×"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveClass,
						className: "space-y-4 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Class Name *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: classForm.class_name,
									onChange: (e) => setClassForm({
										...classForm,
										class_name: e.target.value
									}),
									placeholder: "e.g. Grade 10, FORM 2, Year 8",
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Section / Stream *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: classForm.section,
									onChange: (e) => setClassForm({
										...classForm,
										section: e.target.value
									}),
									placeholder: "e.g. Section A, Green, Diamond",
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Batch / Cohort"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: classForm.batch_name,
									onChange: (e) => setClassForm({
										...classForm,
										batch_name: e.target.value
									}),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500",
									children: [batches.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: b.batch_name,
										children: [
											b.batch_name,
											" (",
											b.academic_year,
											")"
										]
									}, b.batch_id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Batch 2025-2026",
										children: "Batch 2025-2026"
									})]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Academic Session"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: classForm.academic_year,
									onChange: (e) => setClassForm({
										...classForm,
										academic_year: e.target.value
									}),
									placeholder: "2025-2026",
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Classroom / Room No."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: classForm.room_number,
									onChange: (e) => setClassForm({
										...classForm,
										room_number: e.target.value
									}),
									placeholder: "e.g. Room 101, Science Lab B",
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Max Capacity (Desks)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: "1",
									max: "100",
									value: classForm.capacity,
									onChange: (e) => setClassForm({
										...classForm,
										capacity: Number(e.target.value)
									}),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Lead Class Teacher"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: classForm.class_teacher_id,
									onChange: (e) => setClassForm({
										...classForm,
										class_teacher_id: Number(e.target.value)
									}),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500",
									children: teachers.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: t.teacher_id,
										children: [
											t.first_name,
											" ",
											t.last_name,
											" (",
											t.subject,
											")"
										]
									}, t.teacher_id))
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Shift / Timing"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: classForm.shift,
									onChange: (e) => setClassForm({
										...classForm,
										shift: e.target.value
									}),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Morning",
											children: "Morning (8:00 AM - 1:30 PM)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Afternoon",
											children: "Afternoon (1:30 PM - 6:00 PM)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Full Day",
											children: "Full Day (8:30 AM - 3:30 PM)"
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-semibold mb-1",
								children: "Lifecycle Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-4",
								children: [
									"active",
									"upcoming",
									"archived"
								].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-1.5 cursor-pointer capitalize",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "radio",
										name: "status",
										checked: classForm.status === st,
										onChange: () => setClassForm({
											...classForm,
											status: st
										}),
										className: "text-indigo-600 focus:ring-indigo-500"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: st })]
								}, st))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-semibold mb-1",
								children: "Class Notes / Syllabus Focus"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: classForm.description,
								onChange: (e) => setClassForm({
									...classForm,
									description: e.target.value
								}),
								placeholder: "Optional brief description of this cohort focus or subject specialization...",
								className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 border-t border-slate-100 flex items-center justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setIsClassModalOpen(false),
									className: "px-3.5 py-2 text-slate-600 hover:text-slate-800 font-semibold cursor-pointer",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg shadow-sm cursor-pointer",
									children: editingClassId !== null ? "Save Changes" : "Create Class"
								})]
							})
						]
					})]
				})
			}),
			isBatchModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-5 animate-in fade-in zoom-in-95 duration-150",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3 border-b border-slate-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-bold text-slate-900",
							children: editingBatchId !== null ? "Edit Academic Batch" : "Create New Batch / Cohort"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Define annual cohorts, session timelines, and supervisor"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setIsBatchModalOpen(false),
							className: "text-slate-400 hover:text-slate-600 p-1 rounded-lg text-lg leading-none cursor-pointer",
							children: "×"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveBatch,
						className: "space-y-4 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-semibold mb-1",
								children: "Batch / Cohort Name *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: batchForm.batch_name,
								onChange: (e) => setBatchForm({
									...batchForm,
									batch_name: e.target.value
								}),
								placeholder: "e.g. Batch 2025-2026, STEM Honors 2025",
								className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Academic Year *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: batchForm.academic_year,
									onChange: (e) => setBatchForm({
										...batchForm,
										academic_year: e.target.value
									}),
									placeholder: "2025-2026",
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Shift"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: batchForm.shift,
									onChange: (e) => setBatchForm({
										...batchForm,
										shift: e.target.value
									}),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Morning",
											children: "Morning"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Afternoon",
											children: "Afternoon"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Full Day",
											children: "Full Day"
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Session Start Date"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: batchForm.start_date,
									onChange: (e) => setBatchForm({
										...batchForm,
										start_date: e.target.value
									}),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-slate-700 font-semibold mb-1",
									children: "Session End Date"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: batchForm.end_date,
									onChange: (e) => setBatchForm({
										...batchForm,
										end_date: e.target.value
									}),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-semibold mb-1",
								children: "Teacher / Supervisor in Charge"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: batchForm.teacher_in_charge_id,
								onChange: (e) => setBatchForm({
									...batchForm,
									teacher_in_charge_id: Number(e.target.value)
								}),
								className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500",
								children: teachers.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: t.teacher_id,
									children: [
										t.first_name,
										" ",
										t.last_name,
										" (",
										t.subject,
										")"
									]
								}, t.teacher_id))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-semibold mb-1",
								children: "Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-4",
								children: [
									"active",
									"upcoming",
									"graduated"
								].map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-1.5 cursor-pointer capitalize",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "radio",
										name: "batch_status",
										checked: batchForm.status === st,
										onChange: () => setBatchForm({
											...batchForm,
											status: st
										}),
										className: "text-purple-600 focus:ring-purple-500"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: st })]
								}, st))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-slate-700 font-semibold mb-1",
								children: "Batch Description / Objectives"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: batchForm.description,
								onChange: (e) => setBatchForm({
									...batchForm,
									description: e.target.value
								}),
								placeholder: "Overview of this cohort curriculum, terms, and session...",
								className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 border-t border-slate-100 flex items-center justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setIsBatchModalOpen(false),
									className: "px-3.5 py-2 text-slate-600 hover:text-slate-800 font-semibold cursor-pointer",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg shadow-sm cursor-pointer",
									children: editingBatchId !== null ? "Update Batch" : "Create Batch"
								})]
							})
						]
					})]
				})
			}),
			selectedClassForRoster && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-4 animate-in fade-in zoom-in-95 duration-150",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pb-3 border-b border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base font-bold text-slate-900 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Class Roster: ", selectedClassForRoster.class_name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 text-xs rounded bg-indigo-100 text-indigo-800 font-mono font-bold",
									children: selectedClassForRoster.section
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500",
								children: [
									selectedClassForRoster.batch_name,
									" · Room ",
									selectedClassForRoster.room_number || "101",
									" · Teacher:",
									" ",
									selectedClassForRoster.class_teacher_name || "Dr. Elena Morrison"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedClassForRoster(null),
								className: "text-slate-400 hover:text-slate-600 p-1 rounded-lg text-lg leading-none cursor-pointer",
								children: "×"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Total Enrolled:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-slate-900",
										children: students.filter((s) => s.class_id === selectedClassForRoster.class_id).length
									}),
									" ",
									"students (Capacity: ",
									selectedClassForRoster.capacity,
									")"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												const classPupils = students.filter((s) => s.class_id === selectedClassForRoster.class_id);
												exportPupilsCsv({
													students: classPupils,
													classes,
													classLabel: `${selectedClassForRoster.class_name}_${selectedClassForRoster.section}`
												});
											},
											className: "text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-colors",
											title: "Export class pupils in 1:1 Bulk Import CSV format",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export (.csv)" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setShowBulkImport(true),
											className: "text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bulk Import Pupils" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => {
												handleOpenEditClass(selectedClassForRoster);
												setSelectedClassForRoster(null);
											},
											className: "text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit Class" })]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden max-h-72 overflow-y-auto",
								children: [students.filter((s) => s.class_id === selectedClassForRoster.class_id).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-white hover:bg-slate-50 flex items-center justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-bold text-slate-900",
										children: [
											s.first_name,
											" ",
											s.last_name
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[11px] text-slate-400 font-mono mt-0.5",
										children: [
											"ID: ",
											s.admission_no,
											" · Gender: ",
											s.gender,
											" · Guardian: ",
											s.parent_name || "N/A"
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setStudentToEdit(s),
												className: "p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer",
												title: "Edit Student Name & Details",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "w-3.5 h-3.5" })
											}),
											confirmDeleteStudentId === s.student_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-lg",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[10px] font-semibold text-rose-800",
														children: "Delete?"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															dbStore.deleteStudent(s.student_id);
															setConfirmDeleteStudentId(null);
															showToast(`Student ${s.first_name} ${s.last_name} removed.`);
															refreshData();
														},
														className: "px-1.5 py-0.5 bg-rose-600 text-white rounded text-[10px] font-bold cursor-pointer",
														children: "Yes"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setConfirmDeleteStudentId(null),
														className: "px-1.5 py-0.5 bg-white border border-slate-200 text-slate-600 rounded text-[10px] cursor-pointer",
														children: "No"
													})
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirmDeleteStudentId(s.student_id),
												className: "p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer",
												title: "Delete Student",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												defaultValue: "",
												onChange: (e) => {
													if (e.target.value) {
														const destClassId = Number(e.target.value);
														dbStore.assignStudentToClass(s.student_id, destClassId);
														const targetC = classes.find((c) => c.class_id === destClassId);
														showToast(`${s.first_name} ${s.last_name} moved to ${targetC?.class_name} (${targetC?.section}).`);
														refreshData();
													}
												},
												className: "px-2 py-1 text-[11px] border border-slate-200 rounded-lg text-slate-700 bg-slate-50 hover:bg-white cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Move →"
												}), classes.filter((c) => c.class_id !== selectedClassForRoster.class_id).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: c.class_id,
													children: [
														c.class_name,
														" (",
														c.section,
														")"
													]
												}, c.class_id))]
											})
										]
									})]
								}, s.student_id)), students.filter((s) => s.class_id === selectedClassForRoster.class_id).length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-8 text-center text-xs text-slate-400 italic",
									children: "No students currently allocated to this class."
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-slate-100 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setViewTab("transfers");
									setSelectedClassForRoster(selectedClassForRoster);
								},
								className: "text-xs font-semibold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bulk Transfer / Reallocate Students" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedClassForRoster(null),
								className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg cursor-pointer",
								children: "Close"
							})]
						})
					]
				})
			}),
			selectedClassForSubjects && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 space-y-4 my-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-slate-100 pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-2 bg-purple-50 text-purple-700 rounded-xl border border-purple-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-bold text-slate-900 text-sm",
									children: [
										"All Subjects in ",
										selectedClassForSubjects.class_name,
										" (",
										selectedClassForSubjects.section,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500",
									children: "Curriculum subject allocations, assigned faculty teachers, and marks script link"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedClassForSubjects(null),
								className: "p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 text-purple-900 font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total Subjects: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: dbStore.getClassSubjects(selectedClassForSubjects.class_id).length })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-bold text-[10px]",
										children: [dbStore.getClassSubjects(selectedClassForSubjects.class_id).filter((s) => !s.is_elective).length, " Compulsory"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]",
										children: [dbStore.getClassSubjects(selectedClassForSubjects.class_id).filter((s) => s.is_elective).length, " Elective"]
									})
								]
							}), onNavigateToExams && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const cid = selectedClassForSubjects.class_id;
									setSelectedClassForSubjects(null);
									onNavigateToExams(cid);
								},
								className: "px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-xs shadow-sm cursor-pointer flex items-center gap-1.5 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Open Class Master Mark Script" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden max-h-80 overflow-y-auto",
							children: dbStore.getClassSubjects(selectedClassForSubjects.class_id).map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-white hover:bg-slate-50 flex items-center justify-between gap-3 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "font-bold text-slate-900 flex items-center gap-2 flex-wrap",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sub.name }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600",
											children: sub.code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[10px] font-semibold px-1.5 py-0.5 rounded border ${sub.is_elective ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-indigo-50 text-indigo-700 border-indigo-200"}`,
											children: sub.is_elective ? "Elective" : "Compulsory"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-slate-500 mt-0.5 flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Dept: ", sub.department] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium text-indigo-700",
											children: ["Teacher: ", sub.teacher_name || "Faculty Assigned"]
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											dbStore.setClassSubjectType(selectedClassForSubjects.class_id, sub.name, !sub.is_elective);
											showToast(`${sub.name} marked as ${!sub.is_elective ? "Elective" : "Compulsory"}.`);
											refreshData();
										},
										className: `px-2 py-1 rounded text-[10px] font-bold border cursor-pointer transition ${sub.is_elective ? "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200" : "bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200"}`,
										children: ["Make ", sub.is_elective ? "Compulsory" : "Elective"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											dbStore.removeSubjectFromClass(selectedClassForSubjects.class_id, sub.name);
											showToast(`Removed ${sub.name} from class curriculum.`);
											refreshData();
										},
										className: "p-1 text-slate-400 hover:text-rose-600 rounded cursor-pointer",
										title: "Remove subject from this class",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})]
								})]
							}, sub.id))
						}),
						(() => {
							const clsDiv = dbStore.getClassDivision(selectedClassForSubjects);
							const divisionSubjects = dbStore.getSubjectsForDivision(clsDiv);
							const effectiveSubject = divisionSubjects.some((s) => s.name === newSubjectToAssign) ? newSubjectToAssign : divisionSubjects[0]?.name || "";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-slate-700 block text-[11px] uppercase tracking-wide",
										children: "Assign Additional Subject to this Class"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "px-2 py-0.5 rounded-full bg-purple-50 border border-purple-200 text-[10px] font-bold uppercase text-purple-700",
										children: [clsDiv, " Curriculum Only"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-4 gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: effectiveSubject,
											onChange: (e) => setNewSubjectToAssign(e.target.value),
											className: "px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white text-slate-800",
											children: divisionSubjects.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: s.name,
												children: [
													s.name,
													" (",
													s.code,
													")"
												]
											}, s.id))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: newTeacherForSubject,
											onChange: (e) => setNewTeacherForSubject(Number(e.target.value)),
											className: "px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white text-slate-800",
											children: teachers.filter((t) => {
												return !t.section_division || t.section_division === "ALL" || String(t.section_division).toUpperCase().trim() === clsDiv;
											}).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: t.teacher_id,
												children: [
													t.first_name,
													" ",
													t.last_name,
													" (",
													t.subject,
													")",
													t.section_division ? ` [${t.section_division}]` : ""
												]
											}, t.teacher_id))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: newSubjectIsElective ? "elective" : "compulsory",
											onChange: (e) => setNewSubjectIsElective(e.target.value === "elective"),
											className: "px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs bg-white text-slate-800 font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "compulsory",
												children: "Compulsory Subject"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "elective",
												children: "Elective Subject"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: !effectiveSubject,
											onClick: () => {
												if (!effectiveSubject) return;
												dbStore.assignSubjectToClass(selectedClassForSubjects.class_id, effectiveSubject, newTeacherForSubject, newSubjectIsElective);
												showToast(`Assigned ${effectiveSubject} (${newSubjectIsElective ? "Elective" : "Compulsory"}) to ${selectedClassForSubjects.class_name}.`);
												refreshData();
											},
											className: "px-3 py-1.5 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white rounded-lg font-bold text-xs cursor-pointer shadow-xs",
											children: "+ Assign to Class"
										})
									]
								})]
							});
						})(),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2 flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSelectedClassForSubjects(null),
								className: "px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg cursor-pointer",
								children: "Close"
							})
						})
					]
				})
			}),
			studentToEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditStudentModal, {
				student: studentToEdit,
				classes,
				parents: dbStore.getUsers().filter((u) => u.role === "parent"),
				onClose: () => setStudentToEdit(null),
				onUpdated: () => {
					refreshData();
					showToast(`Student ${studentToEdit.first_name} ${studentToEdit.last_name} updated successfully.`);
				},
				onDeleted: () => {
					refreshData();
					showToast(`Student record removed.`);
					if (selectedClassForRoster) {
						const updated = dbStore.getClassById(selectedClassForRoster.class_id);
						setSelectedClassForRoster(updated || null);
					}
				}
			}),
			showBulkImport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulkImportStudentsModal, {
				classes,
				defaultClassId: selectedClassForRoster?.class_id,
				onClose: () => setShowBulkImport(false),
				onImported: () => {
					refreshData();
					showToast("Bulk student enrollment completed.");
					if (selectedClassForRoster) {
						const updated = dbStore.getClassById(selectedClassForRoster.class_id);
						setSelectedClassForRoster(updated || null);
					}
				}
			}),
			showDeletedClassRecovery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeletedClassRecoveryModal, {
				onClose: () => setShowDeletedClassRecovery(false),
				onRecovered: (msg) => {
					refreshData();
					showToast(msg);
				}
			})
		]
	});
};
//#endregion
//#region src/components/teacher/TeacherDashboard.tsx
var LiveVideoLessonsModule = lazyWithRetry(() => __vitePreload(() => import("./LiveVideoLessonsModule-B1yHZWtw.js").then((m) => ({ default: m.LiveVideoLessonsModule })), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]), import.meta.url));
var COMM_SUB_MODULES = [
	"sms_management",
	"email_notifications",
	"internal_messaging",
	"parent_communication",
	"news_management",
	"discussion_groups",
	"polls",
	"reminders",
	"documents",
	"tasks"
];
var HR_SELF_SERVICE_MODULES = [
	"hr_leave",
	"hr_payslips",
	"hr_attendance",
	"hr_profiles",
	"hr_subject_association"
];
var TeacherDashboard = ({ initialTab, navSeq }) => {
	const { teacherProfile, currentUser } = useAuth();
	const canManageOnlineExams = dbStore.isUserAuthorized(currentUser, "can_manage_online_exams");
	const canEnterMarks = dbStore.isUserAuthorized(currentUser, "can_enter_marks");
	const canViewGrades = dbStore.isUserAuthorized(currentUser, "can_view_grades");
	const canManageAttendance = dbStore.isUserAuthorized(currentUser, "can_manage_attendance");
	const canViewAttendance = dbStore.isUserAuthorized(currentUser, "can_view_attendance");
	const canManageClasses = dbStore.isUserAuthorized(currentUser, "can_manage_classes");
	const canViewRoster = dbStore.isUserAuthorized(currentUser, "can_view_roster");
	const canAddStudents = dbStore.isUserAuthorized(currentUser, "can_add_students");
	const canManagePupils = dbStore.isUserAuthorized(currentUser, "can_manage_pupils");
	const canEnrollPupils = canAddStudents || canManagePupils;
	const canManageTimetable = dbStore.isUserAuthorized(currentUser, "can_manage_timetable");
	const canViewTimetable = dbStore.isUserAuthorized(currentUser, "can_view_timetable");
	const canManageMaterials = dbStore.isUserAuthorized(currentUser, "can_manage_materials");
	const canViewMaterials = dbStore.isUserAuthorized(currentUser, "can_view_materials");
	const canManageSyllabus = dbStore.isUserAuthorized(currentUser, "can_manage_syllabus");
	const canViewSyllabus = dbStore.isUserAuthorized(currentUser, "can_view_syllabus");
	const canBulkUpload = dbStore.isUserAuthorized(currentUser, "can_bulk_upload") && (canEnterMarks || canEnrollPupils);
	const canManageLiveLessons = dbStore.isUserAuthorized(currentUser, "can_manage_live_lessons");
	const canAccessDiscipline = dbStore.isUserAuthorized(currentUser, "can_access_discipline");
	const canAccessLibrary = dbStore.isUserAuthorized(currentUser, "can_access_library");
	const canAccessCampusLive = canManageLiveLessons || canAccessDiscipline || canAccessLibrary;
	const canViewNotices = dbStore.isUserAuthorized(currentUser, "can_view_notices");
	const canAccessCommunication = dbStore.isUserAuthorized(currentUser, "can_access_communication");
	const canAccessHrPortal = dbStore.isUserAuthorized(currentUser, "can_access_hr_portal");
	const canViewPayslips = dbStore.isUserAuthorized(currentUser, "can_view_payslips");
	const canViewFees = dbStore.isUserAuthorized(currentUser, "can_view_fees");
	const canManageFinance = dbStore.isUserAuthorized(currentUser, "can_manage_finance");
	const canViewAccounts = canViewFees || canManageFinance;
	const onlyAssignedClasses = !!currentUser?.privileges?.only_assigned_classes;
	const resolveCommSubModule = (tab) => {
		if (tab && COMM_SUB_MODULES.includes(tab)) return tab;
		return "internal_messaging";
	};
	const resolveHrSubModule = (tab) => {
		if (tab && HR_SELF_SERVICE_MODULES.includes(tab)) {
			if (tab === "hr_payslips" && !canViewPayslips && !canManageFinance) return "hr_leave";
			return tab;
		}
		return "hr_leave";
	};
	const resolveInitialModule = (tab) => {
		if (!tab || tab === "overview") return "overview";
		if (tab === "attendance" && (canManageAttendance || canViewAttendance) || tab === "roster" && canViewRoster || tab === "classes" && canManageClasses || tab === "classes_attendance" && (canManageAttendance || canViewAttendance || canViewRoster || canManageClasses)) return "classes_attendance";
		if (tab === "exams_hub" && (canEnterMarks || canViewGrades || canManageOnlineExams || canViewRoster) || tab === "teacher_reports" && (canViewGrades || canViewAttendance || canViewRoster) || tab === "online_cbt" && canManageOnlineExams || (tab === "marks" || tab === "exams" || tab === "exams_preview") && (canEnterMarks || canViewGrades)) return "exams_hub";
		if (tab === "curriculum_hub" || tab === "moe_zambia" || tab === "phonics" || tab === "syllabus_focus" && (canManageSyllabus || canViewSyllabus) || tab === "materials" && (canManageMaterials || canViewMaterials) || tab === "combinations" && (canManageClasses || canEnterMarks || canViewGrades)) return "curriculum_hub";
		if (tab === "timetable_hub" || tab === "calendar" || tab === "timetable" && (canManageTimetable || canViewTimetable)) return "timetable_hub";
		if (tab === "campus_live" && canAccessCampusLive || tab === "discipline" && canAccessDiscipline || tab === "library" && canAccessLibrary || (tab === "live_lessons" || tab === "whiteboard") && canManageLiveLessons) return "campus_live";
		if (tab === "notices" && (canViewNotices || canAccessCommunication) || canAccessCommunication && (tab === "communication" || COMM_SUB_MODULES.includes(tab))) return "communication";
		if (canAccessHrPortal && (tab === "hr_portal" || HR_SELF_SERVICE_MODULES.includes(tab))) return "hr_portal";
		if (canViewAccounts && [
			"accounts_hub",
			"finance",
			"fees",
			"student_fee_accounts",
			"fee_collection",
			"fee_defaulters"
		].includes(tab)) return "accounts_hub";
		return "no_access";
	};
	const [activeModule, setActiveModule] = (0, import_react.useState)(() => resolveInitialModule(initialTab));
	const [classesSubTab, setClassesSubTab] = (0, import_react.useState)(() => {
		if (initialTab === "roster" && canViewRoster) return "roster";
		if (initialTab === "classes" && canManageClasses) return "classes";
		return canManageAttendance || canViewAttendance ? "attendance" : canViewRoster ? "roster" : "classes";
	});
	const [examsSubTab, setExamsSubTab] = (0, import_react.useState)(() => {
		if (initialTab === "exams_preview" && (canEnterMarks || canViewGrades)) return "exams_preview";
		if (initialTab === "online_cbt" && canManageOnlineExams) return "online_cbt";
		if (initialTab === "teacher_reports" && (canViewGrades || canViewAttendance || canViewRoster)) return "teacher_reports";
		return canEnterMarks || canViewGrades ? "exams" : canManageOnlineExams ? "online_cbt" : "teacher_reports";
	});
	const [curriculumSubTab, setCurriculumSubTab] = (0, import_react.useState)(() => {
		if (initialTab === "moe_zambia") return "moe_zambia";
		if (initialTab === "materials" && (canManageMaterials || canViewMaterials)) return "materials";
		if (initialTab === "phonics") return "phonics";
		if (initialTab === "combinations" && (canManageClasses || canEnterMarks || canViewGrades)) return "combinations";
		return canManageSyllabus || canViewSyllabus ? "syllabus_focus" : "moe_zambia";
	});
	const [timetableSubTab, setTimetableSubTab] = (0, import_react.useState)(() => {
		if (initialTab === "calendar") return "calendar";
		return canManageTimetable || canViewTimetable ? "timetable" : "calendar";
	});
	const [campusLiveSubTab, setCampusLiveSubTab] = (0, import_react.useState)(() => {
		if (initialTab === "discipline" && canAccessDiscipline) return "discipline";
		if (initialTab === "library" && canAccessLibrary) return "library";
		return canManageLiveLessons ? "live_lessons" : canAccessDiscipline ? "discipline" : "library";
	});
	const [commSubTab, setCommSubTab] = (0, import_react.useState)(() => initialTab === "notices" || !canAccessCommunication ? "notices" : "comm_suite");
	const [commSubModule, setCommSubModule] = (0, import_react.useState)(() => resolveCommSubModule(initialTab));
	const [hrSubModule, setHrSubModule] = (0, import_react.useState)(() => resolveHrSubModule(initialTab));
	const [financeSectionTab, setFinanceSectionTab] = (0, import_react.useState)("student_fee_accounts");
	const [liveInitialView, setLiveInitialView] = (0, import_react.useState)(() => initialTab === "whiteboard" ? "whiteboard" : "lessons");
	const [studentToEdit, setStudentToEdit] = (0, import_react.useState)(null);
	const [showBulkImport, setShowBulkImport] = (0, import_react.useState)(false);
	const [bulkUploadTab, setBulkUploadTab] = (0, import_react.useState)("marks");
	const [showAddStudent, setShowAddStudent] = (0, import_react.useState)(false);
	const [showReportCardsModal, setShowReportCardsModal] = (0, import_react.useState)(false);
	const [rosterClassScope, setRosterClassScope] = (0, import_react.useState)("all_classes");
	const [pendingDeleteRosterId, setPendingDeleteRosterId] = (0, import_react.useState)(null);
	const [rosterDivisionFilter, setRosterDivisionFilter] = (0, import_react.useState)("ALL");
	const navigateTeacherTab = (tabKey) => {
		const mod = resolveInitialModule(tabKey);
		setActiveModule(mod);
		if (mod === "no_access") return;
		if (tabKey === "attendance" && (canManageAttendance || canViewAttendance)) setClassesSubTab("attendance");
		else if (tabKey === "roster" && canViewRoster) setClassesSubTab("roster");
		else if (tabKey === "classes" && canManageClasses) setClassesSubTab("classes");
		else if (tabKey === "exams_preview" && (canEnterMarks || canViewGrades)) setExamsSubTab("exams_preview");
		else if ((tabKey === "marks" || tabKey === "exams") && (canEnterMarks || canViewGrades)) setExamsSubTab("exams");
		else if (tabKey === "online_cbt" && canManageOnlineExams) setExamsSubTab("online_cbt");
		else if (tabKey === "teacher_reports" && (canViewGrades || canViewAttendance || canViewRoster)) setExamsSubTab("teacher_reports");
		else if (tabKey === "syllabus_focus" && (canManageSyllabus || canViewSyllabus)) setCurriculumSubTab("syllabus_focus");
		else if (tabKey === "moe_zambia") setCurriculumSubTab("moe_zambia");
		else if (tabKey === "materials" && (canManageMaterials || canViewMaterials)) setCurriculumSubTab("materials");
		else if (tabKey === "phonics") setCurriculumSubTab("phonics");
		else if (tabKey === "combinations" && (canManageClasses || canEnterMarks || canViewGrades)) setCurriculumSubTab("combinations");
		else if (tabKey === "timetable" && (canManageTimetable || canViewTimetable)) setTimetableSubTab("timetable");
		else if (tabKey === "calendar") setTimetableSubTab("calendar");
		else if ((tabKey === "live_lessons" || tabKey === "whiteboard") && canManageLiveLessons) {
			setLiveInitialView(tabKey === "whiteboard" ? "whiteboard" : "lessons");
			setCampusLiveSubTab("live_lessons");
		} else if (tabKey === "discipline" && canAccessDiscipline) setCampusLiveSubTab("discipline");
		else if (tabKey === "library" && canAccessLibrary) setCampusLiveSubTab("library");
		else if (tabKey === "notices" && (canViewNotices || canAccessCommunication)) setCommSubTab("notices");
		else if ((tabKey === "communication" || COMM_SUB_MODULES.includes(tabKey)) && canAccessCommunication) {
			setCommSubModule(resolveCommSubModule(tabKey));
			setCommSubTab("comm_suite");
		} else if ((tabKey === "hr_portal" || HR_SELF_SERVICE_MODULES.includes(tabKey)) && canAccessHrPortal) setHrSubModule(resolveHrSubModule(tabKey));
		else if (canViewAccounts && [
			"accounts_hub",
			"finance",
			"fees",
			"student_fee_accounts",
			"fee_collection",
			"fee_defaulters"
		].includes(tabKey)) {
			if (tabKey === "fee_collection" || tabKey === "fee_defaulters") setFinanceSectionTab(tabKey);
			else setFinanceSectionTab("student_fee_accounts");
		}
	};
	(0, import_react.useEffect)(() => {
		if (initialTab) navigateTeacherTab(initialTab);
	}, [initialTab, navSeq]);
	const getTeacherClassList = () => {
		if (teacherProfile) return dbStore.getTeacherClasses(teacherProfile.teacher_id);
		if (currentUser?.role === "teacher") return [];
		return dbStore.getClasses();
	};
	const [classes, setClasses] = (0, import_react.useState)(getTeacherClassList);
	const [selectedClassId, setSelectedClassId] = (0, import_react.useState)(classes[0]?.class_id || 0);
	const [selectedDate, setSelectedDate] = (0, import_react.useState)((/* @__PURE__ */ new Date()).toISOString().split("T")[0]);
	const lastActiveTermRef = import_react.useRef(dbStore.getCurrentTerm());
	const [selectedTerm, setSelectedTerm] = (0, import_react.useState)(() => dbStore.getCurrentTerm());
	(0, import_react.useEffect)(() => {
		const unsub = dbStore.subscribe(() => {
			const nextActive = dbStore.getCurrentTerm();
			if (nextActive !== lastActiveTermRef.current) {
				setSelectedTerm((prev) => dbStore.normalizeTermKey(prev) === dbStore.normalizeTermKey(lastActiveTermRef.current) ? nextActive : prev);
				lastActiveTermRef.current = nextActive;
			}
			const updatedClasses = getTeacherClassList();
			setClasses(updatedClasses);
			if (updatedClasses.length > 0 && !updatedClasses.some((c) => c.class_id === selectedClassId)) setSelectedClassId(updatedClasses[0].class_id);
			else if (updatedClasses.length === 0 && selectedClassId !== 0) setSelectedClassId(0);
		});
		return () => unsub();
	}, [
		selectedClassId,
		onlyAssignedClasses,
		teacherProfile
	]);
	const [attendanceList, setAttendanceList] = (0, import_react.useState)([]);
	const selectedSubject = teacherProfile?.subject || "MATHEMATICS";
	const [autoSaveStatus, setAutoSaveStatus] = (0, import_react.useState)("saved");
	const [lastSavedTime, setLastSavedTime] = (0, import_react.useState)("just now");
	const [notification, setNotification] = (0, import_react.useState)(null);
	const loadAttendance = () => {
		if (!classes.some((c) => c.class_id === selectedClassId)) {
			setAttendanceList([]);
			return;
		}
		const classStudents = dbStore.getStudents().filter((s) => s.class_id === selectedClassId);
		const existing = dbStore.getAttendance();
		const list = classStudents.map((s) => {
			const rec = existing.find((a) => a.student_id === s.student_id && a.date === selectedDate);
			return {
				student_id: s.student_id,
				first_name: s.first_name,
				last_name: s.last_name,
				admission_no: s.admission_no,
				status: rec ? rec.status : "present",
				remarks: rec?.remarks || ""
			};
		});
		setAttendanceList(list);
	};
	(0, import_react.useEffect)(() => {
		loadAttendance();
	}, [
		selectedClassId,
		selectedDate,
		selectedTerm,
		classes
	]);
	const handleStatusChange = (studentId, status) => {
		setAutoSaveStatus("saving");
		const updated = attendanceList.map((item) => item.student_id === studentId ? {
			...item,
			status
		} : item);
		setAttendanceList(updated);
		dbStore.recordAttendanceBatch(updated.map((a) => ({
			student_id: a.student_id,
			status: a.status,
			remarks: a.remarks
		})), selectedDate, selectedTerm);
		setTimeout(() => {
			setAutoSaveStatus("saved");
			setLastSavedTime((/* @__PURE__ */ new Date()).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit"
			}));
		}, 150);
	};
	const handleMarkAll = (status) => {
		setAutoSaveStatus("saving");
		const updated = attendanceList.map((item) => ({
			...item,
			status
		}));
		setAttendanceList(updated);
		dbStore.recordAttendanceBatch(updated.map((a) => ({
			student_id: a.student_id,
			status: a.status,
			remarks: a.remarks
		})), selectedDate, selectedTerm);
		setTimeout(() => {
			setAutoSaveStatus("saved");
			setLastSavedTime((/* @__PURE__ */ new Date()).toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit"
			}));
		}, 150);
	};
	const handleSaveAttendance = () => {
		dbStore.recordAttendanceBatch(attendanceList.map((a) => ({
			student_id: a.student_id,
			status: a.status,
			remarks: a.remarks
		})), selectedDate, selectedTerm);
		setAutoSaveStatus("saved");
		setLastSavedTime((/* @__PURE__ */ new Date()).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		}));
		setNotification("Daily attendance register successfully synchronized to database.");
		setTimeout(() => setNotification(null), 3e3);
	};
	const currentClassObj = classes.find((c) => c.class_id === selectedClassId) || classes[0];
	const teacherModules = [
		{
			id: "overview",
			label: "Home & Overview",
			subtitle: "Profile, assigned classes, today’s schedule & tasks",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "w-4 h-4" }),
			accent: "indigo",
			visible: true
		},
		{
			id: "classes_attendance",
			label: "Attendance & Roster",
			subtitle: "Roll call & assigned class lists",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-4 h-4" }),
			accent: "teal",
			visible: canManageAttendance || canViewAttendance || canViewRoster || canManageClasses
		},
		{
			id: "exams_hub",
			label: "Exams, Marks & Reports",
			subtitle: "Gradebook, report preview, online CBT & analytics",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-4 h-4" }),
			accent: "indigo",
			visible: canEnterMarks || canViewGrades || canManageOnlineExams || canViewRoster
		},
		{
			id: "curriculum_hub",
			label: "Curriculum & Assignments",
			subtitle: "Syllabus focus, MoE Zambia, notes, phonics & electives",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4" }),
			accent: "violet",
			visible: true
		},
		{
			id: "timetable_hub",
			label: "Timetable & Calendar",
			subtitle: "Weekly teaching schedule & school academic events",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4" }),
			accent: "sky",
			visible: true
		},
		{
			id: "campus_live",
			label: "Live Class & Services",
			subtitle: "Live video lessons, whiteboard, conduct & library (if permitted)",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-4 h-4" }),
			accent: "amber",
			visible: canAccessCampusLive
		},
		{
			id: "communication",
			label: canAccessCommunication ? "Notices & Comms" : "Notice Board & Circulars",
			subtitle: canAccessCommunication ? "Announcements, internal messages, tasks & docs (if permitted)" : "School notices & parent circulars (Admin permitted)",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-4 h-4" }),
			accent: "sky",
			visible: canAccessCommunication || canViewNotices
		},
		{
			id: "hr_portal",
			label: canViewPayslips || canManageFinance ? "HR, Leave & Payslips" : "HR & Leave Profile",
			subtitle: canViewPayslips || canManageFinance ? "My employee file, leave requests & payslips" : "My employee dossier & leave requests",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-4 h-4" }),
			accent: "blue",
			visible: canAccessHrPortal
		},
		{
			id: "accounts_hub",
			label: "Accounts & Fee Balances",
			subtitle: "Student tuition balances & accounts access (Admin permitted)",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-4 h-4" }),
			accent: "emerald",
			visible: canViewAccounts
		}
	];
	const classesSubTabs = [
		...canManageAttendance || canViewAttendance ? [{
			id: "attendance",
			label: canManageAttendance ? "Daily Attendance" : "Attendance (Read-Only)",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-3.5 h-3.5" }),
			badge: attendanceList.length
		}] : [],
		...canViewRoster ? [{
			id: "roster",
			label: "Student Class Lists",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" }),
			badge: attendanceList.length
		}] : [],
		...canManageClasses ? [{
			id: "classes",
			label: "Classes & Batches",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5" }),
			badge: classes.length
		}] : []
	];
	const examsSubTabs = [
		...canEnterMarks || canViewGrades ? [{
			id: "exams",
			label: canEnterMarks ? "Gradebook & Marks" : "Grades (View Only)",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-3.5 h-3.5" })
		}, {
			id: "exams_preview",
			label: "Report Preview (WYSIWYG)",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" })
		}] : [],
		...canManageOnlineExams ? [{
			id: "online_cbt",
			label: "Online CBT Tests",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Laptop, { className: "w-3.5 h-3.5" })
		}] : [],
		...canViewGrades || canViewAttendance || canViewRoster ? [{
			id: "teacher_reports",
			label: "Performance & Reports",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "w-3.5 h-3.5" })
		}] : []
	];
	const curriculumSubTabs = [
		...canManageSyllabus || canViewSyllabus ? [{
			id: "syllabus_focus",
			label: "Syllabus Focus & Notes",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5" })
		}] : [],
		{
			id: "moe_zambia",
			label: "MoE Zambia Books",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "w-3.5 h-3.5" })
		},
		...canManageMaterials || canViewMaterials ? [{
			id: "materials",
			label: "Assignments & PDFs",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5" })
		}] : [],
		{
			id: "phonics",
			label: "Jolly Phonics Plan",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-3.5 h-3.5" })
		},
		...canManageClasses || canEnterMarks || canViewGrades ? [{
			id: "combinations",
			label: "Subject Combinations",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5" })
		}] : []
	];
	const timetableSubTabs = [...canManageTimetable || canViewTimetable ? [{
		id: "timetable",
		label: "Class Timetables",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5" })
	}] : [], {
		id: "calendar",
		label: "School Calendar",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-3.5 h-3.5" })
	}];
	const campusLiveSubTabs = [
		...canManageLiveLessons ? [{
			id: "live_lessons",
			label: "Live Lessons & Whiteboard",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-3.5 h-3.5" })
		}] : [],
		...canAccessDiscipline ? [{
			id: "discipline",
			label: "Conduct & Discipline",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5" })
		}] : [],
		...canAccessLibrary ? [{
			id: "library",
			label: "School Library",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "w-3.5 h-3.5" })
		}] : []
	];
	const activeCampusLiveSubTab = campusLiveSubTabs.some((t) => t.id === campusLiveSubTab) ? campusLiveSubTab : campusLiveSubTabs[0]?.id || "live_lessons";
	const commSubTabs = [...canViewNotices || canAccessCommunication ? [{
		id: "notices",
		label: "Announcements",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "w-3.5 h-3.5" })
	}] : [], ...canAccessCommunication ? [{
		id: "comm_suite",
		label: "Messages, Tasks & Docs",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5" })
	}] : []];
	const activeCommSubTab = commSubTabs.some((t) => t.id === commSubTab) ? commSubTab : commSubTabs[0]?.id || "notices";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-[3px] w-full zambia-flag-bar",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 sm:p-5 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-11 h-11 rounded-xl bg-[#198A00] text-white flex items-center justify-center font-bold text-base shrink-0",
								children: teacherProfile ? `${teacherProfile.first_name?.charAt(0) || ""}${teacherProfile.last_name?.charAt(0) || ""}` : "FI"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base sm:text-lg font-bold text-slate-900 truncate",
										children: teacherProfile ? `${teacherProfile.first_name} ${teacherProfile.last_name}` : "Faculty Instructor"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#136800] text-[10px] font-bold uppercase tracking-wider",
										children: "Teacher Workspace"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 mt-0.5 truncate",
									children: [
										"Department of ",
										teacherProfile?.subject || "Mathematics",
										" ·",
										" ",
										dbStore.getSystemInfo().school_name || "Katete Boarding Secondary School"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								canEnrollPupils && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setShowAddStudent(true),
									className: "flex items-center gap-1.5 px-3 py-1.5 bg-[#198A00] hover:bg-[#136800] text-white rounded-lg text-xs font-bold shadow-2xs cursor-pointer transition-colors whitespace-nowrap shrink-0",
									title: "Enroll a new pupil into this class",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Pupil" })]
								}),
								canBulkUpload && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setBulkUploadTab(canEnterMarks ? "marks" : "pupils");
										setShowBulkImport(true);
									},
									className: "flex items-center gap-1.5 px-3 py-1.5 bg-[#EF7D00] hover:bg-[#d97000] text-slate-950 rounded-lg text-xs font-bold shadow-2xs cursor-pointer transition-colors whitespace-nowrap shrink-0",
									title: canEnrollPupils ? "Bulk import exam marks or pupils from spreadsheet/CSV" : "Bulk import exam marks from spreadsheet/CSV",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: canEnrollPupils ? "Bulk Import" : "Import Marks" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "text-xs font-semibold text-slate-700 whitespace-nowrap",
											children: "Class:"
										}),
										teacherProfile?.section_division && teacherProfile.section_division !== "ALL" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-1.5 py-0.5 bg-indigo-100 text-indigo-900 border border-indigo-300 rounded text-[10px] font-mono font-bold",
											children: teacherProfile.section_division
										}),
										onlyAssignedClasses && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-1.5 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 rounded text-[10px] font-mono font-bold",
											children: "Assigned Only"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: selectedClassId,
											onChange: (e) => setSelectedClassId(Number(e.target.value)),
											className: "px-2.5 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer max-w-[210px]",
											children: classes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: 0,
												children: "No assigned classes"
											}) : [
												"ECE",
												"PRIMARY",
												"SECONDARY"
											].map((div) => {
												const divClasses = classes.filter((c) => dbStore.getClassDivision(c) === div);
												if (divClasses.length === 0) return null;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
													label: `${div} Section`,
													children: divClasses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
														value: c.class_id,
														children: [
															c.class_name,
															" · ",
															c.section,
															" (",
															c.room_number || "Room 101",
															")"
														]
													}, c.class_id))
												}, div);
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs font-semibold text-slate-700 whitespace-nowrap",
										children: "Term:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: selectedTerm,
										onChange: (e) => setSelectedTerm(e.target.value),
										className: "px-2.5 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer",
										children: dbStore.getAvailableTerms().map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: t,
											children: [t, dbStore.isTermActive(t) ? " (Active)" : " (Previous)"]
										}, t))
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-4 py-2.5 bg-slate-50/80 border-t border-slate-200 flex overflow-x-auto items-center gap-1.5",
						children: teacherModules.filter((m) => m.visible).map((mod) => {
							const isActive = activeModule === mod.id;
							const style = MODULE_ACCENT_STYLES[mod.accent];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setActiveModule(mod.id),
								className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${isActive ? style.activeTab : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: isActive ? "text-white" : style.eyebrow,
									children: mod.icon
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mod.label })]
							}, mod.id);
						})
					})
				]
			}),
			notification && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: notification })]
			}),
			activeModule === "overview" && (() => {
				const myEmployee = dbStore.getHrEmployees(false).find((e) => currentUser?.id && Number(e.user_id) === Number(currentUser.id) || teacherProfile && Number(e.teacher_id) === Number(teacherProfile.teacher_id));
				const subjectAssignments = dbStore.getSubjectAssignments().filter((sa) => teacherProfile && Number(sa.teacher_id) === Number(teacherProfile.teacher_id));
				const allStudents = dbStore.getStudents();
				const myTasks = dbStore.getSchoolTasks({
					userId: currentUser?.id,
					role: currentUser?.role,
					classIds: classes.map((c) => c.class_id)
				}).filter((t) => t.status !== "completed");
				const todayName = [
					"Sunday",
					"Monday",
					"Tuesday",
					"Wednesday",
					"Thursday",
					"Friday",
					"Saturday"
				][(/* @__PURE__ */ new Date()).getDay()] || "Monday";
				const todayLessons = classes.flatMap((c) => dbStore.getTimetable(c.class_id).filter((t) => String(t.day_of_week || "").toLowerCase() === todayName.toLowerCase()).map((t) => ({
					...t,
					classLabel: `${c.class_name} (${c.section})`
				}))).slice(0, 6);
				const unreadMsgs = dbStore.getInternalMessages(currentUser?.id).filter((m) => currentUser?.id && !(m.read_by_user_ids || []).includes(currentUser.id)).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
					eyebrow: "Faculty Workspace",
					title: "Instructor Home & Module Directory",
					description: "Quick overview of your employee profile, assigned classes, today’s lessons, and teaching modules.",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, { className: "w-5 h-5" }),
					accent: "indigo",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-3 gap-5 pb-5 border-b border-slate-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:col-span-2 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase bg-indigo-50 text-indigo-700 border-indigo-200",
											children: "Employee Profile & Teaching Assignment"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-bold text-slate-900 mt-1.5",
											children: teacherProfile ? `${teacherProfile.first_name} ${teacherProfile.last_name}` : currentUser?.privileges?.full_name || currentUser?.username || "Faculty Instructor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-500",
											children: [
												myEmployee?.role_title || "Subject Teacher",
												" · Department of",
												" ",
												myEmployee?.department_name || teacherProfile?.subject || "Academics"
											]
										})
									] }), canAccessHrPortal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setHrSubModule("hr_profiles");
												setActiveModule("hr_portal");
											},
											className: "px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer transition-colors",
											children: "My HR Profile"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setHrSubModule("hr_leave");
												setActiveModule("hr_portal");
											},
											className: "px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition-colors",
											children: canViewPayslips || canManageFinance ? "Leave & Payslips" : "My Leave Requests"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-lg bg-slate-50 border border-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] font-semibold uppercase tracking-wide text-slate-500",
												children: "Employee Code"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono font-bold text-slate-900 mt-0.5",
												children: myEmployee?.employee_code || `TCH-${teacherProfile?.teacher_id || currentUser?.id || 1}`
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-lg bg-slate-50 border border-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] font-semibold uppercase tracking-wide text-slate-500",
												children: "Specialization"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-slate-900 mt-0.5",
												children: teacherProfile?.subject || myEmployee?.qualification || "General"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-lg bg-slate-50 border border-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] font-semibold uppercase tracking-wide text-slate-500",
												children: "Assigned Classes"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-mono font-bold text-indigo-700 mt-0.5 tabular-nums",
												children: [classes.length, " Class(es)"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-3 rounded-lg bg-slate-50 border border-slate-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] font-semibold uppercase tracking-wide text-slate-500",
												children: "Employment Type"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-emerald-700 mt-0.5 capitalize",
												children: myEmployee?.employment_type || "Permanent"
											})]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "lg:pl-5 lg:border-l lg:border-slate-200 flex flex-col justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-bold text-slate-900",
									children: "Quick Teaching Tools"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 mt-0.5",
									children: canAccessCommunication ? `${myTasks.length} pending task(s) · ${unreadMsgs} unread message(s)` : "Academics & Examination shortcuts"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2 text-xs",
									children: [
										canManageOnlineExams && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateTeacherTab("online_cbt"),
											className: "px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold cursor-pointer text-left transition-colors",
											children: "Online CBT Test"
										}),
										(canManageMaterials || canViewMaterials) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateTeacherTab("materials"),
											className: "px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 font-semibold text-slate-800 cursor-pointer text-left transition-colors",
											children: "Assignments"
										}),
										(canEnterMarks || canViewGrades) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateTeacherTab("exams"),
											className: "px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 font-semibold text-slate-800 cursor-pointer text-left transition-colors",
											children: "Gradebook"
										}),
										(canViewGrades || canViewAttendance || canViewRoster) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateTeacherTab("teacher_reports"),
											className: "px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 font-semibold text-slate-800 cursor-pointer text-left transition-colors",
											children: "Class Reports"
										}),
										canAccessCommunication && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setCommSubModule("internal_messaging");
												setCommSubTab("comm_suite");
												setActiveModule("communication");
											},
											className: "px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 font-semibold text-slate-800 cursor-pointer text-left transition-colors",
											children: "Messages"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setCommSubModule("tasks");
												setCommSubTab("comm_suite");
												setActiveModule("communication");
											},
											className: "px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 font-semibold text-slate-800 cursor-pointer text-left transition-colors",
											children: "Tasks & Docs"
										})] }),
										canViewAccounts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateTeacherTab("accounts_hub"),
											className: "px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 font-semibold text-slate-800 cursor-pointer text-left transition-colors",
											children: "Accounts & Fees"
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-5 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-bold text-slate-900",
									children: "All Faculty Modules"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "Organized by teaching domain with integrated sub-tools."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-mono font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded tabular-nums",
									children: [teacherModules.filter((m) => m.visible && m.id !== "overview").length, " Modules"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
								children: teacherModules.filter((m) => m.visible && m.id !== "overview").map((mod) => {
									const style = MODULE_ACCENT_STYLES[mod.accent];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setActiveModule(mod.id),
										className: `p-3.5 rounded-xl border border-slate-200 bg-white text-left transition-colors cursor-pointer flex items-start gap-3 ${style.cardHover}`,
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
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-5 border-t border-slate-200 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-bold text-slate-900",
									children: "Assigned Classes & Subjects"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "Click into attendance, gradebook, class list, or timetable directly for each assigned class."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono text-xs text-slate-500 tabular-nums",
									children: [classes.length, " Active Classes"]
								})]
							}), classes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-6 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-lg",
								children: "No classes assigned yet. Contact Academic Administration to link classes and subjects."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",
								children: classes.map((cls) => {
									const clsStudents = allStudents.filter((s) => Number(s.class_id) === Number(cls.class_id));
									const clsSubjects = subjectAssignments.filter((sa) => Number(sa.class_id) === Number(cls.class_id)).map((sa) => sa.subject_name);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-xl border border-slate-200 bg-slate-50/40 flex flex-col justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-bold text-slate-900 text-sm",
													children: [
														cls.class_name,
														" (",
														cls.section,
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded tabular-nums",
													children: [clsStudents.length, " Pupils"]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-slate-500",
												children: [
													cls.room_number || "Assigned Room",
													" ·",
													" ",
													clsSubjects.length > 0 ? clsSubjects.join(", ") : teacherProfile?.subject || "Form Class"
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/70 text-[11px] font-semibold",
											children: [
												(canManageAttendance || canViewAttendance) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setSelectedClassId(cls.class_id);
														navigateTeacherTab("attendance");
													},
													className: "px-2.5 py-1 rounded bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 cursor-pointer",
													children: "Attendance"
												}),
												(canEnterMarks || canViewGrades) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setSelectedClassId(cls.class_id);
														navigateTeacherTab("exams");
													},
													className: "px-2.5 py-1 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 cursor-pointer",
													children: "Gradebook"
												}),
												canViewRoster && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setRosterClassScope(cls.class_id);
														navigateTeacherTab("roster");
													},
													className: "px-2.5 py-1 rounded bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 cursor-pointer",
													children: "Class List"
												}),
												(canManageTimetable || canViewTimetable) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setSelectedClassId(cls.class_id);
														navigateTeacherTab("timetable");
													},
													className: "px-2.5 py-1 rounded bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 cursor-pointer",
													children: "Timetable"
												})
											]
										})]
									}, cls.class_id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "text-sm font-bold text-slate-900",
										children: [
											"Today's Class Timetable (",
											todayName,
											")"
										]
									}), (canManageTimetable || canViewTimetable) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => navigateTeacherTab("timetable"),
										className: "text-xs font-semibold text-sky-700 hover:text-sky-800 cursor-pointer",
										children: "Full Week →"
									})]
								}), todayLessons.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 py-4",
									children: [
										"No lessons scheduled for ",
										todayName,
										" across your classes."
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-slate-100 text-xs",
									children: todayLessons.map((lesson, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-slate-900",
											children: lesson.subject
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-slate-500",
											children: [
												lesson.classLabel,
												" · ",
												lesson.room || "Classroom"
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-[11px] font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200",
											children: [
												lesson.start_time,
												" - ",
												lesson.end_time
											]
										})]
									}, idx))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-bold text-slate-900",
										children: "Pending Teaching Tasks & Deadlines"
									}), canAccessCommunication && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setCommSubModule("tasks");
											setCommSubTab("comm_suite");
											setActiveModule("communication");
										},
										className: "text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer",
										children: "Open Tasks →"
									})]
								}), myTasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 py-4",
									children: "No open teaching tasks assigned right now."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "divide-y divide-slate-100 text-xs",
									children: myTasks.slice(0, 5).map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-slate-900",
											children: task.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-slate-500",
											children: [
												"Due ",
												task.due_date || "No date",
												" · ",
												task.priority
											]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase bg-amber-50 text-amber-800 border-amber-200",
											children: task.status
										})]
									}, task.task_id))
								})]
							})]
						})
					]
				});
			})(),
			activeModule === "classes_attendance" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Classroom Operations",
				title: "Attendance, Student Lists & Classes",
				description: "Daily roll call, pupil directories by class/section, Jolly Phonics unlocking, and class batches.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-5 h-5" }),
				accent: "teal",
				tabs: classesSubTabs,
				activeTab: classesSubTab,
				onTabChange: (t) => setClassesSubTab(t),
				children: [
					classesSubTab === "attendance" && (canManageAttendance || canViewAttendance) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-6 space-y-4",
						children: [
							!canManageAttendance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3.5 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold",
									children: "Roll Call Submission Restricted:"
								}), " School Administration has authorized read-only view for your account. You can inspect roll call logs, but submitting new attendance or modifying statuses is locked."] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-bold text-slate-900 text-sm",
									children: ["Attendance Register: ", currentClassObj ? `${currentClassObj.class_name} (${currentClassObj.section})` : "No Class in Assigned Section"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "Record daily student attendance status"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2.5",
									children: [
										canManageAttendance && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${autoSaveStatus === "saving" ? "bg-amber-50 text-amber-800 border-amber-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`,
											children: autoSaveStatus === "saving" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-600 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Saving changes..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Auto-Saved (",
												lastSavedTime,
												")"
											] })] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "date",
											value: selectedDate,
											onChange: (e) => setSelectedDate(e.target.value),
											className: "px-3 py-1.5 text-xs border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
										}),
										canEnrollPupils && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setShowAddStudent(true),
											className: "flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-lg text-xs font-bold transition-colors cursor-pointer",
											title: "Enroll a pupil directly into this class",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Pupil" })]
										}),
										canManageAttendance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => handleMarkAll("present"),
											className: "px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer",
											children: "Mark All Present"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleSaveAttendance,
											className: "flex items-center gap-1.5 px-4 py-1.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-semibold shadow-2xs cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Save Register" })]
										})] })
									]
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
												children: "Student Name"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "Admission No"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3 text-center",
												children: "Attendance Status"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2.5 px-3",
												children: "Remarks / Excuse"
											})
										]
									}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
										className: "divide-y divide-slate-100",
										children: attendanceList.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-slate-50/50",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-3 px-3 font-semibold text-slate-900",
													children: [
														st.first_name,
														" ",
														st.last_name
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-3 px-3 font-mono text-slate-600",
													children: st.admission_no
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-3 px-3 text-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-100",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: !canManageAttendance,
																onClick: () => handleStatusChange(st.student_id, "present"),
																className: `px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors ${canManageAttendance ? "cursor-pointer" : "cursor-not-allowed opacity-80"} ${st.status === "present" ? "bg-emerald-600 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
																children: "Present"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: !canManageAttendance,
																onClick: () => handleStatusChange(st.student_id, "absent"),
																className: `px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors ${canManageAttendance ? "cursor-pointer" : "cursor-not-allowed opacity-80"} ${st.status === "absent" ? "bg-rose-600 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
																children: "Absent"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: !canManageAttendance,
																onClick: () => handleStatusChange(st.student_id, "late"),
																className: `px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors ${canManageAttendance ? "cursor-pointer" : "cursor-not-allowed opacity-80"} ${st.status === "late" ? "bg-amber-600 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
																children: "Late"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: !canManageAttendance,
																onClick: () => handleStatusChange(st.student_id, "excused"),
																className: `px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors ${canManageAttendance ? "cursor-pointer" : "cursor-not-allowed opacity-80"} ${st.status === "excused" ? "bg-blue-600 text-white shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
																children: "Excused"
															})
														]
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-3 px-3",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														disabled: !canManageAttendance,
														placeholder: canManageAttendance ? "Optional remarks..." : "Read-only view",
														value: st.remarks,
														onChange: (e) => {
															const val = e.target.value;
															setAttendanceList((prev) => prev.map((i) => i.student_id === st.student_id ? {
																...i,
																remarks: val
															} : i));
														},
														className: `w-full px-2.5 py-1 text-xs border border-slate-200 rounded text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 ${!canManageAttendance ? "bg-slate-100 cursor-not-allowed" : ""}`
													})
												})
											]
										}, st.student_id))
									})]
								})
							})
						]
					}),
					classesSubTab === "roster" && canViewRoster && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-6 space-y-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-slate-900 text-sm",
								children: "Enrolled Student Directory (By Class)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Pupils grouped cleanly by your assigned classrooms. Inspect admission numbers, parent contacts, and profiles."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-[11px] font-bold",
										children: [
											"ALL",
											"ECE",
											"PRIMARY",
											"SECONDARY"
										].map((div) => {
											const divCount = div === "ALL" ? classes.length : classes.filter((c) => dbStore.getClassDivision(c) === div).length;
											if (div !== "ALL" && divCount === 0) return null;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setRosterDivisionFilter(div);
													setRosterClassScope("all_classes");
												},
												className: `px-2 py-1 rounded-md transition cursor-pointer ${rosterDivisionFilter === div ? "bg-white text-teal-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
												children: [
													div === "ALL" ? "All Sections" : div,
													" (",
													divCount,
													")"
												]
											}, div);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: rosterClassScope === "all_classes" ? "all_classes" : String(rosterClassScope),
										onChange: (e) => setRosterClassScope(e.target.value === "all_classes" ? "all_classes" : Number(e.target.value)),
										className: "px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 bg-slate-50 focus:outline-none",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "all_classes",
											children: "All Classes in Section"
										}), classes.filter((c) => rosterDivisionFilter === "ALL" || dbStore.getClassDivision(c) === rosterDivisionFilter).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: c.class_id,
											children: [
												c.class_name,
												" (",
												c.section,
												")"
											]
										}, c.class_id))]
									}),
									canEnrollPupils && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setBulkUploadTab("pupils");
											setShowBulkImport(true);
										},
										className: "flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold cursor-pointer shadow-2xs transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Bulk Import" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowAddStudent(true),
										className: "flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-semibold cursor-pointer shadow-2xs transition-colors",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enroll Pupil" })]
									})] })
								]
							})]
						}), (() => {
							const visibleClasses = classes.filter((c) => {
								const matchesDiv = rosterDivisionFilter === "ALL" || dbStore.getClassDivision(c) === rosterDivisionFilter;
								const matchesCls = rosterClassScope === "all_classes" || c.class_id === rosterClassScope;
								return matchesDiv && matchesCls;
							});
							const allRosterStudents = dbStore.getStudents();
							const allUsers = dbStore.getUsers();
							if (visibleClasses.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-8 text-center bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-500",
								children: "No classes match your selected section or class filter."
							});
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-5",
								children: visibleClasses.map((cls) => {
									const classPupils = allRosterStudents.filter((s) => s.class_id === cls.class_id);
									const clsDiv = dbStore.getClassDivision(cls);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "border border-slate-200 rounded-xl overflow-hidden bg-slate-50/40",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-3 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4 text-teal-600" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-bold text-slate-900 text-xs sm:text-sm",
														children: [
															cls.class_name,
															" (",
															cls.section,
															")"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${clsDiv === "ECE" ? "bg-pink-50 text-pink-700 border-pink-200" : clsDiv === "PRIMARY" ? "bg-amber-50 text-amber-800 border-amber-200" : "bg-indigo-50 text-indigo-700 border-indigo-200"}`,
														children: clsDiv
													}),
													cls.room_number && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[11px] text-slate-500 hidden sm:inline",
														children: ["· ", cls.room_number]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => exportPupilsCsv({
															students: classPupils,
															classes,
															users: allUsers,
															classLabel: `${cls.class_name}_${cls.section}`
														}),
														className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-[11px] transition cursor-pointer",
														title: "Export this class directory in canonical Bulk Import CSV format",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3 h-3 text-slate-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export (.csv)" })]
													}),
													canEnrollPupils && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setSelectedClassId(cls.class_id);
															setBulkUploadTab("pupils");
															setShowBulkImport(true);
														},
														className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-[11px] transition cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Import (.csv)" })]
													}),
													(canManageMaterials || canViewMaterials) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => {
															setSelectedClassId(cls.class_id);
															navigateTeacherTab("materials");
														},
														className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-800 border border-violet-200 font-semibold text-[11px] transition cursor-pointer",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Materials" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-bold text-[11px] font-mono tabular-nums",
														children: [
															classPupils.length,
															" ",
															classPupils.length === 1 ? "Pupil" : "Pupils"
														]
													})
												]
											})]
										}), classPupils.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-5 text-center text-xs text-slate-400",
											children: [
												"No pupils enrolled in ",
												cls.class_name,
												" (",
												cls.section,
												") yet."
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
											children: classPupils.map((s) => {
												const pupilUser = allUsers.find((u) => u.id === s.user_id);
												const jpPlan = dbStore.getStudentJollyPhonicsPlan(s.student_id);
												const jpUnlocked = Boolean(jpPlan?.unlocked);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-4 border border-slate-200 rounded-lg bg-white text-xs space-y-2 flex flex-col justify-between hover:border-teal-300 transition-colors",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "space-y-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "font-bold text-slate-900 text-sm truncate",
																	children: [
																		s.first_name,
																		" ",
																		s.last_name
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-mono text-[11px] px-1.5 py-0.5 bg-slate-50 border border-slate-200 rounded text-slate-600 shrink-0",
																	children: s.admission_no
																})]
															}),
															pupilUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-[11px] font-mono text-indigo-700 font-semibold",
																children: [
																	"Portal Login: @",
																	pupilUser.username,
																	" (or Adm No)"
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
																className: "text-slate-600 truncate",
																children: s.email
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-slate-600",
																children: ["Guardian: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																	className: "text-slate-800",
																	children: s.parent_name || "N/A"
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "text-slate-500 text-[11px]",
																children: [
																	"Address: ",
																	s.address || "Katete, Eastern Province, Zambia",
																	" · ",
																	s.gender
																]
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-slate-100",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																dbStore.unlockJollyPhonicsForStudent({
																	studentId: s.student_id,
																	classId: s.class_id || cls.class_id,
																	unlocked: !jpUnlocked,
																	unlockedUpToStep: jpPlan?.unlocked_up_to_step ?? 8,
																	teacherId: teacherProfile?.teacher_id,
																	teacherName: teacherProfile ? `${teacherProfile.first_name} ${teacherProfile.last_name}` : currentUser?.username
																});
																setNotification(!jpUnlocked ? `Unlocked Jolly Phonics Reading Plan for ${s.first_name} ${s.last_name}.` : `Locked Jolly Phonics Reading Plan for ${s.first_name} ${s.last_name}.`);
																setTimeout(() => setNotification(null), 3e3);
															},
															className: `inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${jpUnlocked ? "bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100" : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"}`,
															title: jpUnlocked ? "Click to lock Jolly Phonics plan for this learner" : "Unlock Jolly Phonics Reading Plan for this learner",
															children: jpUnlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-3 h-3 text-teal-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
																"Phonics Open (Step ",
																jpPlan?.current_step || 1,
																")"
															] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3 text-slate-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unlock Phonics" })] })
														}), canManagePupils && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1 ml-auto",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setStudentToEdit(s),
																className: "p-1.5 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-semibold",
																title: "Edit Student Name & Details",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Edit" })]
															}), pendingDeleteRosterId === s.student_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => {
																		dbStore.deleteStudent(s.student_id);
																		setPendingDeleteRosterId(null);
																		loadAttendance();
																		setNotification(`Student ${s.first_name} ${s.last_name} removed.`);
																		setTimeout(() => setNotification(null), 3e3);
																	},
																	className: "px-2 py-0.5 bg-rose-600 text-white rounded text-[10px] font-bold cursor-pointer",
																	children: "Confirm"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => setPendingDeleteRosterId(null),
																	className: "px-1.5 py-0.5 border border-slate-200 rounded text-slate-600 text-[10px] cursor-pointer",
																	children: "Cancel"
																})]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setPendingDeleteRosterId(s.student_id),
																className: "p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer",
																title: "Delete Student",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
															})]
														})]
													})]
												}, s.student_id);
											})
										})]
									}, cls.class_id);
								})
							});
						})()]
					}),
					classesSubTab === "classes" && canManageClasses && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClassBatchManagementModule, {
						userRole: "teacher",
						onNavigateToAttendance: (cId) => {
							setSelectedClassId(cId);
							setClassesSubTab("attendance");
						},
						onNavigateToExams: (cId) => {
							setSelectedClassId(cId);
							navigateTeacherTab("exams");
						}
					})
				]
			}),
			activeModule === "exams_hub" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Assessment & Reporting",
				title: "Gradebook, Exams, Online CBT & Class Reports",
				description: "Continuous assessment mark entry, WYSIWYG report preview, online CBT tests, and class performance exports.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "w-5 h-5" }),
				accent: "indigo",
				tabs: examsSubTabs,
				activeTab: examsSubTab,
				onTabChange: (t) => setExamsSubTab(t),
				children: [
					(examsSubTab === "exams" || examsSubTab === "exams_preview") && (canEnterMarks || canViewGrades) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [!canEnterMarks && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3.5 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold",
								children: "Grade Entry Restricted by Administration:"
							}), " Gradebook mark submission has been restricted for your instructor account. You have read-only access to review continuous assessment marks and student grade records."] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamManagementModule, {
							userRole: "teacher",
							initialSubTab: examsSubTab === "exams_preview" ? "preview_editor" : void 0
						})]
					}),
					examsSubTab === "online_cbt" && canManageOnlineExams && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OnlineExamManagerModule, {
						userRole: "teacher",
						assignedClassIds: classes.map((c) => c.class_id),
						currentUserName: teacherProfile ? `${teacherProfile.first_name} ${teacherProfile.last_name}` : "Faculty Instructor"
					}),
					examsSubTab === "teacher_reports" && (() => {
						const classStudents = dbStore.getStudents().filter((s) => s.class_id === selectedClassId);
						const classIds = new Set(classStudents.map((s) => s.student_id));
						const termScores = dbStore.getSubjectScores().filter((sc) => classIds.has(sc.student_id) && dbStore.normalizeTermKey(sc.term) === dbStore.normalizeTermKey(selectedTerm));
						const attAll = dbStore.getAttendance().filter((a) => classIds.has(a.student_id));
						const attPresent = attAll.filter((a) => a.status === "present" || a.status === "late").length;
						const classAttRate = attAll.length > 0 ? Math.round(attPresent / attAll.length * 100) : 100;
						const avgScore = termScores.length > 0 ? Math.round(termScores.reduce((sum, s) => sum + (Number(s.final_score) || 0), 0) / termScores.length) : 0;
						const passCount = termScores.filter((s) => (Number(s.final_score) || 0) >= 50).length;
						const passRate = termScores.length > 0 ? Math.round(passCount / termScores.length * 100) : 0;
						const studentPerformance = classStudents.map((stu) => {
							const stuScores = termScores.filter((sc) => sc.student_id === stu.student_id);
							const avg = stuScores.length > 0 ? Math.round(stuScores.reduce((sum, s) => sum + (Number(s.final_score) || 0), 0) / stuScores.length) : null;
							const stuAtt = attAll.filter((a) => a.student_id === stu.student_id);
							const stuAttRate = stuAtt.length > 0 ? Math.round(stuAtt.filter((a) => a.status === "present" || a.status === "late").length / stuAtt.length * 100) : 100;
							return {
								student: stu,
								subjectCount: stuScores.length,
								avg,
								attRate: stuAttRate
							};
						}).sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-base font-bold text-slate-900",
										children: [
											"Student Performance & Class Reports (",
											currentClassObj ? `${currentClassObj.class_name} ${currentClassObj.section}` : "Class",
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500",
										children: [
											"Subject performance analytics, attendance summaries, CSV markbooks, and printable report cards for ",
											selectedTerm,
											"."
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setShowReportCardsModal(true),
												className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print Report Cards" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													const res = exportDetailedEnteredResultsCsv({
														classId: selectedClassId || "all",
														term: selectedTerm,
														classes,
														students: dbStore.getStudents(),
														assessmentCols: dbStore.getAssessmentColumns(selectedTerm)
													});
													setNotification(`Exported ${res.rowCount} score row(s) to ${res.filename}.`);
													setTimeout(() => setNotification(null), 3500);
												},
												className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 font-semibold text-emerald-900 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Export Results CSV" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													const header = [
														"Admission No",
														"Student Name",
														"Subjects Graded",
														"Average %",
														"Attendance Rate %"
													];
													const rows = studentPerformance.map((p) => [
														p.student.admission_no,
														`${p.student.first_name} ${p.student.last_name}`,
														p.subjectCount,
														p.avg !== null ? `${p.avg}%` : "—",
														`${p.attRate}%`
													]);
													const label = currentClassObj ? `${currentClassObj.class_name}_${currentClassObj.section}` : "Class";
													triggerCsvDownload(`Class_Performance_${safeFileSlug(label)}_${safeFileSlug(selectedTerm)}.csv`, [header, ...rows]);
												},
												className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 font-semibold text-indigo-900 cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Performance CSV" })]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-blue-50/70 rounded-xl border border-blue-200 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] font-semibold uppercase text-blue-700",
												children: "Learners in Class"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xl font-bold text-slate-900 font-mono tabular-nums mt-1",
												children: classStudents.length
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-indigo-50/70 rounded-xl border border-indigo-200 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] font-semibold uppercase text-indigo-700",
												children: "Class Mean Score"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xl font-bold text-indigo-800 font-mono tabular-nums mt-1",
												children: [avgScore, "%"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-emerald-50/70 rounded-xl border border-emerald-200 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] font-semibold uppercase text-emerald-700",
												children: "Pass Rate (≥50%)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xl font-bold text-emerald-800 font-mono tabular-nums mt-1",
												children: [passRate, "%"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-teal-50/70 rounded-xl border border-teal-200 p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] font-semibold uppercase text-teal-700",
												children: "Attendance Rate"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xl font-bold text-teal-800 font-mono tabular-nums mt-1",
												children: [classAttRate, "%"]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "bg-white rounded-xl border border-slate-200 p-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto border border-slate-200 rounded-lg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-left text-xs border-collapse",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[10px]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3",
														children: "Rank"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3",
														children: "Admission No"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3",
														children: "Student"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-right",
														children: "Subjects Graded"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-right",
														children: "Term Average"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "py-2.5 px-3 text-right",
														children: "Attendance"
													})
												]
											}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
												className: "divide-y divide-slate-100",
												children: [studentPerformance.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: "hover:bg-slate-50/70",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2.5 px-3 font-mono font-bold text-slate-600",
															children: ["#", idx + 1]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-3 font-mono text-slate-600",
															children: row.student.admission_no
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2.5 px-3 font-semibold text-slate-900",
															children: [
																row.student.first_name,
																" ",
																row.student.last_name
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-3 text-right font-mono tabular-nums",
															children: row.subjectCount
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-3 text-right font-mono tabular-nums font-bold",
															children: row.avg !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: row.avg >= 50 ? "text-emerald-700" : "text-rose-700",
																children: [row.avg, "%"]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-400",
																children: "No marks"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2.5 px-3 text-right font-mono tabular-nums text-slate-700",
															children: [row.attRate, "%"]
														})
													]
												}, row.student.student_id)), studentPerformance.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													colSpan: 6,
													className: "py-6 text-center text-slate-500",
													children: "No learners enrolled in the selected class."
												}) })]
											})]
										})
									})
								})
							]
						});
					})()
				]
			}),
			activeModule === "curriculum_hub" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Teaching & Learning Content",
				title: "Curriculum, MoE Zambia, Notes & Phonics",
				description: "Syllabus focus units, Zambia Ministry of Education curriculum guides, assignments, Jolly Phonics, and subject combinations.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-5 h-5" }),
				accent: "violet",
				tabs: curriculumSubTabs,
				activeTab: curriculumSubTab,
				onTabChange: (t) => setCurriculumSubTab(t),
				children: [
					curriculumSubTab === "syllabus_focus" && (canManageSyllabus || canViewSyllabus) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [!canManageSyllabus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Syllabus Focus Authoring Restricted:" }), " Configuring syllabus focus topics and study guides is restricted. You have read-only access to published curriculum units."] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyllabusFocusModule, {
							userRole: "teacher",
							classId: selectedClassId,
							onOpenOnlineExam: () => navigateTeacherTab("online_cbt")
						})]
					}),
					curriculumSubTab === "moe_zambia" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZambiaCurriculumHubModule, {}),
					curriculumSubTab === "materials" && (canManageMaterials || canViewMaterials) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [!canManageMaterials && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Study Notes Upload Restricted:" }), " Uploading new learning materials and homework is restricted by Administration. You can browse and download published curriculum files."] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearningMaterialsModule, {
							forcedRole: "teacher",
							classId: selectedClassId,
							sectionDivision: currentClassObj ? dbStore.getClassDivision(currentClassObj) : "ALL"
						})]
					}),
					curriculumSubTab === "phonics" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JollyPhonicsReadingModule, {
						userRole: "teacher",
						classId: selectedClassId,
						classes,
						currentTeacherId: teacherProfile?.teacher_id,
						currentUserName: teacherProfile ? `${teacherProfile.first_name} ${teacherProfile.last_name}` : currentUser?.username
					}),
					curriculumSubTab === "combinations" && (canManageClasses || canEnterMarks || canViewGrades) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectCombinationsModule, { userRole: "teacher" })
				]
			}),
			activeModule === "timetable_hub" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Schedule & Events",
				title: "Weekly Timetable & School Calendar",
				description: "Weekly class teaching periods and institutional term calendar events.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-5 h-5" }),
				accent: "sky",
				tabs: timetableSubTabs,
				activeTab: timetableSubTab,
				onTabChange: (t) => setTimetableSubTab(t),
				children: [timetableSubTab === "timetable" && (canManageTimetable || canViewTimetable) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [!canManageTimetable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl text-xs flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Timetable Scheduling Restricted:" }), " You have view-only access to published period timetables. Timetable modification is restricted by Administration."] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimetableManagementModule, {
						userRole: "teacher",
						defaultClassId: selectedClassId
					})]
				}), timetableSubTab === "calendar" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchoolCalendarModule, {})]
			}),
			activeModule === "campus_live" && canAccessCampusLive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Live Teaching & Student Support",
				title: "Live Lessons, Whiteboard, Conduct & Library",
				description: "Host live interactive video lessons and whiteboards, log conduct incidents, and manage library loans.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "w-5 h-5" }),
				accent: "amber",
				tabs: campusLiveSubTabs,
				activeTab: activeCampusLiveSubTab,
				onTabChange: (t) => setCampusLiveSubTab(t),
				children: [
					activeCampusLiveSubTab === "live_lessons" && canManageLiveLessons && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-8 text-center text-xs text-slate-500",
							children: "Loading Live Video Classroom..."
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveVideoLessonsModule, {
							userRole: "teacher",
							defaultClassId: selectedClassId,
							initialView: liveInitialView
						})
					}),
					activeCampusLiveSubTab === "discipline" && canAccessDiscipline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisciplineManagementModule, {
						userRole: "teacher",
						allowedClassIds: classes.map((c) => c.class_id)
					}),
					activeCampusLiveSubTab === "library" && canAccessLibrary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LibraryManagementModule, { userRole: "teacher" })
				]
			}),
			activeModule === "communication" && (canAccessCommunication || canViewNotices) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ModuleShell, {
				eyebrow: "Messaging & Circulars",
				title: canAccessCommunication ? "Announcements & Communication Suite" : "School Notice Board & Circulars",
				description: canAccessCommunication ? "Publish parent circulars, exchange internal messages, manage tasks, polls, and shared school documents." : "Read and manage published school announcements and parent circulars.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5" }),
				accent: "sky",
				tabs: commSubTabs,
				activeTab: activeCommSubTab,
				onTabChange: (t) => setCommSubTab(t),
				children: [activeCommSubTab === "notices" && (canViewNotices || canAccessCommunication) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoticeBoardModule, { allowedClassIds: teacherProfile ? classes.map((c) => c.class_id) : void 0 }), activeCommSubTab === "comm_suite" && canAccessCommunication && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommunicationCollaborationModule, { initialModule: commSubModule })]
			}),
			activeModule === "hr_portal" && canAccessHrPortal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleShell, {
				eyebrow: "Staff Self-Service",
				title: canViewPayslips || canManageFinance ? "My HR Profile, Leave & Payslips" : "My HR Profile & Leave Requests",
				description: canViewPayslips || canManageFinance ? "Inspect your employee dossier, attendance log, leave applications, payslips, and subject allocations." : "Inspect your employee dossier, attendance log, leave applications, and subject allocations.",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-5 h-5" }),
				accent: "blue",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HumanResourceManagementModule, {
					initialModule: hrSubModule,
					selfServiceOnly: true
				})
			}),
			activeModule === "accounts_hub" && canViewAccounts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleShell, {
				eyebrow: "Accounts · Permitted Access",
				title: "Accounts & Fee Balances (ZMW)",
				description: canManageFinance ? "Full fee ledger, collections, invoices, defaulters, and financial management enabled for your account." : "Read-only student fee ledger & balances for your classes (accounts management restricted).",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "w-5 h-5" }),
				accent: "emerald",
				children: canManageFinance ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinancialManagementModule, {
					section: financeSectionTab,
					onSelectSection: setFinanceSectionTab
				}) : (() => {
					const classIdsSet = new Set(classes.map((c) => c.class_id));
					const allStus = dbStore.getStudents();
					const feeRows = dbStore.getFees().filter((f) => {
						const stu = allStus.find((s) => s.student_id === f.student_id);
						return stu && stu.class_id !== null ? classIdsSet.has(stu.class_id) : false;
					});
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-slate-900",
								children: "Class Fee Balances Ledger (Read-Only)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Showing tuition invoices for learners in your assigned classes. Recording payments requires Finance permission."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-mono font-semibold px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-800",
								children: [feeRows.length, " Invoice(s)"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto border border-slate-200 rounded-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs border-collapse",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[10px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Admission No"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Learner"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3",
											children: "Invoice"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Billed (ZMW)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Paid (ZMW)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Balance (ZMW)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-center",
											children: "Status"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
									className: "divide-y divide-slate-100",
									children: [feeRows.map((f) => {
										const total = Number(f.total_amount) || 0;
										const paid = Number(f.paid_amount) || 0;
										const bal = Math.max(0, total - paid);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
											className: "hover:bg-slate-50/70",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 font-mono text-slate-600",
													children: f.admission_no
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 font-semibold text-slate-900",
													children: [
														f.first_name,
														" ",
														f.last_name
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-slate-700",
													children: f.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-right font-mono tabular-nums",
													children: ["K ", total.toFixed(2)]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-right font-mono tabular-nums text-emerald-700",
													children: ["K ", paid.toFixed(2)]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
													className: "py-2.5 px-3 text-right font-mono tabular-nums font-bold text-rose-700",
													children: ["K ", bal.toFixed(2)]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
													className: "py-2.5 px-3 text-center",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${f.status === "paid" ? "bg-emerald-100 text-emerald-800" : f.status === "partial" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"}`,
														children: f.status
													})
												})
											]
										}, f.fee_id);
									}), feeRows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: 7,
										className: "py-6 text-center text-slate-500",
										children: "No fee records found for your assigned classes."
									}) })]
								})]
							})
						})]
					});
				})()
			}),
			activeModule === "no_access" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-xl mx-auto space-y-4 shadow-sm my-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-8 h-8" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xl font-bold text-slate-900",
						children: "Module Access Restricted by Administration"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-slate-600 text-xs leading-relaxed",
						children: "School Administration has restricted operational modules for your instructor account. Please contact the Principal, Headteacher, or Academic Administration to request permission assignment."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl text-xs text-slate-600 font-mono",
						children: ["Instructor Account: @", currentUser?.username || "teacher"]
					})
				]
			}),
			studentToEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditStudentModal, {
				student: studentToEdit,
				onClose: () => setStudentToEdit(null),
				onUpdated: () => {
					setStudentToEdit(null);
					loadAttendance();
					setNotification("Student details updated successfully.");
					setTimeout(() => setNotification(null), 3e3);
				},
				onDeleted: () => {
					setStudentToEdit(null);
					loadAttendance();
					setNotification("Student record removed.");
					setTimeout(() => setNotification(null), 3e3);
				}
			}),
			showBulkImport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulkUploadHubModal, {
				initialTab: bulkUploadTab,
				defaultClassId: selectedClassId,
				defaultSubject: selectedSubject,
				onClose: () => setShowBulkImport(false),
				onSuccess: (msg) => {
					setShowBulkImport(false);
					loadAttendance();
					setNotification(msg);
					setTimeout(() => setNotification(null), 3500);
				}
			}),
			showAddStudent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddStudentModal, {
				defaultClassId: selectedClassId,
				onClose: () => setShowAddStudent(false),
				onStudentAdded: () => {
					setShowAddStudent(false);
					loadAttendance();
					setNotification("New pupil successfully enrolled into classroom.");
					setTimeout(() => setNotification(null), 3e3);
				}
			}),
			showReportCardsModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintableReportCardModal, {
				student: dbStore.getStudents().find((s) => s.class_id === selectedClassId),
				initialTerm: selectedTerm,
				onClose: () => setShowReportCardsModal(false)
			})
		]
	});
};
//#endregion
export { TeacherDashboard };
