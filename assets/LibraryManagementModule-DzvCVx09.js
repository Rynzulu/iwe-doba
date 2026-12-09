import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { D as Clock } from "./DisciplineManagementModule-CUoZD-jk.js";
import { n as Plus } from "./refresh-cw-D1IeP_9B.js";
import { B as BookOpen, G as createLucideIcon, K as useAuth, N as CircleCheck, Pt as require_react, X as dbStore, c as Upload, h as RotateCcw, p as Search, q as require_jsx_runtime } from "./index-BhjAq4Zo.js";
import { o as Trash2 } from "./PrintableReportCardModal-CV4uGEM6.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookMarked = createLucideIcon("book-marked", [["path", {
	d: "M10 2v8l3-3 3 3V2",
	key: "sqw3rj"
}], ["path", {
	d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
	key: "k3hazp"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Briefcase = createLucideIcon("briefcase", [["path", {
	d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",
	key: "jecpp"
}], ["rect", {
	width: "20",
	height: "14",
	x: "2",
	y: "6",
	rx: "2",
	key: "i6l2r4"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Camera = createLucideIcon("camera", [["path", {
	d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
	key: "18u6gg"
}], ["circle", {
	cx: "12",
	cy: "13",
	r: "3",
	key: "1vg3eu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Save = createLucideIcon("save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shuffle = createLucideIcon("shuffle", [
	["path", {
		d: "m18 14 4 4-4 4",
		key: "10pe0f"
	}],
	["path", {
		d: "m18 2 4 4-4 4",
		key: "pucp1d"
	}],
	["path", {
		d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",
		key: "1ailkh"
	}],
	["path", {
		d: "M2 6h1.972a4 4 0 0 1 3.6 2.2",
		key: "km57vx"
	}],
	["path", {
		d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",
		key: "os18l9"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserPlus = createLucideIcon("user-plus", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}],
	["line", {
		x1: "19",
		x2: "19",
		y1: "8",
		y2: "14",
		key: "1bvyxn"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "11",
		y2: "11",
		key: "1shjgl"
	}]
]);
//#endregion
//#region src/components/common/PassportPhotoUploader.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var TARGET_WIDTH = 280;
var TARGET_HEIGHT = 360;
var PassportPhotoUploader = ({ value, initials, studentName, onChange, compact = false, readOnly = false, disabled = false, helperText = "Passport size (35×45 mm). Auto-cropped cleanly for ID & Report Cards." }) => {
	const computedInitials = initials || (studentName ? studentName.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase() : "ST");
	const inputRef = (0, import_react.useRef)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [processing, setProcessing] = (0, import_react.useState)(false);
	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setError(null);
		if (!file.type.startsWith("image/")) {
			setError("Please select a valid image file (JPG, PNG, or WEBP).");
			return;
		}
		if (file.size > 10485760) {
			setError("Image is too large (max 10 MB).");
			return;
		}
		setProcessing(true);
		const reader = new FileReader();
		reader.onerror = () => {
			setProcessing(false);
			setError("Could not read the selected image file.");
		};
		reader.onload = () => {
			const img = new Image();
			img.onerror = () => {
				setProcessing(false);
				setError("Selected file could not be decoded as an image.");
			};
			img.onload = () => {
				try {
					const canvas = document.createElement("canvas");
					canvas.width = TARGET_WIDTH;
					canvas.height = TARGET_HEIGHT;
					const ctx = canvas.getContext("2d");
					if (!ctx) {
						setProcessing(false);
						setError("Browser image processing is unavailable.");
						return;
					}
					ctx.fillStyle = "#ffffff";
					ctx.fillRect(0, 0, TARGET_WIDTH, TARGET_HEIGHT);
					const targetRatio = TARGET_WIDTH / TARGET_HEIGHT;
					const imgRatio = img.width / img.height;
					let sx = 0;
					let sy = 0;
					let sWidth = img.width;
					let sHeight = img.height;
					if (imgRatio > targetRatio) {
						sWidth = img.height * targetRatio;
						sx = (img.width - sWidth) / 2;
					} else {
						sHeight = img.width / targetRatio;
						sy = Math.max(0, (img.height - sHeight) * .28);
					}
					ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, TARGET_WIDTH, TARGET_HEIGHT);
					let dataUrl = canvas.toDataURL("image/jpeg", .84);
					if (dataUrl.length > 26e4) dataUrl = canvas.toDataURL("image/jpeg", .68);
					setProcessing(false);
					onChange(dataUrl);
				} catch {
					setProcessing(false);
					setError("Failed to process passport photo.");
				}
			};
			img.src = String(reader.result || "");
		};
		reader.readAsDataURL(file);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex ${compact ? "items-center gap-3" : "flex-col sm:flex-row sm:items-center gap-4"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `${compact ? "w-[70px] h-[90px]" : "w-[84px] h-[108px]"} rounded-lg border border-slate-300 bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center relative`,
			title: studentName ? `${studentName} Passport Photo` : "Passport Photo (35x45mm)",
			children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: value,
				alt: studentName ? `${studentName} passport photo` : "Passport photo",
				className: "w-full h-full object-cover object-top"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center justify-center text-slate-400 p-2 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-bold text-slate-600 text-sm uppercase",
					children: computedInitials
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[9px] uppercase tracking-wide mt-0.5 leading-tight",
					children: "35×45 mm"
				})]
			})
		}), !readOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-1.5 min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: inputRef,
							type: "file",
							accept: "image/*",
							disabled: disabled || processing,
							onChange: handleFileChange,
							className: "hidden"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: disabled || processing,
							onClick: () => inputRef.current?.click(),
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-semibold cursor-pointer whitespace-nowrap",
							children: [value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: processing ? "Cropping..." : value ? "Change Passport Photo" : "Add Passport Photo" })]
						}),
						value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: disabled || processing,
							onClick: () => {
								setError(null);
								onChange(void 0);
							},
							className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 text-rose-700 text-xs font-semibold cursor-pointer whitespace-nowrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-slate-500 leading-snug",
					children: helperText
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] text-rose-600 font-medium",
					children: error
				})
			]
		})]
	});
};
//#endregion
//#region src/components/services/LibraryManagementModule.tsx
var LibraryManagementModule = ({ userRole, studentId }) => {
	const { currentUser } = useAuth();
	const isAdmin = userRole === "admin";
	const canIssue = userRole === "admin";
	const [books, setBooks] = (0, import_react.useState)([]);
	const [loans, setLoans] = (0, import_react.useState)([]);
	const [students, setStudents] = (0, import_react.useState)([]);
	const [staffUsers, setStaffUsers] = (0, import_react.useState)([]);
	const [activeTab, setActiveTab] = (0, import_react.useState)("catalog");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [divisionFilter, setDivisionFilter] = (0, import_react.useState)("all");
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [showAddBook, setShowAddBook] = (0, import_react.useState)(false);
	const [bTitle, setBTitle] = (0, import_react.useState)("");
	const [bAuthor, setBAuthor] = (0, import_react.useState)("");
	const [bIsbn, setBIsbn] = (0, import_react.useState)("");
	const [bCategory, setBCategory] = (0, import_react.useState)("Mathematics");
	const [bShelf, setBShelf] = (0, import_react.useState)("SEC-A1");
	const [bDivision, setBDivision] = (0, import_react.useState)("SECONDARY");
	const [bCopies, setBCopies] = (0, import_react.useState)("10");
	const [showIssueModal, setShowIssueModal] = (0, import_react.useState)(false);
	const [issueBookId, setIssueBookId] = (0, import_react.useState)("");
	const [borrowerType, setBorrowerType] = (0, import_react.useState)("student");
	const [issueStudentId, setIssueStudentId] = (0, import_react.useState)("");
	const [issueUserId, setIssueUserId] = (0, import_react.useState)("");
	const [issueDueDate, setIssueDueDate] = (0, import_react.useState)(() => {
		const d = /* @__PURE__ */ new Date();
		d.setDate(d.getDate() + 14);
		return d.toISOString().split("T")[0];
	});
	const loadData = () => {
		const bookList = dbStore.getLibraryBooks();
		setBooks(bookList);
		setStudents(dbStore.getActiveStudents());
		setStaffUsers(dbStore.getUsers().filter((u) => u.role !== "student" && u.role !== "parent"));
		if (userRole === "student" && studentId) setLoans(dbStore.getLibraryLoans({ studentId }));
		else if (userRole === "teacher" && currentUser?.id) setLoans(dbStore.getLibraryLoans({ userId: currentUser.id }));
		else setLoans(dbStore.getLibraryLoans());
	};
	(0, import_react.useEffect)(() => {
		loadData();
		return dbStore.subscribe(loadData);
	}, [
		userRole,
		studentId,
		currentUser?.id
	]);
	(0, import_react.useEffect)(() => {
		if (!issueBookId && books.length > 0) {
			const avail = books.find((b) => b.available_copies > 0) || books[0];
			setIssueBookId(avail.book_id);
		}
	}, [books, issueBookId]);
	(0, import_react.useEffect)(() => {
		if (!issueStudentId && students.length > 0) setIssueStudentId(String(students[0].student_id));
		if (!issueUserId && staffUsers.length > 0) setIssueUserId(String(staffUsers[0].id));
	}, [
		students,
		staffUsers,
		issueStudentId,
		issueUserId
	]);
	const flashNotice = (msg) => {
		setNotice(msg);
		window.setTimeout(() => setNotice(null), 4e3);
	};
	const filteredBooks = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return books.filter((b) => {
			if (divisionFilter !== "all" && b.division !== divisionFilter) return false;
			if (q && !b.title.toLowerCase().includes(q) && !b.author.toLowerCase().includes(q) && !b.isbn.toLowerCase().includes(q) && !b.category.toLowerCase().includes(q)) return false;
			return true;
		});
	}, [
		books,
		searchQuery,
		divisionFilter
	]);
	const metrics = (0, import_react.useMemo)(() => {
		return {
			totalTitles: books.length,
			totalCopies: books.reduce((sum, b) => sum + b.total_copies, 0),
			activeLoans: loans.filter((l) => l.status !== "returned").length,
			overdueCount: loans.filter((l) => l.status === "overdue").length
		};
	}, [books, loans]);
	const handleCreateBook = (e) => {
		e.preventDefault();
		if (!isAdmin || !bTitle.trim()) return;
		dbStore.addLibraryBook({
			title: bTitle,
			author: bAuthor,
			isbn: bIsbn,
			category: bCategory,
			shelf_code: bShelf,
			division: bDivision,
			total_copies: Number(bCopies) || 1
		});
		setBTitle("");
		setBAuthor("");
		setBIsbn("");
		setShowAddBook(false);
		flashNotice("Added textbook / volume to library catalog.");
	};
	const handleIssueLoan = (e) => {
		e.preventDefault();
		if (!canIssue || !issueBookId) return;
		const res = dbStore.issueLibraryBook({
			book_id: issueBookId,
			borrower_type: borrowerType,
			student_id: borrowerType === "student" ? Number(issueStudentId) : void 0,
			user_id: borrowerType === "staff" ? Number(issueUserId) : void 0,
			due_date: issueDueDate,
			issued_by: currentUser?.privileges?.full_name || currentUser?.username || "Librarian"
		});
		flashNotice(res.message);
		if (res.success) {
			setShowIssueModal(false);
			setActiveTab("loans");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: notice })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-base font-bold text-slate-900",
					children: isAdmin ? "School Library Catalog & Circulation Desk" : "Library Services & Borrowed Books"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500",
					children: isAdmin ? "Manage ECZ/Cambridge textbooks, shelf locations, student & staff loans, and overdue returns." : "Browse available curriculum textbooks, reference books, and track your active due dates."
				})] }), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowIssueModal((v) => !v),
						className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Issue Book" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowAddBook((v) => !v),
						className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Book" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
							children: "Catalog Titles"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xl font-bold text-slate-900 mt-1 font-mono tabular-nums",
							children: metrics.totalTitles
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
							children: "Total Volumes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xl font-bold text-indigo-700 mt-1 font-mono tabular-nums",
							children: metrics.totalCopies
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
							children: isAdmin ? "Books on Loan" : "My Borrowed Books"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xl font-bold text-slate-900 mt-1 font-mono tabular-nums",
							children: metrics.activeLoans
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
							children: "Overdue"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `text-xl font-bold mt-1 font-mono tabular-nums ${metrics.overdueCount > 0 ? "text-rose-700" : "text-emerald-700"}`,
							children: metrics.overdueCount
						})]
					})
				]
			}),
			isAdmin && showAddBook && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleCreateBook,
				className: "bg-white rounded-xl border border-slate-200 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-slate-900",
						children: "Register Book to Library Catalog"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: bTitle,
								onChange: (e) => setBTitle(e.target.value),
								placeholder: "Book Title *",
								className: "px-3 py-2 border border-slate-200 rounded-lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: bAuthor,
								onChange: (e) => setBAuthor(e.target.value),
								placeholder: "Author / Publisher",
								className: "px-3 py-2 border border-slate-200 rounded-lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: bIsbn,
								onChange: (e) => setBIsbn(e.target.value),
								placeholder: "ISBN (optional)",
								className: "px-3 py-2 border border-slate-200 rounded-lg font-mono"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: bCategory,
								onChange: (e) => setBCategory(e.target.value),
								placeholder: "Subject / Category",
								className: "px-3 py-2 border border-slate-200 rounded-lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: bShelf,
								onChange: (e) => setBShelf(e.target.value),
								placeholder: "Shelf Code (e.g. SEC-M1)",
								className: "px-3 py-2 border border-slate-200 rounded-lg font-mono"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: bDivision,
									onChange: (e) => setBDivision(e.target.value),
									className: "flex-1 px-3 py-2 border border-slate-200 rounded-lg bg-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ALL",
											children: "All Divisions"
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
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									value: bCopies,
									onChange: (e) => setBCopies(e.target.value),
									className: "w-20 px-2.5 py-2 border border-slate-200 rounded-lg font-mono",
									title: "Total copies"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowAddBook(false),
							className: "px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold cursor-pointer",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer",
							children: "Save Volume"
						})]
					})
				]
			}),
			isAdmin && showIssueModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleIssueLoan,
				className: "bg-white rounded-xl border border-slate-200 p-5 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-bold text-slate-900",
						children: "Issue Library Book"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-4 gap-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-slate-600 mb-1",
								children: "Book Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: issueBookId,
								onChange: (e) => setIssueBookId(e.target.value),
								className: "w-full px-3 py-2 border border-slate-200 rounded-lg bg-white",
								children: books.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: b.book_id,
									disabled: b.available_copies <= 0,
									children: [
										b.title,
										" (",
										b.available_copies,
										"/",
										b.total_copies,
										" avail.)"
									]
								}, b.book_id))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-slate-600 mb-1",
								children: "Borrower Type"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: borrowerType,
								onChange: (e) => setBorrowerType(e.target.value),
								className: "w-full px-3 py-2 border border-slate-200 rounded-lg bg-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "student",
									children: "Student"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "staff",
									children: "Teacher / Staff"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-slate-600 mb-1",
								children: "Borrower"
							}), borrowerType === "student" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: issueStudentId,
								onChange: (e) => setIssueStudentId(e.target.value),
								className: "w-full px-3 py-2 border border-slate-200 rounded-lg bg-white",
								children: students.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: String(s.student_id),
									children: [
										s.first_name,
										" ",
										s.last_name,
										" (",
										s.admission_no,
										")"
									]
								}, s.student_id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: issueUserId,
								onChange: (e) => setIssueUserId(e.target.value),
								className: "w-full px-3 py-2 border border-slate-200 rounded-lg bg-white",
								children: staffUsers.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: String(u.id),
									children: [
										u.privileges?.full_name || u.username,
										" (",
										u.role,
										")"
									]
								}, u.id))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[11px] font-semibold text-slate-600 mb-1",
								children: "Due Date"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								required: true,
								value: issueDueDate,
								onChange: (e) => setIssueDueDate(e.target.value),
								className: "w-full px-3 py-2 border border-slate-200 rounded-lg font-mono"
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowIssueModal(false),
							className: "px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold cursor-pointer",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer",
							children: "Confirm Issue"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 p-5 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setActiveTab("catalog"),
							className: `px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${activeTab === "catalog" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
							children: [
								"Book Catalog (",
								books.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setActiveTab("loans"),
							className: `px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${activeTab === "loans" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
							children: isAdmin ? `Circulation & Loans (${loans.length})` : `My Borrowed Books (${loans.length})`
						})]
					}), activeTab === "catalog" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: "Search title, author, ISBN...",
								className: "pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: divisionFilter,
							onChange: (e) => setDivisionFilter(e.target.value),
							className: "px-3 py-1.5 border border-slate-200 rounded-lg bg-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Divisions"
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
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ALL",
									children: "General / All"
								})
							]
						})]
					})]
				}), activeTab === "catalog" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",
					children: filteredBooks.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-4 h-4 text-indigo-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200",
											children: book.division || "ALL"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[11px] text-slate-500",
										children: book.shelf_code
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-bold text-slate-900 text-sm leading-snug",
									children: book.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500",
									children: [
										book.author,
										" · ",
										book.category
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-mono text-slate-400",
									children: book.isbn
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `font-mono font-semibold ${book.available_copies > 0 ? "text-emerald-700" : "text-rose-700"}`,
								children: [
									book.available_copies,
									" / ",
									book.total_copies,
									" available"
								]
							}), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									dbStore.deleteLibraryBook(book.book_id);
									flashNotice(`Removed "${book.title}" from catalog.`);
								},
								className: "p-1 text-slate-400 hover:text-rose-600 cursor-pointer",
								title: "Delete book",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
							})]
						})]
					}, book.book_id))
				}) : loans.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-10 text-center border border-dashed border-slate-200 rounded-xl space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-8 h-8 text-slate-400 mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-slate-800",
							children: "No library loan records found"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: isAdmin ? "Issue a book from the catalog to start tracking circulation." : "You have no active or past library book loans."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto border border-slate-200 rounded-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-left text-xs border-collapse",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[10px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3",
									children: "Book"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3",
									children: "Borrower"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3",
									children: "Issued / Due"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3",
									children: "Status"
								}),
								isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2.5 px-3 text-right",
									children: "Return Desk"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-slate-100",
							children: loans.map((ln) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-slate-50/70",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2.5 px-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-semibold text-slate-900",
											children: ln.book_title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] font-mono text-slate-500",
											children: ln.isbn
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2.5 px-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-medium text-slate-800",
											children: ln.borrower_name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] font-mono text-slate-500",
											children: ln.borrower_code
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "py-2.5 px-3 font-mono text-[11px] text-slate-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Out: ", ln.issue_date] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Due: ", ln.due_date] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 px-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase ${ln.status === "returned" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : ln.status === "overdue" ? "bg-rose-50 text-rose-700 border-rose-200" : "bg-indigo-50 text-indigo-700 border-indigo-200"}`,
											children: ln.status
										})
									}),
									isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2.5 px-3 text-right",
										children: ln.status !== "returned" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												dbStore.returnLibraryBook(ln.loan_id, ln.status === "overdue" ? 20 : 0);
												flashNotice(`Checked in "${ln.book_title}" from ${ln.borrower_name}.`);
											},
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Mark Returned" })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-mono text-slate-400",
											children: ["Returned ", ln.return_date]
										})
									})
								]
							}, ln.loan_id))
						})]
					})
				})]
			})
		]
	});
};
//#endregion
export { Save as a, BookMarked as c, Shuffle as i, PassportPhotoUploader as n, Camera as o, UserPlus as r, Briefcase as s, LibraryManagementModule as t };
