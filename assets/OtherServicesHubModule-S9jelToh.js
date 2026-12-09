import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { o as Camera, s as Briefcase } from "./LibraryManagementModule-DzvCVx09.js";
import { n as Plus } from "./refresh-cw-D1IeP_9B.js";
import { G as createLucideIcon, K as useAuth, N as CircleCheck, Pt as require_react, X as dbStore, c as Upload, q as require_jsx_runtime } from "./index-BhjAq4Zo.js";
import { o as Trash2 } from "./PrintableReportCardModal-CV4uGEM6.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Image = createLucideIcon("image", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2",
		key: "1m3agn"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Package = createLucideIcon("package", [
	["path", {
		d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
		key: "1a0edw"
	}],
	["path", {
		d: "M12 22V12",
		key: "d0xqtd"
	}],
	["polyline", {
		points: "3.29 7 12 12 20.71 7",
		key: "ousv84"
	}],
	["path", {
		d: "m7.5 4.27 9 5.15",
		key: "1c824w"
	}]
]);
//#endregion
//#region src/components/services/OtherServicesHubModule.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var fmtZmw = (amount) => `K ${(Number(amount) || 0).toLocaleString("en-ZM", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
})}`;
var SAFE_IMAGE_DATA_URL_REGEX = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i;
var OtherServicesHubModule = ({ section, userRole = "admin" }) => {
	const { currentUser } = useAuth();
	const isAdmin = userRole === "admin";
	const actorName = currentUser?.privileges?.full_name || currentUser?.username || "Administrator";
	const [students, setStudents] = (0, import_react.useState)(() => dbStore.getStudents());
	const [placements, setPlacements] = (0, import_react.useState)(() => dbStore.getPlacementRecords());
	const [inventory, setInventory] = (0, import_react.useState)(() => dbStore.getInventoryItems());
	const [albums, setAlbums] = (0, import_react.useState)(() => dbStore.getGalleryAlbums(isAdmin));
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [showPlaceForm, setShowPlaceForm] = (0, import_react.useState)(false);
	const [plStudentId, setPlStudentId] = (0, import_react.useState)("");
	const [plGradYear, setPlGradYear] = (0, import_react.useState)(String((/* @__PURE__ */ new Date()).getFullYear()));
	const [plPathway, setPlPathway] = (0, import_react.useState)("University");
	const [plInstitution, setPlInstitution] = (0, import_react.useState)("");
	const [plProgram, setPlProgram] = (0, import_react.useState)("");
	const [plScholarship, setPlScholarship] = (0, import_react.useState)("Self-Sponsored");
	const [plStatus, setPlStatus] = (0, import_react.useState)("Confirmed");
	const [plNotes, setPlNotes] = (0, import_react.useState)("");
	const [showInvForm, setShowInvForm] = (0, import_react.useState)(false);
	const [invCode, setInvCode] = (0, import_react.useState)("");
	const [invName, setInvName] = (0, import_react.useState)("");
	const [invCategory, setInvCategory] = (0, import_react.useState)("IT & ICT");
	const [invLocation, setInvLocation] = (0, import_react.useState)("Computer Lab 1");
	const [invQty, setInvQty] = (0, import_react.useState)("10");
	const [invMin, setInvMin] = (0, import_react.useState)("3");
	const [invCost, setInvCost] = (0, import_react.useState)("4500");
	const [invCondition, setInvCondition] = (0, import_react.useState)("Good");
	const [invCustodian, setInvCustodian] = (0, import_react.useState)("");
	const [invCatFilter, setInvCatFilter] = (0, import_react.useState)("all");
	const [showAlbumForm, setShowAlbumForm] = (0, import_react.useState)(false);
	const [galTitle, setGalTitle] = (0, import_react.useState)("");
	const [galCategory, setGalCategory] = (0, import_react.useState)("Events");
	const [galDate, setGalDate] = (0, import_react.useState)(() => (/* @__PURE__ */ new Date()).toISOString().split("T")[0]);
	const [galDesc, setGalDesc] = (0, import_react.useState)("");
	const [galAudience, setGalAudience] = (0, import_react.useState)("everyone");
	const [photoTargetAlbumId, setPhotoTargetAlbumId] = (0, import_react.useState)(null);
	const [photoCaption, setPhotoCaption] = (0, import_react.useState)("");
	const [photoDataUrl, setPhotoDataUrl] = (0, import_react.useState)(void 0);
	const loadData = () => {
		setStudents(dbStore.getStudents());
		setPlacements(dbStore.getPlacementRecords());
		setInventory(dbStore.getInventoryItems());
		setAlbums(dbStore.getGalleryAlbums(isAdmin));
	};
	(0, import_react.useEffect)(() => {
		loadData();
		return dbStore.subscribe(loadData);
	}, [isAdmin]);
	(0, import_react.useEffect)(() => {
		if (!plStudentId && students.length > 0) setPlStudentId(String(students[0].student_id));
	}, [students, plStudentId]);
	const flashNotice = (msg) => {
		setNotice(msg);
		window.setTimeout(() => setNotice(null), 4e3);
	};
	const inventoryStats = (0, import_react.useMemo)(() => {
		const totalUnits = inventory.reduce((s, i) => s + i.quantity, 0);
		const totalVal = inventory.reduce((s, i) => s + i.quantity * i.unit_cost_zmw, 0);
		const lowStock = inventory.filter((i) => i.quantity <= i.min_threshold).length;
		return {
			items: inventory.length,
			totalUnits,
			totalVal,
			lowStock
		};
	}, [inventory]);
	const handlePhotoFile = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		if (file.size > 15e5) {
			flashNotice("Please choose an image smaller than 1.5 MB.");
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			const result = typeof reader.result === "string" ? reader.result : "";
			if (SAFE_IMAGE_DATA_URL_REGEX.test(result)) setPhotoDataUrl(result);
			else flashNotice("Unsupported image format. Use PNG, JPG, GIF, or WEBP.");
		};
		reader.onerror = () => {
			flashNotice("Failed to read the selected photo. Please try again.");
		};
		reader.readAsDataURL(file);
	};
	const handleAddPlacement = (e) => {
		e.preventDefault();
		if (!isAdmin || !plStudentId || !plInstitution.trim() || !plProgram.trim()) return;
		const rec = dbStore.addPlacementRecord({
			student_id: Number(plStudentId),
			graduation_year: plGradYear,
			pathway: plPathway,
			institution_name: plInstitution,
			program_name: plProgram,
			scholarship_status: plScholarship,
			status: plStatus,
			counselor_notes: plNotes
		});
		if (rec) {
			setPlInstitution("");
			setPlProgram("");
			setPlNotes("");
			setShowPlaceForm(false);
			flashNotice(`Recorded ${rec.pathway} placement for ${rec.student_name}.`);
		}
	};
	const handleSaveInventory = (e) => {
		e.preventDefault();
		if (!isAdmin || !invName.trim()) return;
		const created = dbStore.upsertInventoryItem({
			asset_code: invCode,
			name: invName,
			category: invCategory,
			location: invLocation,
			quantity: Number(invQty) || 0,
			min_threshold: Number(invMin) || 0,
			unit_cost_zmw: Number(invCost) || 0,
			condition: invCondition,
			custodian_name: invCustodian || actorName
		});
		setInvCode("");
		setInvName("");
		setShowInvForm(false);
		flashNotice(`Saved "${created.name}" (${created.asset_code}) to school inventory.`);
	};
	const handleCreateAlbum = (e) => {
		e.preventDefault();
		if (!isAdmin || !galTitle.trim()) return;
		const album = dbStore.addGalleryAlbum({
			title: galTitle,
			category: galCategory,
			event_date: galDate,
			description: galDesc || galTitle,
			audience: galAudience,
			status: "published",
			created_by_name: actorName
		});
		setGalTitle("");
		setGalDesc("");
		setShowAlbumForm(false);
		flashNotice(`Published gallery album "${album.title}".`);
	};
	const handleAddPhoto = (e) => {
		e.preventDefault();
		if (!isAdmin || !photoTargetAlbumId || !photoCaption.trim()) return;
		const tones = [
			"indigo",
			"emerald",
			"amber",
			"sky"
		];
		if (dbStore.addPhotoToGalleryAlbum(photoTargetAlbumId, {
			caption: photoCaption,
			data_url: photoDataUrl,
			accent_tone: tones[Math.floor(Math.random() * tones.length)]
		})) {
			setPhotoCaption("");
			setPhotoDataUrl(void 0);
			setPhotoTargetAlbumId(null);
			flashNotice("Added photo highlight to album.");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: notice })]
			}),
			section === "placement" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-slate-900",
						children: "Career & Tertiary Placement Registry"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Track university admissions, TVET colleges, scholarships, bursaries, and graduate career destinations."
					})] }), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowPlaceForm((v) => !v),
						className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showPlaceForm ? "Close Form" : "Record Placement" })]
					})]
				}),
				isAdmin && showPlaceForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleAddPlacement,
					className: "bg-white rounded-xl border border-slate-200 p-5 space-y-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-slate-900",
							children: "Log Learner / Alumni Placement"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-3 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: plStudentId,
									onChange: (e) => setPlStudentId(e.target.value),
									className: "px-3 py-2 border border-slate-200 rounded-lg bg-white",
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
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: plGradYear,
									onChange: (e) => setPlGradYear(e.target.value),
									placeholder: "Graduation / Cohort Year",
									className: "px-3 py-2 border border-slate-200 rounded-lg font-mono"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: plPathway,
									onChange: (e) => setPlPathway(e.target.value),
									className: "px-3 py-2 border border-slate-200 rounded-lg bg-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "University",
											children: "University"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "College / TVET",
											children: "College / TVET"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Vocational",
											children: "Vocational"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "A-Level / Bridging",
											children: "A-Level / Bridging"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Employment",
											children: "Employment"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: plInstitution,
									onChange: (e) => setPlInstitution(e.target.value),
									placeholder: "Institution / Organization (e.g. UNZA, CBU)",
									className: "px-3 py-2 border border-slate-200 rounded-lg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: plProgram,
									onChange: (e) => setPlProgram(e.target.value),
									placeholder: "Programme / Course (e.g. BSc Computer Science)",
									className: "px-3 py-2 border border-slate-200 rounded-lg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: plScholarship,
									onChange: (e) => setPlScholarship(e.target.value),
									className: "px-3 py-2 border border-slate-200 rounded-lg bg-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Self-Sponsored",
											children: "Self-Sponsored"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Bursary",
											children: "Bursary"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Partial Aid",
											children: "Partial Aid"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Full Scholarship",
											children: "Full Scholarship"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: plStatus,
								onChange: (e) => setPlStatus(e.target.value),
								className: "px-3 py-2 border border-slate-200 rounded-lg bg-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Confirmed",
										children: "Confirmed"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Enrolled",
										children: "Enrolled"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Pending Offer",
										children: "Pending Offer"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer",
								children: "Save Placement Record"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-white rounded-xl border border-slate-200 p-5",
					children: placements.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-10 text-center border border-dashed border-slate-200 rounded-xl space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "w-8 h-8 text-slate-400 mx-auto" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-slate-800",
								children: "No placement records logged yet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Record university offers, TVET admissions, and scholarship awards for graduating cohorts."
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
										children: "Learner"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Year & Pathway"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Institution & Programme"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Funding"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Status"
									}),
									isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Remove"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-100",
								children: placements.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-slate-50/70",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2.5 px-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-slate-900",
												children: p.student_name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] font-mono text-slate-500",
												children: p.admission_no
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2.5 px-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-mono font-semibold text-slate-800",
												children: p.graduation_year
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-slate-500",
												children: p.pathway
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2.5 px-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-slate-900",
												children: p.institution_name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-slate-500",
												children: p.program_name
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2.5 px-3 text-slate-700",
											children: p.scholarship_status
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2.5 px-3",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border-emerald-200",
												children: p.status
											})
										}),
										isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2.5 px-3 text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													dbStore.deletePlacementRecord(p.placement_id);
													flashNotice(`Deleted placement for ${p.student_name}.`);
												},
												className: "p-1 text-slate-400 hover:text-rose-600 cursor-pointer",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
											})
										})
									]
								}, p.placement_id))
							})]
						})
					})
				})
			] }),
			section === "inventory" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-slate-900",
						children: "School Inventory & Asset Store"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Track ICT equipment, laboratory apparatus, furniture, sports kits, stock levels, and ZMW asset valuation."
					})] }), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowInvForm((v) => !v),
						className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showInvForm ? "Close Form" : "Add Asset / Stock" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-xl border border-slate-200 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
								children: "Tracked Assets"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold text-slate-900 mt-1 font-mono tabular-nums",
								children: inventoryStats.items
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-xl border border-slate-200 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
								children: "Total Units"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold text-indigo-700 mt-1 font-mono tabular-nums",
								children: inventoryStats.totalUnits
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-xl border border-slate-200 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
								children: "Total Store Value"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xl font-bold text-emerald-700 mt-1 font-mono tabular-nums",
								children: fmtZmw(inventoryStats.totalVal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white rounded-xl border border-slate-200 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-semibold uppercase tracking-wider text-slate-500",
								children: "Low Stock Alerts"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `text-xl font-bold mt-1 font-mono tabular-nums ${inventoryStats.lowStock > 0 ? "text-rose-700" : "text-emerald-700"}`,
								children: inventoryStats.lowStock
							})]
						})
					]
				}),
				isAdmin && showInvForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSaveInventory,
					className: "bg-white rounded-xl border border-slate-200 p-5 space-y-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-slate-900",
							children: "Register Inventory Item"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-4 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: invCode,
									onChange: (e) => setInvCode(e.target.value),
									placeholder: "Asset Code (e.g. ICT-014)",
									className: "px-3 py-2 border border-slate-200 rounded-lg font-mono"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: invName,
									onChange: (e) => setInvName(e.target.value),
									placeholder: "Item Name *",
									className: "px-3 py-2 border border-slate-200 rounded-lg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: invCategory,
									onChange: (e) => setInvCategory(e.target.value),
									className: "px-3 py-2 border border-slate-200 rounded-lg bg-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "IT & ICT",
											children: "IT & ICT"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Science Lab",
											children: "Science Lab"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Furniture",
											children: "Furniture"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Sports",
											children: "Sports"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Textbooks",
											children: "Textbooks"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Facilities",
											children: "Facilities"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: invLocation,
									onChange: (e) => setInvLocation(e.target.value),
									placeholder: "Store / Room Location",
									className: "px-3 py-2 border border-slate-200 rounded-lg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									value: invQty,
									onChange: (e) => setInvQty(e.target.value),
									placeholder: "Qty",
									className: "px-3 py-2 border border-slate-200 rounded-lg font-mono"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									value: invMin,
									onChange: (e) => setInvMin(e.target.value),
									placeholder: "Min Reorder Qty",
									className: "px-3 py-2 border border-slate-200 rounded-lg font-mono"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									min: 0,
									step: "0.01",
									value: invCost,
									onChange: (e) => setInvCost(e.target.value),
									placeholder: "Unit Cost (ZMW)",
									className: "px-3 py-2 border border-slate-200 rounded-lg font-mono"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: invCondition,
									onChange: (e) => setInvCondition(e.target.value),
									className: "px-3 py-2 border border-slate-200 rounded-lg bg-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Good",
											children: "Good"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Needs Repair",
											children: "Needs Repair"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Damaged",
											children: "Damaged"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Retired",
											children: "Retired"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: invCustodian,
								onChange: (e) => setInvCustodian(e.target.value),
								placeholder: "Custodian / Department Head",
								className: "px-3 py-2 border border-slate-200 rounded-lg max-w-xs w-full"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer",
								children: "Save Asset"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 font-bold text-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Asset & Stock Ledger" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: invCatFilter,
							onChange: (e) => setInvCatFilter(e.target.value),
							className: "px-3 py-1.5 border border-slate-200 rounded-lg bg-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Categories"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "IT & ICT",
									children: "IT & ICT"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Science Lab",
									children: "Science Lab"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Furniture",
									children: "Furniture"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Sports",
									children: "Sports"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Textbooks",
									children: "Textbooks"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Facilities",
									children: "Facilities"
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto border border-slate-200 rounded-lg",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-xs border-collapse",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[10px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Code"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Item & Location"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Category"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Qty"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Unit Value"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3",
										children: "Condition"
									}),
									isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 px-3 text-right",
										children: "Actions"
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-slate-100",
								children: inventory.filter((item) => invCatFilter === "all" || item.category === invCatFilter).map((item) => {
									const isLow = item.quantity <= item.min_threshold;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-slate-50/70",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 font-mono font-semibold text-slate-700",
												children: item.asset_code
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-semibold text-slate-900",
													children: item.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-[11px] text-slate-500",
													children: [item.location, item.custodian_name ? ` · ${item.custodian_name}` : ""]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-slate-700",
												children: item.category
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 text-right font-mono tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: isLow ? "font-bold text-rose-700" : "font-semibold text-slate-900",
													children: item.quantity
												}), isLow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "ml-1.5 px-1.5 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200 text-[9px] font-bold uppercase",
													children: "Low"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3 text-right font-mono tabular-nums text-slate-800",
												children: fmtZmw(item.unit_cost_zmw)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2.5 px-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase bg-slate-50 text-slate-700 border-slate-200",
													children: item.condition
												})
											}),
											isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2.5 px-3 text-right whitespace-nowrap",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															dbStore.upsertInventoryItem({
																...item,
																quantity: item.quantity + 1
															});
														},
														className: "px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-100 text-[11px] font-mono mr-1 cursor-pointer",
														title: "Increment stock",
														children: "+1"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															dbStore.upsertInventoryItem({
																...item,
																quantity: Math.max(0, item.quantity - 1)
															});
														},
														className: "px-2 py-0.5 rounded border border-slate-200 hover:bg-slate-100 text-[11px] font-mono mr-2 cursor-pointer",
														title: "Issue 1 unit",
														children: "-1"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															dbStore.deleteInventoryItem(item.item_id);
															flashNotice(`Removed "${item.name}" from store.`);
														},
														className: "p-1 text-slate-400 hover:text-rose-600 cursor-pointer",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
													})
												]
											})
										]
									}, item.item_id);
								})
							})]
						})
					})]
				})
			] }),
			section === "gallery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-slate-900",
						children: "Campus Photo Gallery & Event Albums"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500",
						children: "Highlights from academic fairs, sports days, graduations, and school life shared with families."
					})] }), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setShowAlbumForm((v) => !v),
						className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showAlbumForm ? "Close Form" : "Create Album" })]
					})]
				}),
				isAdmin && showAlbumForm && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleCreateAlbum,
					className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-bold text-slate-900",
							children: "New Photo Album"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-4 gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: galTitle,
									onChange: (e) => setGalTitle(e.target.value),
									placeholder: "Album Title *",
									className: "px-3 py-2 border border-slate-200 rounded-lg"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: galCategory,
									onChange: (e) => setGalCategory(e.target.value),
									className: "px-3 py-2 border border-slate-200 rounded-lg bg-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Events",
											children: "Events"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Academics",
											children: "Academics"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Sports",
											children: "Sports"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Campus Life",
											children: "Campus Life"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Graduation",
											children: "Graduation"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: galDate,
									onChange: (e) => setGalDate(e.target.value),
									className: "px-3 py-2 border border-slate-200 rounded-lg font-mono"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: galAudience,
									onChange: (e) => setGalAudience(e.target.value),
									className: "px-3 py-2 border border-slate-200 rounded-lg bg-white",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "everyone",
											children: "Everyone"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "parents",
											children: "Parents"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "students",
											children: "Students"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "staff",
											children: "Staff Only"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: galDesc,
							onChange: (e) => setGalDesc(e.target.value),
							placeholder: "Short event summary...",
							className: "w-full px-3 py-2 border border-slate-200 rounded-lg"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer",
								children: "Publish Album"
							})
						})
					]
				}),
				isAdmin && photoTargetAlbumId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleAddPhoto,
					className: "bg-white rounded-xl border border-slate-200 p-5 space-y-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-bold text-slate-900",
								children: "Add Photo to Album"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setPhotoTargetAlbumId(null);
									setPhotoDataUrl(void 0);
								},
								className: "text-slate-500 hover:text-slate-800 cursor-pointer",
								children: "Close"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 md:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: photoCaption,
								onChange: (e) => setPhotoCaption(e.target.value),
								placeholder: "Photo Caption *",
								className: "px-3 py-2 border border-slate-200 rounded-lg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4 text-indigo-600" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: photoDataUrl ? "Photo attached" : "Upload PNG/JPG (optional, max 1.5MB)" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/png,image/jpeg,image/webp,image/gif",
										onChange: handlePhotoFile,
										className: "hidden"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold cursor-pointer",
								children: "Add Photo Highlight"
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-4",
					children: albums.map((album) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-5 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mb-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "px-2 py-0.5 rounded-md border text-[10px] font-bold uppercase bg-indigo-50 text-indigo-700 border-indigo-200",
										children: album.category
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[11px] text-slate-500",
										children: album.event_date
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-bold text-slate-900",
									children: album.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500 mt-0.5",
									children: album.description
								})
							] }), isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setPhotoTargetAlbumId(album.album_id),
									className: "px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] font-semibold cursor-pointer inline-flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Add Photo" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										dbStore.deleteGalleryAlbum(album.album_id);
										flashNotice(`Deleted album "${album.title}".`);
									},
									className: "p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
							children: [album.photos.map((ph) => {
								const toneClass = ph.accent_tone === "emerald" ? "bg-emerald-50 border-emerald-200 text-emerald-900" : ph.accent_tone === "amber" ? "bg-amber-50 border-amber-200 text-amber-900" : ph.accent_tone === "sky" ? "bg-sky-50 border-sky-200 text-sky-900" : "bg-indigo-50 border-indigo-200 text-indigo-900";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `rounded-lg border overflow-hidden ${toneClass}`,
									children: [ph.data_url && SAFE_IMAGE_DATA_URL_REGEX.test(ph.data_url) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: ph.data_url,
										alt: ph.caption,
										className: "w-full h-32 object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-24 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-7 h-7 opacity-40" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "px-3 py-2 text-xs font-medium bg-white/80 border-t border-slate-200/60 text-slate-800",
										children: ph.caption
									})]
								}, ph.photo_id);
							}), album.photos.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-span-2 py-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-lg",
								children: "No photos added to this album yet."
							})]
						})]
					}, album.album_id))
				})
			] })
		]
	});
};
//#endregion
export { Package as n, Image as r, OtherServicesHubModule as t };
