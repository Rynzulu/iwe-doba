import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { a as LoaderCircle, o as ArrowLeft, t as downloadElementAsPdf } from "./pdfGenerator-CODnLYlf.js";
import { t as Download } from "./download-LT1gnEZ4.js";
import { G as createLucideIcon, J as apiClient, K as useAuth, M as CreditCard, N as CircleCheck, P as CircleAlert, Pt as require_react, X as dbStore, d as ShieldCheck, g as Printer, i as X, q as require_jsx_runtime } from "./index-BhjAq4Zo.js";
import { f as LockOpen } from "./PrintableReportCardModal-CV4uGEM6.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Smartphone = createLucideIcon("smartphone", [["rect", {
	width: "14",
	height: "20",
	x: "5",
	y: "2",
	rx: "2",
	ry: "2",
	key: "1yt0o3"
}], ["path", {
	d: "M12 18h.01",
	key: "mhygvu"
}]]);
//#endregion
//#region src/components/modals/RecordPaymentModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var isMobileMoneyChannel = (ch) => ch === "MTN Mobile Money" || ch === "Airtel Money" || ch === "Zamtel Kwacha";
var RecordPaymentModal = ({ fee, onClose, onSuccess }) => {
	const { currentUser } = useAuth();
	const gateway = dbStore.getFinanceGatewaySettings();
	const totalAmount = Number(fee.total_amount) || 0;
	const paidAmount = Number(fee.paid_amount) || 0;
	const remaining = Math.max(0, totalAmount - paidAmount);
	const isGuardianOrLearner = currentUser?.role === "parent" || currentUser?.role === "student";
	const [amount, setAmount] = (0, import_react.useState)(remaining.toFixed(2));
	const [paymentChannel, setPaymentChannel] = (0, import_react.useState)("MTN Mobile Money");
	const [referenceNo, setReferenceNo] = (0, import_react.useState)("");
	const [payerAccount, setPayerAccount] = (0, import_react.useState)(() => {
		const stu = dbStore.getStudents().find((s) => Number(s.student_id) === Number(fee.student_id));
		return dbStore.extractGuardianPhone(stu) || "";
	});
	const [notes, setNotes] = (0, import_react.useState)("");
	const [verifyLive, setVerifyLive] = (0, import_react.useState)(true);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [verifiedSuccess, setVerifiedSuccess] = (0, import_react.useState)(null);
	const isMobileMoney = isMobileMoneyChannel(paymentChannel);
	const shouldUseLiveVerification = isGuardianOrLearner || isMobileMoney && verifyLive;
	const merchantHint = paymentChannel === "MTN Mobile Money" ? `MTN MoMo Merchant: ${gateway.mtn_momo_merchant_code} (${gateway.mtn_momo_account_name})` : paymentChannel === "Airtel Money" ? `Airtel Money Merchant: ${gateway.airtel_money_merchant_code} (${gateway.airtel_money_account_name})` : paymentChannel === "Zamtel Kwacha" ? `Zamtel Kwacha Code: ${gateway.zamtel_kwacha_merchant_code}` : paymentChannel === "Bank Transfer / EFT" ? `${gateway.bank_name} · Acc ${gateway.bank_account_number} (${gateway.bank_branch})` : paymentChannel === "Online Card Checkout" ? gateway.online_checkout_label : "Bursary Cash / Institutional Counter";
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMsg(null);
		const payNum = parseFloat(amount);
		if (isNaN(payNum) || payNum <= 0) {
			setErrorMsg("Enter a valid positive ZMW payment amount.");
			return;
		}
		if (shouldUseLiveVerification) {
			if (!isMobileMoneyChannel(paymentChannel)) {
				setErrorMsg("Select MTN Mobile Money, Airtel Money, or Zamtel Kwacha to verify online.");
				return;
			}
			const cleanPhone = payerAccount.replace(/\s+/g, "").trim();
			const cleanRef = referenceNo.trim().toUpperCase();
			if (!/^(\+?260|0)?[579]\d{7,8}$/.test(cleanPhone)) {
				setErrorMsg("Enter a valid Zambian Mobile Money number (e.g. 0977123456 or +260966123456).");
				return;
			}
			if (!/^[A-Z0-9-]{6,40}$/.test(cleanRef)) {
				setErrorMsg("Enter the 6–40 character Mobile Money Transaction ID from your SMS confirmation.");
				return;
			}
			setIsSubmitting(true);
			try {
				if (!isGuardianOrLearner) await apiClient.pushStateToMysql(dbStore.getState()).catch(() => {});
				const res = await apiClient.verifyMobileMoneyPayment({
					fee_id: fee.fee_id,
					channel: paymentChannel,
					reference_no: cleanRef,
					payer_phone: cleanPhone,
					amount: payNum
				});
				if (!res.reachable) {
					setErrorMsg(res.message);
					return;
				}
				if (!res.success || !res.verification) {
					setErrorMsg(res.message || "Mobile money verification failed. Check the Reference ID and retry.");
					return;
				}
				const localSync = dbStore.applyVerifiedMobileMoneyResult({
					fee: res.fee,
					transaction: res.transaction,
					verification: res.verification
				});
				const updatedFee = res.fee || fee;
				const unlocked = Boolean(res.auto_unlocked_results || localSync.autoUnlocked);
				onSuccess(updatedFee, {
					autoUnlocked: unlocked,
					verifiedOnline: true
				});
				setVerifiedSuccess({
					fee: updatedFee,
					receiptNo: updatedFee.receipt_no || "Verified",
					referenceNo: cleanRef,
					autoUnlocked: unlocked,
					message: res.message
				});
			} finally {
				setIsSubmitting(false);
			}
			return;
		}
		const updated = dbStore.recordFeePayment(fee.fee_id, payNum, {
			payment_channel: paymentChannel,
			reference_no: referenceNo.trim() || void 0,
			payer_phone_or_account: payerAccount.trim() || void 0,
			notes: notes.trim() || `Paid via ${paymentChannel}`,
			recorded_by: currentUser?.privileges?.full_name || currentUser?.username || "Bursar / Admin"
		});
		if (updated) {
			onSuccess(updated, { verifiedOnline: false });
			onClose();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md my-8 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [shouldUseLiveVerification ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-5 h-5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-5 h-5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-semibold text-slate-900 text-base",
						children: isGuardianOrLearner ? "Verify & Pay Tuition (Mobile Money)" : "Record Fee Payment (ZMW)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-slate-500",
						children: shouldUseLiveVerification ? "Instant MoMo / Airtel / Zamtel Verification & Auto-Clearance" : "Kwacha, Mobile Money & Bursary Desk Receipts"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: "p-1 text-slate-400 hover:text-slate-600 rounded cursor-pointer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				})]
			}), verifiedSuccess ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-6 space-y-4 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-bold text-emerald-950 text-sm",
								children: "Mobile Money Payment Verified"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-emerald-800 leading-relaxed",
								children: verifiedSuccess.message
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500",
									children: "Official Receipt No:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono font-bold text-slate-900",
									children: verifiedSuccess.receiptNo
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500",
									children: "MoMo Reference ID:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono font-semibold text-indigo-700",
									children: verifiedSuccess.referenceNo
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500",
									children: "Remaining Invoice Balance:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono font-bold text-emerald-700",
									children: ["K ", Math.max(0, Number(verifiedSuccess.fee.total_amount) - Number(verifiedSuccess.fee.paid_amount)).toFixed(2)]
								})]
							})
						]
					}),
					verifiedSuccess.autoUnlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3.5 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center gap-2.5 text-indigo-900 font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "w-4 h-4 text-indigo-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tuition balance cleared — fee-balance result lock automatically lifted!" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end pt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg cursor-pointer",
							children: "Done"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "p-6 space-y-4 text-xs",
				children: [
					errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 text-rose-600 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500",
									children: "Student:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-slate-900",
									children: [
										fee.first_name,
										" ",
										fee.last_name
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500",
									children: "Invoice:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-800",
									children: fee.title
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500",
									children: "Total Billed:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono tabular-nums font-semibold",
									children: ["K ", totalAmount.toFixed(2)]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500",
									children: "Already Paid:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono tabular-nums text-emerald-700",
									children: ["K ", paidAmount.toFixed(2)]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between border-t border-slate-200 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-slate-700",
									children: "Remaining Due:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono tabular-nums font-bold text-rose-700",
									children: ["K ", remaining.toFixed(2)]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block font-medium text-slate-700 mb-1",
						children: "Payment Amount (ZMW / K) *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute left-3 top-2.5 font-bold font-mono text-xs text-slate-500",
							children: "K"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							step: "0.01",
							min: "0.01",
							max: remaining > 0 ? remaining : void 0,
							required: true,
							value: amount,
							onChange: (e) => setAmount(e.target.value),
							className: "w-full pl-8 pr-3 py-2 border border-slate-200 rounded-lg text-slate-900 font-mono tabular-nums text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-medium text-slate-700 mb-1",
							children: "Payment Channel *"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: paymentChannel,
							onChange: (e) => setPaymentChannel(e.target.value),
							className: "w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "MTN Mobile Money",
									children: "MTN Mobile Money (MoMo)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Airtel Money",
									children: "Airtel Money"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "Zamtel Kwacha",
									children: "Zamtel Kwacha"
								}),
								!isGuardianOrLearner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Online Card Checkout",
										children: "Online Card / Bank Checkout"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Bank Transfer / EFT",
										children: "Bank Transfer / EFT"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Cash",
										children: "Cash at Bursar Counter"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Cheque",
										children: "Institutional Cheque"
									})
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "w-3.5 h-3.5 text-indigo-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: merchantHint
							})]
						})
					] }),
					isMobileMoney && !isGuardianOrLearner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 cursor-pointer select-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: verifyLive,
							onChange: (e) => setVerifyLive(e.target.checked),
							className: "rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-medium text-emerald-950",
							children: "Verify Reference ID online & auto-unlock cleared fee result locks"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-medium text-slate-700 mb-1",
							children: isMobileMoney ? "Mobile Number Paid From *" : "Payer Account / Phone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: shouldUseLiveVerification,
							placeholder: isMobileMoney ? "e.g. 0977123456" : "Account / Name",
							value: payerAccount,
							onChange: (e) => setPayerAccount(e.target.value),
							className: "w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block font-medium text-slate-700 mb-1",
							children: isMobileMoney ? "MoMo / Airtel Transaction ID *" : "Bank / Receipt Ref No."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: shouldUseLiveVerification,
							placeholder: shouldUseLiveVerification ? "e.g. MP260412-9914" : "Auto if blank",
							value: referenceNo,
							onChange: (e) => setReferenceNo(e.target.value),
							className: "w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-900 font-mono uppercase focus:outline-none focus:ring-2 focus:ring-emerald-500"
						})] })]
					}),
					!shouldUseLiveVerification && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "block font-medium text-slate-700 mb-1",
						children: "Receipt Remarks"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						placeholder: "Optional payment note...",
						value: notes,
						onChange: (e) => setNotes(e.target.value),
						className: "w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-end gap-3 pt-4 border-t border-slate-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 cursor-pointer",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: isSubmitting,
							className: "inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 text-white font-semibold rounded-lg shadow-sm cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSubmitting ? "Verifying..." : shouldUseLiveVerification ? "Verify & Post ZMW Payment" : "Post ZMW Payment" })]
						})]
					})
				]
			})]
		})
	});
};
//#endregion
//#region src/components/modals/PrintableFeeReceiptModal.tsx
var PrintableFeeReceiptModal = ({ fee, onClose }) => {
	const [isDownloading, setIsDownloading] = (0, import_react.useState)(false);
	const handlePrint = () => {
		window.print();
	};
	const handleDownloadPdf = async () => {
		const receiptEl = document.querySelector(".printable-fee-receipt-body");
		if (!receiptEl) return;
		setIsDownloading(true);
		try {
			const filename = `Fee_Receipt_${fee.receipt_no || `REC-${fee.fee_id.toString().padStart(4, "0")}`}_${fee.first_name || "Student"}_${fee.last_name || "Receipt"}.pdf`;
			await downloadElementAsPdf(receiptEl, filename);
		} catch (e) {
			console.error("PDF receipt download error:", e);
		} finally {
			setIsDownloading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		document.body.classList.add("print-modal-active");
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.classList.remove("print-modal-active");
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [onClose]);
	const totalAmount = Number(fee.total_amount) || 0;
	const paidAmount = Number(fee.paid_amount) || 0;
	const balance = Math.max(0, totalAmount - paidAmount);
	const systemInfo = dbStore.getSchoolInfoForStudent(fee.student_id);
	const schoolName = systemInfo.school_name || "Katete Secondary School";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		className: "printable-modal-overlay fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/70 backdrop-blur-xs print:static print:inset-auto print:p-0 print:m-0 print:bg-white print:overflow-visible print:block print:w-full print:h-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "printable-modal-card relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 print:static print:w-full print:max-w-none print:max-h-none print:block print:my-0 print:border-none print:shadow-none print:rounded-none print:overflow-visible",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "print:hidden shrink-0 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3.5 bg-slate-900 text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onClose,
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back / Exit" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-semibold tracking-wide",
							children: "Official Fee Receipt"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleDownloadPdf,
								disabled: isDownloading,
								className: "flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors cursor-pointer",
								children: [isDownloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin text-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDownloading ? "Generating..." : "Download PDF" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handlePrint,
								className: "flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-lg transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Print Receipt" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: onClose,
								className: "p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer",
								"aria-label": "Close modal",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "printable-fee-receipt-body flex-1 overflow-y-auto p-5 sm:p-10 print:p-0 print:overflow-visible bg-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b-2 border-slate-900 pb-5 mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [systemInfo.logo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: systemInfo.logo_url,
									alt: "School Crest",
									className: "w-16 h-16 object-contain",
									referrerPolicy: "no-referrer"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-14 h-14 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xl uppercase",
									children: schoolName.charAt(0)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-xl font-bold tracking-tight text-slate-900 uppercase",
										children: schoolName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-600 font-medium",
										children: "Finance & Bursary Division"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-400",
										children: [
											systemInfo.address,
											" ",
											systemInfo.center_no ? `· ${systemInfo.center_no}` : ""
										]
									})
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs uppercase font-bold text-slate-500 block",
										children: "Receipt Number"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-mono font-bold text-slate-900",
										children: fee.receipt_no || `REC-2026-${fee.fee_id.toString().padStart(4, "0")}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-500 mt-1",
										children: ["Date: ", (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
											year: "numeric",
											month: "short",
											day: "numeric"
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-slate-500 uppercase block font-medium",
									children: "Billed To (Student)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-bold text-slate-900",
									children: [
										fee.first_name,
										" ",
										fee.last_name
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-slate-500 block font-mono mt-0.5",
									children: ["Adm No: ", fee.admission_no]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-500 uppercase block font-medium",
										children: "Academic Placement"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-semibold text-slate-900",
										children: [
											fee.class_name || "Grade 10",
											" · ",
											fee.section || "Section A"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-slate-500 block mt-0.5",
										children: ["Payment Status: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "uppercase text-slate-800",
											children: fee.status
										})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-xs border-collapse mb-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-slate-300 bg-slate-100 text-slate-700 uppercase font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-left",
											children: "Item Description"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-center",
											children: "Due Date"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Total Invoiced"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2.5 px-3 text-right",
											children: "Amount Paid"
										})
									]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-slate-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 px-3 font-semibold text-slate-900",
											children: fee.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 px-3 text-center text-slate-600",
											children: fee.due_date
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-3 px-3 text-right font-mono tabular-nums text-slate-900",
											children: ["K ", totalAmount.toFixed(2)]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-3 px-3 text-right font-mono tabular-nums font-bold text-emerald-700",
											children: ["K ", paidAmount.toFixed(2)]
										})
									] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t-2 border-slate-900 font-bold bg-slate-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										colSpan: 2,
										className: "py-2.5 px-3 text-slate-700 uppercase",
										children: "Settlement Balance Remaining"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										colSpan: 2,
										className: "py-2.5 px-3 text-right font-mono tabular-nums text-base text-slate-900",
										children: ["K ", balance.toFixed(2)]
									})]
								}) })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Payment authenticated and recorded in ZMW institutional ledger." })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold uppercase tracking-wider font-mono text-[11px]",
								children: [fee.payment_channel || "Cash / Bank Transfer", fee.reference_no ? ` · Ref: ${fee.reference_no}` : ""]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-8 pt-6 border-t border-slate-200 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-500 leading-relaxed",
								children: [
									"This document serves as an official receipt from ",
									schoolName,
									". Retain this copy for your tax and school enrollment verification records."
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right flex flex-col items-end",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-48 h-10 border-b border-slate-400 flex items-end justify-center pb-1 italic text-slate-600",
										children: "Martha Higgins"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block mt-1 font-semibold text-slate-700",
										children: "Authorized Bursar Officer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] text-slate-400",
										children: [schoolName, " Bursary & Accounts Dept"]
									})
								]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "print:hidden shrink-0 px-4 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-slate-500",
						children: "Press Esc or click Back / Exit to leave receipt."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onClose,
						className: "inline-flex items-center gap-1.5 px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back / Exit" })]
					})]
				})
			]
		})
	});
};
//#endregion
export { RecordPaymentModal as n, PrintableFeeReceiptModal as t };
