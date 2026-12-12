
    const TAB_CONFIG = [{name:"Digital Receipts",bg:"#eff6ff",border:"#93c5fd",ink:"#164e63",activeBg:"#164e63",svg:""},
      {
        name: "Overview",
        bg: "#eff6ff", border: "#93c5fd", ink: "#1e3a8a", activeBg: "#1e3a8a",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`
      },
      {
        name: "Profile",
        bg: "#f0f9ff", border: "#7dd3fc", ink: "#0369a1", activeBg: "#0369a1",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6"/></svg>`
      },
      {
        name: "People",
        bg: "#f0fdfa", border: "#5eead4", ink: "#0f766e", activeBg: "#0f766e",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 11a4 4 0 1 0-8 0"/><path d="M2 20c0-2.8 3.1-5 7-5"/><path d="M15 20c0-2.8 3.1-5 7-5"/><circle cx="18" cy="8" r="3"/></svg>`
      },
      {
        name: "Book",
        bg: "#eef2ff", border: "#a5b4fc", ink: "#3730a3", activeBg: "#3730a3",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
      },
      {
        name: "Box",
        bg: "#f8fafc", border: "#94a3b8", ink: "#334155", activeBg: "#334155",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>`
      },
      {
        name: "Bill",
        bg: "#ecfdf5", border: "#6ee7b7", ink: "#047857", activeBg: "#047857",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>`
      },
      {
        name: "Payments",
        bg: "#f0fdf4", border: "#86efac", ink: "#15803d", activeBg: "#15803d",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/></svg>`
      },
      {
        name: "Voucher",
        bg: "#faf5ff", border: "#d8b4fe", ink: "#6b21a8", activeBg: "#6b21a8",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V7z"/><path d="M12 9v6"/></svg>`
      },
      {
        name: "Day Book",
        bg: "#f1f5f9", border: "#94a3b8", ink: "#1e293b", activeBg: "#1e293b",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M14.5 9h-3a2 2 0 0 0 0 4h3a2 2 0 0 1 0 4h-3"/><path d="M12 7v2"/><path d="M12 15v2"/></svg>`
      },
      {name: "Cash Book", bg: "#ecfdf5", border: "#86efac", ink: "#166534", activeBg: "#166534", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M6 9h3M15 9h3"/></svg>`},
      {name:"Handover",bg:"#f3e8ff",border:"#c084fc",ink:"#6b21a8",activeBg:"#6b21a8",svg:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h18l-4-4M21 16H3l4 4"/></svg>`},
      {name:"Category",bg:"#e0f2fe",border:"#7dd3fc",ink:"#075985",activeBg:"#075985",svg:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16M4 12h12M4 19h8"/></svg>`},
      {
        name: "Status",
        bg: "#fffbeb", border: "#fcd34d", ink: "#92400e", activeBg: "#92400e",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`
      },
      {
        name: "Reports",
        bg: "#eff6ff", border: "#93c5fd", ink: "#1d4ed8", activeBg: "#1d4ed8",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-6"/></svg>`
      },
      {name:"Resources",bg:"#ecfdf5",border:"#6ee7b7",ink:"#115e59",activeBg:"#115e59",svg:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21V8l9-5 9 5v13H3zM7 21V11h10v10M7 15h10M7 18h10"/></svg>`},
      {
        name: "Search",
        bg: "#f0f9ff", border: "#7dd3fc", ink: "#075985", activeBg: "#075985",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>`
      },
      {
        name: "Special Note",
        bg: "#fef2f2", border: "#fca5a5", ink: "#991b1b", activeBg: "#991b1b",
        svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`
      }
    ];

    const STORAGE_KEY = "CM_MEMORIAL_CENTRE_MADAVOOR_V165_PROFILE_PEOPLE_ONLY";
    const LEGACY_STORAGE_KEY = "CM_MEMORIAL_CENTRE_MADAVOOR_V159_PROFILE_PEOPLE_ONLY";

    const BOOK_FIXED_STATUSES = ["Non Collected", "Partial", "Collected"];
    const BOX_FIXED_STATUSES = ["Fresh", "Used", "Damage"];

    const PROFILE_SUBHEADINGS = [
      { key: "personal", label: "Personal Information" },
      { key: "work", label: "Work Information" },
      { key: "salary", label: "Salary Information" },
      { key: "partner_ledger", label: "Partner Ledger" },
      { key: "books", label: "Books" },
      { key: "box", label: "Box" }, { key: "collection", label: "Collection" },
      { key: "referral", label: "Referral" },
      { key: "relief", label: "Relief" },
      { key: "assets", label: "Assets" }, { key: "bank", label: "Bank" }
    ];

    function updateClock() {
      const now = new Date();
      const tEl = document.getElementById("liveTime");
      const dEl = document.getElementById("liveDate");
      if (tEl) tEl.textContent = now.toLocaleTimeString("en-GB", { hour12: true });
      if (dEl) {
        dEl.textContent = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;
      }
    }

    function todayFormatted() {
      const now = new Date();
      return `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;
    }

    function esc(v) {
      return String(v ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function money(n) {
      const val = Number(n) || 0;
      return "₹" + val.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function parseNumericAmount(val) {
      const cleaned = String(val ?? "").replace(/[^0-9.-]/g, "");
      const num = parseFloat(cleaned);
      return Number.isFinite(num) ? num : 0;
    }

    function showToast(msg) {
      const toast = document.getElementById("toastBox");
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.remove("hidden");
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
    }

    function defaultPersonalInfo(name = "", mobile = "") {
      return {
        profileName: name,
        houseName: "",
        mobile: mobile,
        place: "",
        localBodyType: "",
        localBodyName: "",
        landmark: "",
        pincode: "",
        district: "",
        state: "",
        country: "",
        sameAsPersonal: false,
        fatherName: "",
        fatherHouseName: "",
        fatherMobile: "",
        fatherPlace: "",
        fatherLocalBodyType: "",
        fatherLocalBodyName: "",
        fatherLandmark: "",
        fatherPincode: "",
        fatherDistrict: "",
        fatherState: "",
        fatherCountry: "",
        eduReligious: "",
        eduGraduation: "",
        joiningDate: "",
        archiveDate: "",
        endingDate: "",
        referredById: "",
        referredByName: "",
        referredByDate: ""
      };
    }

    function defaultSubDataForProfile(name = "", mobile = "") {
      return {
        personal: defaultPersonalInfo(name, mobile),
        work: {
          department: "",
          workCountry: "",
          workState: "",
          workDistrict: "",
          workLocalBodyType: "",
          workLocalBody: "",
          workPinNumber: "",
          workWardOrDivision: "",
          workArea: ""
        },
        salary: {
          generalCommissionOne: "",
          generalAllowanceOne: "",
          generalCommissionTwo: "",
          generalAllowanceTwo: "",
          customCommissionPlans: []
        },
        partner_ledger: {
          date: "",
          advance: "",
          balance: "",
          entries: []
        },
        books: { assignedBooks: "", leafRange: "", bookStatusSummary: "", notes: "" },
        box: { assignedBoxes: "", boxLocation: "", boxStatusSummary: "", notes: "" },
        referral: { entries: [] },
        relief: { date: "", givenAmount: "", givenProduct: "", notes: "", entries: [] },
        assets: {
          date: "",
          product: "",
          assetNo: "",
          returnAssetNo: "",
          returnReason: "",
          entries: [],
          returnEntries: []
        }
      };
    }

    function v129ClearPaymentEntry(ui) {
      Object.assign(ui, {entryProfileId:'',entryProfileName:'',entryPeopleName:'',entryPeopleMobile:'',cashAmount:'',voucherAmount:'',entryAmount:'',entryNote:'',description:'',_mobileOwner:''});
    }
    function defaultPaymentsUi() {
      return {
        mainSub: "add_pay",
        entryCategory: "profile",
        entryDate: todayFormatted(),
        entryProfileId: "",
        entryProfileName: "",
        entryPeopleName: "",
        entryPeopleMobile: "",
        entryDirection: "receive",
        entryHeadMode: "both",
        cashAmount: "",
        voucherAmount: "",
        entryAmountType: "cash",
        entryAmount: "",
        sheetSub: "profile",
        profFromDate: "",
        profToDate: "",
        peopleSheetDateSearch: "",
        peopleSheetDate2Search: "",
        peopleSheetShowAll: false,
        peopleSheetDateApplied: false,
        peopleInnerSub: "people",
        sbDate: "",
        sbName: "",
        sbMobile: "",
        peopleResultMode: "all",
        focusedPersonName: "",
        focusedPersonMobile: "",
        subFromDate: "",
        subToDate: ""
      };
    }

    function defaultPeopleUi() {
      return {
        mainSub: "people",
        peopleListOpen: false,
        searchModeOpen: false,
        searchQuery: "",
        selectedPersonKey: "",
        personSheetOpen: false,
        personSheetAllOpen: false,
        personFromDate: "",
        personToDate: "",
        sheetFromDate: "",
        sheetToDate: "",
        selectedSheetRowIds: [],
        shareMenuKey: ""
      };
    }

    function defaultState() {
      return {
        activeTab: "People",
        overviewRibbonOpen: true,
        inHandCash: 0,
        inHandVoucher: 0,
        people: [],
        profiles: [],
        profileUi: {
          searchQuery: "",
          dropdownOpen: false,
          allListOpen: false,
          selectedProfileId: "",
          activeSubKey: "",
          statusInput: "",
          refDropdownOpen: false,
          piOpenSections: {profile_info:true},
          workOpenSections: {},
          workDeptOptionOpen: false,
          plSheetOpen: false,
          plFromDate: "",
          plToDate: "",
          reliefSheetOpen: false,
          reliefFromDate: "",
          reliefToDate: "",
          assetGivenOpen: false,
          assetReturnOpen: false,
          assetInHandOpen: false,
          assetSheetOpen: false,
          assetReturnSheetOpen: false,
          assetInHandSheetOpen: false,
          assetFromDate: "",
          assetToDate: "",
          sheetExpandedMap: {},
          shareMenuKey: "",
          draftsByProfile: {}
        },
        paymentsUi: defaultPaymentsUi(),
        peopleUi: defaultPeopleUi(),
        statusUi: {
          mainSub: "status",
          searchQuery: "",
          filterMode: "Active", // "Active" | "Archive" | "Closed" | "All"
          closedFromDate: "",
          closedToDate: "",
          closedDateApplied: false
        },
        specialNoteUi: {
          mainSub: "special_note",
          filterDate: todayFormatted(),
          editorOpen: false,
          draftText: ""
        },
        specialNotes: [],
        voucherUi: {
          mainSub: "voucher",
          date: "",
          description: "",
          amount: ""
        },
        vouchers: [],
        cashBookUi: {
          mainSub: "cash_book",
          fromDate: "",
          toDate: ""
        },
        summaryBills: [],
        paymentsProfileSheet: [],
        paymentsPeopleHistory: [],
        bookUi: {
          mainSub: "press_order",
          activeSub: ""
        },
        bookTypes: [],
        books: [],
        boxTypes: [],
        boxes: [],
        bills: [],
        payments: []
      };
    }

    function ensureProfileStore() {
      const baseDef = defaultState();
      if (!Array.isArray(state.profiles)) {
        state.profiles = baseDef.profiles;
      }
      state.profiles = state.profiles.map((p, idx) => {
        const baseSub = defaultSubDataForProfile(p.name || "", p.mobile || "");
        const existingSub = p.subData && typeof p.subData === "object" ? p.subData : {};
        const mergedSub = {};
        PROFILE_SUBHEADINGS.forEach(s => {
          mergedSub[s.key] = { ...baseSub[s.key], ...(existingSub[s.key] || {}) };
        });
        if (!Array.isArray(mergedSub.referral.entries)) mergedSub.referral.entries = [];
        if (!Array.isArray(mergedSub.salary.customCommissionPlans)) mergedSub.salary.customCommissionPlans = [];
        if (!Array.isArray(mergedSub.partner_ledger.entries)) mergedSub.partner_ledger.entries = [];
        if (!Array.isArray(mergedSub.relief.entries)) mergedSub.relief.entries = [];
        if (!Array.isArray(mergedSub.assets.entries)) mergedSub.assets.entries = [];
        if (!Array.isArray(mergedSub.assets.returnEntries)) mergedSub.assets.returnEntries = [];

        const mobileVal = p.mobile || mergedSub.personal.mobile || "";
        const profNameVal = mergedSub.personal.profileName ?? p.name ?? "";
        mergedSub.personal.profileName = profNameVal;
        mergedSub.personal.mobile = mobileVal;
        return {
          ...p,
          id: p.id || ("PRF_" + (idx + 1)),
          name: profNameVal,
          mobile: mobileVal,
          status: p.status || "Active",
          subData: mergedSub
        };
      });

      if (typeof state.inHandCash !== "number") state.inHandCash = parseNumericAmount(state.inHandCash);
      if (typeof state.inHandVoucher !== "number") state.inHandVoucher = parseNumericAmount(state.inHandVoucher);

      if (!state.profileUi || typeof state.profileUi !== "object") {
        state.profileUi = baseDef.profileUi;
      }
      if (!state.profileUi.draftsByProfile || typeof state.profileUi.draftsByProfile !== "object") state.profileUi.draftsByProfile = {};
      if (!state.profileUi.piOpenSections || typeof state.profileUi.piOpenSections !== "object") state.profileUi.piOpenSections = {};
      if (!state.profileUi.workOpenSections || typeof state.profileUi.workOpenSections !== "object") state.profileUi.workOpenSections = {};
      if (typeof state.profileUi.workDeptOptionOpen !== "boolean") state.profileUi.workDeptOptionOpen = false;
      if (typeof state.profileUi.plSheetOpen !== "boolean") state.profileUi.plSheetOpen = false;
      if (typeof state.profileUi.plFromDate !== "string") state.profileUi.plFromDate = "";
      if (typeof state.profileUi.plToDate !== "string") state.profileUi.plToDate = "";
      if (typeof state.profileUi.reliefSheetOpen !== "boolean") state.profileUi.reliefSheetOpen = false;
      if (typeof state.profileUi.reliefFromDate !== "string") state.profileUi.reliefFromDate = "";
      if (typeof state.profileUi.reliefToDate !== "string") state.profileUi.reliefToDate = "";
      if (typeof state.profileUi.assetGivenOpen !== "boolean") state.profileUi.assetGivenOpen = false;
      if (typeof state.profileUi.assetReturnOpen !== "boolean") state.profileUi.assetReturnOpen = false;
      if (typeof state.profileUi.assetInHandOpen !== "boolean") state.profileUi.assetInHandOpen = false;
      if (typeof state.profileUi.assetSheetOpen !== "boolean") state.profileUi.assetSheetOpen = false;
      if (typeof state.profileUi.assetReturnSheetOpen !== "boolean") state.profileUi.assetReturnSheetOpen = false;
      if (typeof state.profileUi.assetInHandSheetOpen !== "boolean") state.profileUi.assetInHandSheetOpen = false;
      if (typeof state.profileUi.assetFromDate !== "string") state.profileUi.assetFromDate = "";
      if (typeof state.profileUi.assetToDate !== "string") state.profileUi.assetToDate = "";
      if (!state.profileUi.sheetExpandedMap || typeof state.profileUi.sheetExpandedMap !== "object") state.profileUi.sheetExpandedMap = {};
      if (typeof state.profileUi.shareMenuKey !== "string") state.profileUi.shareMenuKey = "";
      if (typeof state.profileUi.plShowAll !== "boolean") state.profileUi.plShowAll = false;

      const defPayUi = defaultPaymentsUi();
      // Preserve the object referenced by the live payment input handlers.
      if (!state.paymentsUi || typeof state.paymentsUi !== "object") state.paymentsUi = {};
      for (const [key, value] of Object.entries(defPayUi)) {
        if (!(key in state.paymentsUi)) state.paymentsUi[key] = value;
      }
      if (!["", "add_pay", "sheet"].includes(state.paymentsUi.mainSub)) state.paymentsUi.mainSub = "add_pay";
      if (!["profile", "people"].includes(state.paymentsUi.sheetSub)) state.paymentsUi.sheetSub = "profile";
      if (!["people", "search_by"].includes(state.paymentsUi.peopleInnerSub)) state.paymentsUi.peopleInnerSub = "people";
      if (typeof state.paymentsUi.peopleSheetDateSearch !== "string") state.paymentsUi.peopleSheetDateSearch = "";
      if (typeof state.paymentsUi.peopleSheetDate2Search !== "string") state.paymentsUi.peopleSheetDate2Search = "";
      if (typeof state.paymentsUi.peopleSheetShowAll !== "boolean") state.paymentsUi.peopleSheetShowAll = false;
      if (typeof state.paymentsUi.peopleSheetDateApplied !== "boolean") state.paymentsUi.peopleSheetDateApplied = false;

      const defPplUi = defaultPeopleUi();
      state.peopleUi = {
        ...defPplUi,
        ...(state.peopleUi && typeof state.peopleUi === "object" ? state.peopleUi : {})
      };
      if (!["", "people", "sheet"].includes(state.peopleUi.mainSub)) state.peopleUi.mainSub = "people";
      if (!Array.isArray(state.peopleUi.selectedSheetRowIds)) state.peopleUi.selectedSheetRowIds = [];

      if (!Array.isArray(state.paymentsProfileSheet) || state.paymentsProfileSheet.length === 0) {
        state.paymentsProfileSheet = baseDef.paymentsProfileSheet;
      }
      if (!Array.isArray(state.paymentsPeopleHistory) || state.paymentsPeopleHistory.length === 0) {
        state.paymentsPeopleHistory = baseDef.paymentsPeopleHistory;
      }
      if (!Array.isArray(state.people) || state.people.length === 0) {
        state.people = baseDef.people;
      }
      if (!state.statusUi || typeof state.statusUi !== "object") {
        state.statusUi = { mainSub: "status", searchQuery: "", filterMode: "Active" };
      }
      if (!["", "status"].includes(state.statusUi.mainSub)) {
        state.statusUi.mainSub = "status";
      }
      if (typeof state.statusUi.searchQuery !== "string") state.statusUi.searchQuery = "";
      if (!["Active", "Archive", "Reactive", "All"].includes(state.statusUi.filterMode)) {
        state.statusUi.filterMode = "Active";
      }
      if (typeof state.statusUi.closedFromDate !== "string") state.statusUi.closedFromDate = "";
      if (typeof state.statusUi.closedToDate !== "string") state.statusUi.closedToDate = "";
      if (typeof state.statusUi.closedDateApplied !== "boolean") state.statusUi.closedDateApplied = false;
      state.profiles.forEach(p=>{if(p.status==='Closed')p.status='Archive';});
      if (!state.voucherUi || typeof state.voucherUi !== "object") {
        state.voucherUi = { mainSub: "voucher", date: "", description: "", amount: "" };
      }
      if (!["", "voucher"].includes(state.voucherUi.mainSub)) {
        state.voucherUi.mainSub = "voucher";
      }
      if (!Array.isArray(state.vouchers)) {
        state.vouchers = [];
      }
      if (!state.bookUi || typeof state.bookUi !== "object") {
        state.bookUi = { mainSub: "press_order", activeSub: "" };
      }
      if (typeof state.bookUi.mainSub !== "string") {
        state.bookUi.mainSub = "press_order";
      }
      if (typeof state.bookUi.activeSub !== "string") {
        state.bookUi.activeSub = "";
      }
      if (!Array.isArray(state.bookSerials)) {
        state.bookSerials = [];
      }
      if (!Array.isArray(state.bookTypes)) {
        state.bookTypes = [];
      }
      if (!Array.isArray(state.pressOrders)) {
        state.pressOrders = [];
      }
      if (!state.pressOrderUi || typeof state.pressOrderUi !== "object") {
        state.pressOrderUi = {};
      }
      const defPoUi = {
        activeSub: "order", // "order" | "status"
        mode: "other", // "other" | "box"
        pressName: "",
        amountPerBook: "",
        bookSerial: "",
        bookType: "",
        bookStartNo: "",
        leavesCount: "",
        leavesStartNo: "",
        needCount: "",
        serialPopOpen: false,
        serialNewInput: "",
        typePopOpen: false,
        typeNewInput: "",
        selectedOrderId: "",
        statusSheetExpanded: false
      };
      state.pressOrderUi = { ...defPoUi, ...state.pressOrderUi };
      if (!["order", "status"].includes(state.pressOrderUi.activeSub)) {
        state.pressOrderUi.activeSub = "order";
      }
      if (!["other", "box"].includes(state.pressOrderUi.mode)) {
        state.pressOrderUi.mode = "other";
      }
      if (!state.cashBookUi || typeof state.cashBookUi !== "object") {
        state.cashBookUi = { mainSub: "cash_book", fromDate: "", toDate: "" };
      }
      if (!["", "cash_book"].includes(state.cashBookUi.mainSub)) {
        state.cashBookUi.mainSub = "cash_book";
      }
      if (typeof state.cashBookUi.fromDate !== "string") state.cashBookUi.fromDate = "";
      if (typeof state.cashBookUi.toDate !== "string") state.cashBookUi.toDate = "";
      if (!state.specialNoteUi || typeof state.specialNoteUi !== "object") {
        state.specialNoteUi = { mainSub: "special_note", filterDate: todayFormatted(), editorOpen: false, draftText: "" };
      }
      if (!["", "special_note", "profile_note"].includes(state.specialNoteUi.mainSub)) {
        state.specialNoteUi.mainSub = "special_note";
      }
      if (typeof state.specialNoteUi.filterDate !== "string" || !state.specialNoteUi.filterDate.trim()) {
        state.specialNoteUi.filterDate = todayFormatted();
      }
      if (typeof state.specialNoteUi.editorOpen !== "boolean") {
        state.specialNoteUi.editorOpen = false;
      }
      if (typeof state.specialNoteUi.draftText !== "string") {
        state.specialNoteUi.draftText = "";
      }
      if (!Array.isArray(state.specialNotes)) {
        state.specialNotes = [];
      }
      if (!Array.isArray(state.summaryBills)) {
        state.summaryBills = [];
      }
    }

    function loadState() {
      try {
        const raw = cmStorage.getItem(STORAGE_KEY);
        if (!raw) {
          const fresh = defaultState();
          const previous = JSON.parse(cmStorage.getItem(LEGACY_STORAGE_KEY) || cmStorage.getItem('CM_MEMORIAL_CENTRE_MADAVOOR_V154_PROFILE_ONLY') || '{}');
          fresh.profiles = (Array.isArray(previous.profiles) ? previous.profiles : []).map(p => {
            const subData = defaultSubDataForProfile(p.name, p.mobile);
            for (const k of ['personal','work','salary']) subData[k] = {...subData[k], ...(p.subData?.[k] || {})};
            const clean = {id:p.id,name:p.name,mobile:p.mobile,status:p.status,subData};
            for (const k of ['photo','reactivatedFrom','reactivatedTo']) if (p[k] !== undefined) clean[k]=p[k];
            return clean;
          });
          fresh.v138AdminHistory = [];
          fresh.people = (Array.isArray(previous.people) ? previous.people : []).map(p => ({id:p.id,name:p.name,mobile:p.mobile,date:p.date}));
          fresh.activeTab = 'Overview';
          if (!previous.profiles?.length && !previous.people?.length) fresh.v193OpeningReset = Date.now();
          return fresh;
        }
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return defaultState();
        return { ...defaultState(), ...parsed };
      } catch {
        return defaultState();
      }
    }

    const hasStoredState = !!cmStorage.getItem(STORAGE_KEY);
    let state = loadState();
    state.profileUi.dept146=""; state.profileUi.allListOpen=false;
    ensureProfileStore();
    // V193: one-time opening balance reset, preserving original history and inventory.
    let openingResetAccepted = false;
    if (!state.v193OpeningReset && (hasStoredState || state.profiles.length || state.people.length)
        && (typeof cmIsAdmin !== 'function' || cmIsAdmin())
        && window.confirm('Legacy opening balances have not been reset. Apply the V193 opening-balance reset now? A backup will be saved first. Cancel to open without changing any records.')) {
      const backupKey=STORAGE_KEY+'_BEFORE_V193_RESET';
      let backupOK=false;
       try { if(!cmStorage.getItem(backupKey)) cmStorage.setItem(backupKey,JSON.stringify(state),'startup-backup'); backupOK=true; } catch(e) { alert('Balance reset not performed: unable to save backup.'); }
      if(backupOK){
        const date=todayFormatted(), stamp=Date.now(), note='Opening balance reset (V193)';
        state.inHandCash=0; state.inHandVoucher=0; state.archiveBankAdjust=[0,0];
        state.v182SettledBills=(state.bills||[]).map(b=>String(b.id));
        for(const p of state.profiles||[]){
          p.subData=p.subData||{};
          const l=p.subData.partner_ledger||(p.subData.partner_ledger={entries:[]});
          l.entries=Array.isArray(l.entries)?l.entries:[];
          l.date=date; l.advance='0'; l.balance='0'; l.advanceBalance='0';
          l.entries.push({id:'RESET193_'+p.id,date,advance:'0',balance:'0',note});
          const d=state.profileUi?.draftsByProfile?.[p.id]; if(d) d.partner_ledger=JSON.parse(JSON.stringify(l));
          (state.paymentsProfileSheet||(state.paymentsProfileSheet=[])).push({id:'RESET193_'+p.id,date,name:p.name,profileId:p.id,kandunees:'0',advance:'0',balance:'0',note});
        }
        const people=getPeopleDirectoryList();
        for(const p of people){(state.paymentsPeopleHistory||(state.paymentsPeopleHistory=[])).push({id:'RESET193_'+p.key,date,name:p.name,mobile:p.mobile==='—'?'':p.mobile,advance:'0',balance:'0',cashBalance:'0',advanceBalance:'0',note});}
        state.v193OpeningReset=stamp;
         try{cmStorage.setItem(STORAGE_KEY,JSON.stringify(state),'startup-reset');openingResetAccepted=true;}catch(e){alert('Unable to persist balance reset.');}
      }
    }
    v129ClearPaymentEntry(state.paymentsUi);
    function v124Valid(p){return !!(String(p?.name||'').trim() && String(p?.mobile||'').trim() && String(p?.subData?.work?.department||'').trim());}
    // Keep removed legacy records in a recovery backup, outside active profiles.
    const v124Invalid=state.profiles.filter(p=>!v124Valid(p));
    if(v124Invalid.length){
      state.incompleteProfileBackup=[...(state.incompleteProfileBackup||[]),...v124Invalid];
      const ids=new Set(v124Invalid.map(p=>p.id));
      state.profiles=state.profiles.filter(v124Valid);
      for(const id of ids)delete state.profileUi.draftsByProfile[id];
      if(ids.has(state.profileUi.selectedProfileId)){state.profileUi.selectedProfileId=null;state.profileUi.searchQuery='';}
      // Keep the recovery backup in memory; a read-only startup must not
      // persist this cleanup or advance the shared snapshot version.
    }
    if (openingResetAccepted) cmStorage.setItem(STORAGE_KEY, JSON.stringify(state), 'startup-reset');
    else cmStorage.setBaseline(STORAGE_KEY, JSON.stringify(state));

    function saveState(operation = 'state-save') {
      queueMicrotask(()=>{if(typeof v153Live === "function") v153Live();});
      try {
        cmStorage.setItem(STORAGE_KEY, JSON.stringify({...state,profiles:state.profiles.filter(v124Valid),profileUi:{...state.profileUi,draftsByProfile:Object.fromEntries(Object.entries(state.profileUi.draftsByProfile||{}).filter(([id])=>state.profiles.some(p=>p.id===id&&v124Valid(p)))),selectedProfileId:state.profiles.some(p=>p.id===state.profileUi.selectedProfileId&&v124Valid(p))?state.profileUi.selectedProfileId:null}}), operation);
      } catch {}
    }

    var v164Group = null;
    function goTab(tabName) {
      v164Group = null;
      if(tabName === "Payments" || state.activeTab === "Payments") v129ClearPaymentEntry(state.paymentsUi);
      if(tabName!=="Profile"){
        const pending=state.profiles.filter(p=>!v124Valid(p));
        for(const p of pending)delete state.profileUi.draftsByProfile[p.id];
        if(pending.some(p=>p.id===state.profileUi.selectedProfileId))state.profileUi.selectedProfileId=null;
        state.profiles=state.profiles.filter(v124Valid);
      }
      if (tabName === "Overview") {
        if (state.activeTab === "Overview") {
          state.overviewRibbonOpen = !state.overviewRibbonOpen;
        } else {
          state.activeTab = "Overview";
          state.overviewRibbonOpen = true;
        }
      } else {
        state.activeTab = tabName;
      }
      saveState('navigation');
      renderTabs();
      renderView();
    }

    const ROLE_TABS = {
      office: [['Contacts',['Profile']],['Transactions',['Digital Receipts']],['Search',['Search']]],
      management: [['Transactions',['Digital Receipts']]],
      field_executive: [['Contacts',['Profile']]],
      cashier: [['Accounts',['Handover']],['Transactions',['Digital Receipts']]]
    };
    function allowedTabs() {
      const role = typeof cmRole === 'function' ? cmRole() : '';
      const groups = ROLE_TABS[role];
      return groups ? groups.flatMap(group => group[1]) : null;
    }
    function renderTabs() {
      const bar = document.getElementById("tabsBar");
      if (!bar) return;
      const allGroups = [['Overview',['Overview']],['Contacts',['Profile','People']],['Inventory',['Book','Box']],['Transactions',['Bill','Payments','Voucher','Digital Receipts']],['Accounts',['Day Book','Cash Book','Handover']],['Management',['Category','Status','Reports','Special Note']],['Resources',['Resources']],['Search',['Search']]];
      const groups = ROLE_TABS[typeof cmRole === 'function' ? cmRole() : ''] || allGroups;
      const current=groups.find(g=>g[0]===v164Group)||groups.find(g=>g[1].includes(state.activeTab))||groups[0];
      const button=(cfg,label,attr,active)=>`<button type="button" ${attr}="${esc(label)}" style="--tab-bg:${cfg.bg};--tab-border:${cfg.border};--tab-ink:${cfg.ink};--tab-active-bg:${cfg.activeBg}" class="tab-btn ${active?'active':''}">${cfg.svg}<span>${esc(label)}</span></button>`;
      bar.innerHTML=groups.map(g=>button(TAB_CONFIG.find(c=>c.name===g[1][0]),g[0],'data-v163-group',g[0]==='Overview'?v209Overview:g===current)).join('');
      let sub=document.getElementById('v163Subnav');
      if(!sub){sub=document.createElement('div');sub.id='v163Subnav';sub.className='nav-bar';bar.after(sub);}
      function show(g){sub.hidden=g[1].length===1;sub.style.display=sub.hidden?'none':'';sub.innerHTML=g[1].length===1?'':g[1].map(n=>button(TAB_CONFIG.find(c=>c.name===n),n,'data-tab-btn',!v164Group&&state.activeTab===n)).join('');sub.querySelectorAll('[data-tab-btn]').forEach(btn=>btn.onclick=()=>goTab(btn.dataset.tabBtn));}
      show(current);
      bar.querySelectorAll('[data-v163-group]').forEach(btn=>btn.onclick=()=>{const g=groups.find(x=>x[0]===btn.dataset.v163Group);if(g[1].length===1){if(g[0]==='Overview'){v209Overview=!v209Overview;btn.classList.toggle('active',v209Overview);btn.setAttribute('aria-pressed',String(v209Overview));const root=document.getElementById('appRoot');if(v209Overview){if(!document.getElementById('overviewBoxesSection'))root.insertAdjacentHTML('afterbegin',buildOverviewBoxesHtml());}else{document.getElementById('overviewBoxesSection')?.remove();}bindOverviewBoxEvents();return;}goTab(g[1][0]);return;}v164Group=g[0];renderTabs();renderView();});
    }

    let ovExpanded = {
      Profile: false,
      People: false,
      Books: false,
      Box: false,
      HandOver: false
    };
    let handOverAmtVisible = false;

    function buildOverviewBoxesHtml() {
      // Receiving an order updates inventory in receivePressOrderAction. Viewing
      // Overview must never silently change inventory or save a snapshot.
      const activeCnt = state.profiles.filter(p => (p.status || "Active") === "Active").length;
      const archiveCnt = state.profiles.filter(p => p.status === "Archive").length;
      const closedCnt = state.profiles.filter(p => p.reactivatedTo).length;
      const totalProf = activeCnt + archiveCnt + closedCnt;
      const profHasData = totalProf > 0;

      const totalPeople = state.people.length;
      const peopleHasData = totalPeople > 0;

      const overviewRows = bwRows().filter(r => r.status !== 'Issued');
      const bookTypes = Array.isArray(state.bookTypes) ? state.bookTypes : [];
      
      const totalBooks = overviewRows.filter(r=>r.status!=='Lost').length;
      const totalBoxes = bxStore().types.reduce((s,t)=>s+bxTotal(bxStore().stock[t]),0);
      const cashVal = Number(state.inHandCash) || 0;
      const voucherVal = Number(state.inHandVoucher) || 0;
      const handOverTotal = cashVal + voucherVal;
      const handOverHasData = true;
      const overviewStatuses = ['Non Collected','Partial','Collected','Lost'];
      const renderOverviewTypes = (types, rows) => [...new Set([...types,...rows.map(r=>r.type)].filter(Boolean))].map(tName => {
        const cells = overviewStatuses.map(st => `<div class="ov-cell"><div class="ov-cell-lbl">${esc(st)}</div><div class="ov-cell-val">${rows.filter(r=>r.type===tName && r.status===st).length}</div></div>`).join('');
        return `<div class="ov-type-block"><div class="ov-type-name">${esc(tName)}</div><div class="ov-mini-grid-3">${cells}</div></div>`;
      }).join('');
      const booksDetailHtml = renderOverviewTypes(bookTypes,overviewRows);
      const boxDetailHtml = bxOverview();
      const dbBooks = state.digitalReceipts && Array.isArray(state.digitalReceipts.books) ? state.digitalReceipts.books : [];
      const dbIssued = dbBooks.filter(b => b.status === 'Issued').length;
      const dbCollected = dbBooks.filter(b => b.status === 'Returned' || b.status === 'Collected').length;
      const dbNonCollected = dbBooks.filter(b => !['Issued','Returned','Collected'].includes(b.status)).length;
      const dbTotal = dbNonCollected + dbIssued + dbCollected;

      const cell=(k,v)=>`<div class="ov-cell"><div class="ov-cell-lbl">${k}</div><div class="ov-cell-val">${v}</div></div>`;
      const booksWithDb = `${booksDetailHtml}<div class="ov-db-block"><div class="ov-db-title">DB · Digital Books</div><div class="ov-db-grid">${cell('Total',dbTotal)}${cell('Non-collected',dbNonCollected)}${cell('Issued',dbIssued)}${cell('Collected',dbCollected)}</div></div>`;
      const details={Profile:cell('Active',activeCnt)+cell('Archive',archiveCnt)+cell('Reactive',closedCnt),People:cell('Total People',totalPeople),Books:booksWithDb,Box:boxDetailHtml};
      const counts={Profile:totalProf,People:totalPeople,Books:totalBooks,Box:totalBoxes};
      const pair=(keys,side)=>`<section class="v206pair" data-side="${side}" role="button" tabindex="0" aria-expanded="${v206Expanded[side]}">${keys.map((k,i)=>`<div class="v206slide" id="card${k}" ${i!==v206Index[side]?'hidden':''}><div class="v206heading"><span class="v206title">${k}</span><button type="button" data-v206arrow="${side}" aria-label="Switch to ${keys[1-i]}">›</button></div><div class="v206count">${counts[k]}</div><div class="ov-details" ${v206Expanded[side]?'':'hidden'}>${details[k]}</div></div>`).join('')}</section>`;
      return `<div id="overviewBoxesSection" class="ov-section-wrap"><div class="v206grid">${pair(['Profile','People'],0)}<section id="cardHandOver" class="v206handover" role="button" tabindex="0" aria-expanded="${ovExpanded.HandOver}"><div class="v206heading"><span class="v206title">Handover</span></div><button type="button" id="rupeeRevealBtn" class="rupee-badge" aria-pressed="${handOverAmtVisible}">${handOverAmtVisible?esc(money(handOverTotal)):'₹'}</button><div id="v153LiveAmounts" ${ovExpanded.HandOver?'':'hidden'}></div></section>${pair(['Books','Box'],1)}</div></div>`;
    }
    let v206Index=[0,0],v206Expanded=[false,false],v206Timer=null;
    function bindOverviewBoxEvents(){
      clearInterval(v206Timer);
      const root=document.getElementById('overviewBoxesSection');if(!root)return;
      const show=(side)=>{root.querySelectorAll(`[data-side="${side}"] .v206slide`).forEach((el,i)=>el.hidden=i!==v206Index[side]);};
      const setPair=(side,on)=>{v206Expanded[side]=on;root.querySelectorAll(`[data-side="${side}"] .ov-details`).forEach(el=>el.hidden=!on);const box=root.querySelector(`[data-side="${side}"]`);if(box)box.setAttribute('aria-expanded',String(on));};
      const togglePair=side=>setPair(side,!v206Expanded[side]);
      const setHandover=on=>{ovExpanded.HandOver=on;if(!on)handOverAmtVisible=false;const box=document.getElementById('cardHandOver');if(box)box.setAttribute('aria-expanded',String(on));if(typeof v153Live==='function')v153Live();};
      const isControl=e=>e.target.closest('button,a,input,select,textarea,label,#rupeeRevealBtn');
      root.querySelectorAll('.v206pair').forEach(el=>{const side=Number(el.dataset.side);el.addEventListener('click',e=>{if(isControl(e))return;togglePair(side);});el.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!isControl(e)){e.preventDefault();togglePair(side);}});});
      root.querySelectorAll('[data-v206arrow]').forEach(el=>el.onclick=e=>{e.stopPropagation();const i=Number(el.dataset.v206arrow);v206Index[i]=1-v206Index[i];show(i);});
      const hand=document.getElementById('cardHandOver');
      if(hand){hand.addEventListener('click',e=>{if(e.target.closest('#rupeeRevealBtn'))return;setHandover(!ovExpanded.HandOver);});hand.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.target.closest('#rupeeRevealBtn')){e.preventDefault();setHandover(!ovExpanded.HandOver);}});}
      v206Timer=setInterval(()=>{if(!root.isConnected){clearInterval(v206Timer);return;}for(let i=0;i<2;i++){if(!v206Expanded[i]&&!root.querySelector(`[data-side="${i}"]:hover`)){v206Index[i]=1-v206Index[i];show(i);}}},7000);
      const btn=document.getElementById('rupeeRevealBtn');if(btn)btn.onclick=e=>{e.stopPropagation();handOverAmtVisible=!handOverAmtVisible;btn.setAttribute('aria-pressed',String(handOverAmtVisible));if(typeof v153Live==='function')v153Live();};
      if(typeof v153Live==='function')v153Live();
    }

    function parseAnyDateMs(s) {
      const t = String(s || "").trim();
      if (!t) return null;
      if (/^\d{4}-\d{2}-\d{2}$/.test(t)) {
        const [y, m, day] = t.split("-").map(Number);
        return new Date(y, m - 1, day).getTime();
      }
      if (/^\d{2}\/\d{2}\/\d{4}$/.test(t)) {
        const [day, m, y] = t.split("/").map(Number);
        return new Date(y, m - 1, day).getTime();
      }
      const ms = Date.parse(t);
      return Number.isNaN(ms) ? null : ms;
    }

    function filterByDateRange(entries, fromDt, toDt) {
      const fStr = String(fromDt || "").trim();
      const tStr = String(toDt || "").trim();
      if (!fStr && !tStr) return entries;
      const fromMs = parseAnyDateMs(fStr);
      const toMs = parseAnyDateMs(tStr);
      const minBound = (fromMs !== null && toMs !== null) ? Math.min(fromMs, toMs) : fromMs;
      const maxBound = (fromMs !== null && toMs !== null) ? Math.max(fromMs, toMs) : toMs;

      return entries.filter(en => {
        const eMs = parseAnyDateMs(en.date);
        if (minBound !== null && maxBound === null) {
          if (eMs === null) return String(en.date || "").toLowerCase().includes(fStr.toLowerCase());
          return eMs >= minBound;
        }
        if (minBound === null && maxBound !== null) {
          if (eMs === null) return String(en.date || "").toLowerCase().includes(tStr.toLowerCase());
          return eMs <= maxBound;
        }
        if (minBound !== null && maxBound !== null) {
          if (eMs === null) {
            return String(en.date || "").toLowerCase().includes(fStr.toLowerCase()) ||
                   String(en.date || "").toLowerCase().includes(tStr.toLowerCase());
          }
          return eMs >= minBound && eMs <= maxBound;
        }
        const qLow = (fStr || tStr).toLowerCase();
        return String(en.date || "").toLowerCase().includes(qLow);
      });
    }

    function escapeCsvCell(v) {
      const s = String(v ?? "");
      if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
      return s;
    }

    function triggerDownloadBlob(blob, filename) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function exportSheetAsFormat(title, headers, rows, format) {
      const file=makeSheetFile(title,headers,rows,format,sheetBase(title));
      triggerDownloadBlob(file,file.name);
    }
    function sheetBase(title){return String(title||'sheet').replace(/[^a-z0-9]+/gi,'_').replace(/^_|_$/g,'')||'sheet';}
    function v161xml(v){return String(v??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function v161zip(parts){const enc=new TextEncoder(),out=[],central=[];let pos=0;const crc=b=>{let c=-1;for(const x of b){c^=x;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^-1)>>>0;};const block=(n,fields)=>{let b=new Uint8Array(n),d=new DataView(b.buffer);for(const [p,v,l] of fields)l===2?d.setUint16(p,v,true):d.setUint32(p,v,true);return b;};for(const [name,str] of Object.entries(parts)){let k=enc.encode(name),b=enc.encode(str),c=crc(b);let h=block(30,[[0,0x04034b50,4],[4,20,2],[14,c,4],[18,b.length,4],[22,b.length,4],[26,k.length,2]]);out.push(h,k,b);central.push(block(46,[[0,0x02014b50,4],[4,20,2],[6,20,2],[16,c,4],[20,b.length,4],[24,b.length,4],[28,k.length,2],[42,pos,4]]),k);pos+=h.length+k.length+b.length;}let size=central.reduce((a,b)=>a+b.length,0),n=Object.keys(parts).length;return [...out,...central,block(22,[[0,0x06054b50,4],[8,n,2],[10,n,2],[12,size,4],[16,pos,4]])];}
function makeSheetFile(title,headers,rr,format,base){const x=v161xml,rows=[headers,...rr],ns='http://schemas.openxmlformats.org/',rel=ns+'package/2006/relationships',office=ns+'officeDocument/2006/relationships',ct=ns+'package/2006/content-types';if(format==='excel'||format==='word'){let excel=format==='excel',path=excel?'xl/workbook.xml':'word/document.xml',mime=excel?'spreadsheetml.sheet':'wordprocessingml.document',parts={};parts['[Content_Types].xml']=`<Types xmlns="${ct}"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/${path}" ContentType="application/vnd.openxmlformats-officedocument.${mime}.main+xml"/>${excel?'<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>':''}</Types>`;parts['_rels/.rels']=`<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${office}/officeDocument" Target="${path}"/></Relationships>`;if(excel){parts[path]=`<workbook xmlns="${ns}spreadsheetml/2006/main" xmlns:r="${office}"><sheets><sheet name="Report" sheetId="1" r:id="rId1"/></sheets></workbook>`;parts['xl/_rels/workbook.xml.rels']=`<Relationships xmlns="${rel}"><Relationship Id="rId1" Type="${office}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`;parts['xl/worksheets/sheet1.xml']=`<worksheet xmlns="${ns}spreadsheetml/2006/main"><sheetData>${[[title],...rows].map((r,i)=>`<row r="${i+1}">${r.map(c=>`<c t="inlineStr"><is><t xml:space="preserve">${x(c)}</t></is></c>`).join('')}</row>`).join('')}</sheetData></worksheet>`;}else{const p=v=>`<w:p><w:r><w:t xml:space="preserve">${x(v)}</w:t></w:r></w:p>`;parts[path]=`<w:document xmlns:w="${ns}wordprocessingml/2006/main"><w:body>${p(title)}<w:tbl><w:tblPr><w:tblBorders><w:bottom w:val="single" w:sz="4"/><w:insideH w:val="single" w:sz="4"/></w:tblBorders></w:tblPr>${rows.map(r=>'<w:tr>'+r.map(c=>'<w:tc>'+p(c)+'</w:tc>').join('')+'</w:tr>').join('')}</w:tbl><w:sectPr/></w:body></w:document>`;}return new File(v161zip(parts),base+(excel?'.xlsx':'.docx'),{type:'application/vnd.openxmlformats-officedocument.'+mime});}return v161pdf(title,rows,base);}
function v161pdf(title,rows,base){const enc=new TextEncoder(),pages=[],W=1240,H=1754;let c,g,y;function page(){if(c)pages.push(c.toDataURL('image/jpeg',.92).split(',')[1]);c=document.createElement('canvas');c.width=W;c.height=H;g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,W,H);g.fillStyle='#17365d';g.font='bold 28px "Noto Sans Malayalam", "Nirmala UI", sans-serif';g.fillText(title.slice(0,100),50,65,W-100);g.font='22px "Noto Sans Malayalam", "Nirmala UI", sans-serif';y=115;}page();for(const r of rows){let line='';for(const ch of Array.from(r.map(v=>String(v??'')).join('   |   '))){if(g.measureText(line+ch).width>W-100||ch==='\n'){if(y>H-65)page();g.fillText(line,50,y);y+=34;line='';}if(ch!=='\n')line+=ch;}if(y>H-65)page();g.fillText(line,50,y);y+=42;}pages.push(c.toDataURL('image/jpeg',.92).split(',')[1]);let parts=[],offset=[0],len=0;const add=v=>{let b=typeof v==='string'?enc.encode(v):v;parts.push(b);len+=b.length;};const obj=(i,v)=>{offset[i]=len;add(i+' 0 obj\n');for(const b of v)add(b);add('\nendobj\n');};add('%PDF-1.4\n');obj(1,['<< /Type /Catalog /Pages 2 0 R >>']);obj(2,['<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>']);pages.forEach((p,i)=>{let n=3+i*3,b=Uint8Array.from(atob(p),v=>v.charCodeAt(0)),s='q 595 0 0 842 0 0 cm /Im0 Do Q';obj(n,[`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 ${n+1} 0 R >> >> /Contents ${n+2} 0 R >>`]);obj(n+1,[`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${b.length} >>\nstream\n`,b,'\nendstream']);obj(n+2,[`<< /Length ${s.length} >>\nstream\n${s}\nendstream`]);});let start=len;add('xref\n0 '+offset.length+'\n0000000000 65535 f \n'+offset.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offset.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF');return new File(parts,base+'.pdf',{type:'application/pdf'});}

    function v150BillHtml(title,rr){return '<html><head><meta charset="utf-8"><style>body{font:14px Arial;color:#172b45;max-width:650px;margin:40px auto;padding:20px}h1{text-align:center;font-size:24px}table{width:100%;border-collapse:collapse}td{padding:12px 4px;border-bottom:1px solid #e2e8f0}td:last-child{text-align:right}</style></head><body><h1>'+esc(title)+'</h1><hr><div style="text-align:right"><strong>Bill No: '+esc(rr[0][1])+'</strong><p>Date: '+esc(rr[1][1])+'</p></div><strong>Name: '+esc(rr[2][1])+'</strong><table>'+rr.slice(3).map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join('')+'</table><style>#tabsBar,#v163Subnav{justify-content:center;flex-wrap:wrap;min-width:0;width:100%;box-sizing:border-box;margin-inline:auto;gap:7px;padding:8px 12px}#tabsBar .tab-btn,#v163Subnav .tab-btn{min-height:34px;justify-content:center;box-sizing:border-box;white-space:nowrap}#v163Subnav[hidden]{display:none!important}</style><style>.v220grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.v220grid section{min-width:0;padding:10px;border:1px solid #dbe5eb;border-radius:10px;background:#fff}.v220grid h4{color:#115e59;margin:0 0 12px}.v220grid input{width:100%;min-width:0;box-sizing:border-box}.v220grid form{display:grid;gap:8px;margin-bottom:12px}.v220row{padding:9px 0;border-bottom:1px solid #e2e8f0;overflow-wrap:anywhere}.v220row small{display:block;margin:4px 0}.v220row button{font-size:11px;padding:5px}@media(max-width:600px){.v220grid{grid-template-columns:1fr}}</style></body></html>';}
function printSheetWithType(title, headers, rows, printType) {if(title==='CM Memorial Centre Madavoor'&&rows[0]?.[0]==='Bill No'){const w=window.open('','_blank');if(w){w.document.write(v150BillHtml(title,rows));w.document.close();w.focus();w.print();}return;}
      const tableRows = rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
      const layoutStyle = printType === "excel"
        ? "table{width:100%;border-collapse:collapse;font-family:Consolas,Arial,sans-serif;font-size:11.5px;} th,td{border:1px solid #475569;padding:6px 8px;text-align:left;} th{background:#cbd5e1;}"
        : printType === "word"
          ? "body{font-family:Georgia,'Times New Roman',serif;max-width:780px;margin:0 auto;} table{width:100%;border-collapse:collapse;font-size:12px;margin-top:12px;} th,td{border:1px solid #94a3b8;padding:8px 10px;text-align:left;} th{background:#f1f5f9;}"
          : "body{font-family:Arial,sans-serif;padding:20px;} table{width:100%;border-collapse:collapse;font-size:12px;} th,td{border:1px solid #cbd5e1;padding:7px 9px;text-align:left;} th{background:#e2e8f0;}";

      const printWin = window.open("", "_blank", "width=860,height=660");
      if (printWin) {
        printWin.document.write(`<!DOCTYPE html><html><head><title>${esc(title)} (${esc(String(printType || "").toUpperCase())})</title><style>${layoutStyle} @page{size:A4 landscape;margin:12mm} td,th{overflow-wrap:anywhere} thead{display:table-header-group} tr{break-inside:avoid}</style></head><body><h2 style="${title==='CM Memorial Centre Madavoor'?'font-size:28px;text-align:center':''}">${esc(title)}${title==='CM Memorial Centre Madavoor'?'':' — '+esc(String(printType || "").toUpperCase())+' Print'}</h2><table><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${tableRows}</tbody></table><script>window.onload=function(){window.print();};<\/script><style>input[type=checkbox],label:has(input[type=checkbox]){touch-action:manipulation}input[type=checkbox]{cursor:pointer;transition:none!important;animation:none!important}</style><style>.v220grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.v220grid section{min-width:0;padding:10px;border:1px solid #dbe5eb;border-radius:10px;background:#fff}.v220grid h4{color:#115e59;margin:0 0 12px}.v220grid input{width:100%;min-width:0;box-sizing:border-box}.v220grid form{display:grid;gap:8px;margin-bottom:12px}.v220row{padding:9px 0;border-bottom:1px solid #e2e8f0;overflow-wrap:anywhere}.v220row small{display:block;margin:4px 0}.v220row button{font-size:11px;padding:5px}@media(max-width:600px){.v220grid{grid-template-columns:1fr}}</style></body></html>`);
        printWin.document.close();
      }
      showToast(`Printing "${title}" in ${String(printType || "").toUpperCase()} format.`);
    }

    async function shareSheetFile(title,headers,rows,format,base){
      const file=makeSheetFile(title,headers,rows,format,base||sheetBase(title));
      try { if(/Android|iPhone|iPad/i.test(navigator.userAgent) && navigator.canShare?.({files:[file]}) && navigator.share){await navigator.share({files:[file],title});return;} }
      catch(e){if(e.name==='AbortError')return;}
      triggerDownloadBlob(file,file.name);
      showToast('File downloaded. Attach it in your already signed-in WhatsApp or email app.');
    }
    function renderSheetActionToolbar(menuKey){return `<div class="sheet-action-bar" data-export-key="${esc(menuKey)}"><div class="sheet-action-group"><label>Format <select data-export-format><option value="pdf">PDF</option><option value="excel">Excel</option><option value="word">Word</option></select></label><button type="button" class="sheet-act-btn" data-export-action="download">Download</button><button type="button" class="sheet-act-btn" data-export-action="print">Print</button><button type="button" class="sheet-act-btn" data-export-action="share">Share</button></div></div>`;}
    function handleSheetAction(e,root,title,headers,rows,base){const action=e.target.closest('[data-export-action]')?.dataset.exportAction;if(!action)return;const format=root.querySelector('[data-export-format]').value;if(action==='print')printSheetWithType(title,headers,rows,format);else if(action==='download'){const file=makeSheetFile(title,headers,rows,format,base||sheetBase(title));triggerDownloadBlob(file,file.name);}else if(action==='share')shareSheetFile(title,headers,rows,format,base);}
    function bindSheetActionEvents(menuKey,title,headers,rows){rows=v160Rows(headers,rows);document.querySelectorAll('[data-export-key]').forEach(root=>{if(root.dataset.exportKey===menuKey)root.onclick=e=>handleSheetAction(e,root,title,headers,rows);});}

    /* ==================== PEOPLE TAB ==================== */
    function getPeopleDirectoryList() {
      const map = new Map();
      (state.people || []).forEach(p => {
        const nVal = String(p.name || "").trim();
        const mVal = String(p.mobile || "").trim();
        const key = `${nVal.toLowerCase()}__${mVal}`;
        if (!map.has(key)) {
          map.set(key, { key, name: nVal || "—", mobile: mVal || "—", date: p.date || "" });
        } else if (mVal && map.get(key).mobile === "—") {
          map.get(key).mobile = mVal;
        }
      });
      (state.paymentsPeopleHistory || []).forEach(h => {
        const nVal = String(h.name || "").trim();
        const mVal = String(h.mobile || "").trim();
        const key = `${nVal.toLowerCase()}__${mVal}`;
        if (!map.has(key)) {
          map.set(key, { key, name: nVal || "—", mobile: mVal || "—", date: h.date || "" });
        } else if (mVal && map.get(key).mobile === "—") {
          map.get(key).mobile = mVal;
        }
      });
      return Array.from(map.values());
    }

    function getPeopleSheetLedgerRows() {
      const dir = getPeopleDirectoryList();
      const rows = [];
      const coveredKeys = new Set();

      (state.paymentsPeopleHistory || []).forEach((h, idx) => {
        const nVal = String(h.name || "").trim();
        const mVal = String(h.mobile || "").trim();
        const matched = dir.find(d =>
          (nVal && d.name.toLowerCase() === nVal.toLowerCase()) ||
          (mVal && d.mobile !== "—" && d.mobile === mVal)
        );
        if (matched) coveredKeys.add(matched.key);
        rows.push({
          rowId: h.id || `PPH_ROW_${idx}`,
          date: h.date || "—",
          name: nVal || (matched ? matched.name : "—"),
          mobile: mVal || (matched ? matched.mobile : "—"),
          advance: h.advance ?? h.advanceBalance ?? "0",
          balance: h.balance ?? h.advanceBalance ?? "0", note: h.note || ""
        });
      });

      dir.forEach((item, idx) => {
        if (!coveredKeys.has(item.key)) {
          rows.push({
            rowId: item.key || `PPL_ONLY_${idx}`,
            date: item.date || "—",
            name: item.name || "—",
            mobile: item.mobile || "—",
            advance: "0",
            balance: "0"
          });
        }
      });

      return rows;
    }

    function getMatchingPeopleByQuery(q) {
      const query = String(q || "").trim().toLowerCase();
      if (!query) return [];
      return getPeopleDirectoryList().filter(item =>
        String(item.name || "").toLowerCase().includes(query) ||
        String(item.mobile || "").toLowerCase().includes(query)
      );
    }

    function getPersonLedgerEntries(personObj) {
      if (!personObj) return [];
      const pName = String(personObj.name || "").trim().toLowerCase();
      const pMob = String(personObj.mobile || "").trim();
      return (state.paymentsPeopleHistory || []).filter(h => {
        const hName = String(h.name || "").trim().toLowerCase();
        const hMob = String(h.mobile || "").trim();
        const nameMatch = pName && hName === pName;
        const mobMatch = pMob && pMob !== "—" && hMob && hMob === pMob;
        return nameMatch || mobMatch;
      });
    }

    function getLatestPersonEntry(personObj) {
      const entries = getPersonLedgerEntries(personObj);
      if (entries.length === 0) {
        return {
          date: personObj && personObj.date ? personObj.date : "—",
          advance: "0",
          balance: "0"
        };
      }
      const last = entries[entries.length - 1];
      return {
        date: last.date || "—",
        advance: last.advance ?? last.advanceBalance ?? "0",
        balance: last.balance ?? last.advanceBalance ?? "0", note: last.note || ""
      };
    }

    function getPersonExportData(personObj) {
      const pplUi = state.peopleUi;
      const allEntries = getPersonLedgerEntries(personObj);
      const hasDateFilter = Boolean(String(pplUi.personFromDate || "").trim() || String(pplUi.personToDate || "").trim());
      if (hasDateFilter) {
        const filtered = filterByDateRange(allEntries, pplUi.personFromDate, pplUi.personToDate);
        return filtered.map(en => [en.date || "—", en.advance ?? "0", en.balance ?? "0", en.note || ""]);
      }
      if (pplUi.personSheetAllOpen) {
        return allEntries.map(en => [en.date || "—", en.advance ?? "0", en.balance ?? "0", en.note || ""]);
      }
      const latest = getLatestPersonEntry(personObj);
      return [[latest.date, latest.advance, latest.balance, latest.note || ""]];
    }

    function buildPeopleTabHtml() {
      ensureProfileStore();
      const pplUi = state.peopleUi;
      const isPeopleMain = pplUi.mainSub === "people";
      const isSheetMain = pplUi.mainSub === "sheet";
      const allDir = getPeopleDirectoryList();
      const matchedList = getMatchingPeopleByQuery(pplUi.searchQuery);
      const selectedPerson = allDir.find(x => x.key === pplUi.selectedPersonKey) || null;

      const filteredSheetItems = filterByDateRange(getPeopleSheetLedgerRows(), pplUi.sheetFromDate, pplUi.sheetToDate);
      const selectedIdSet = new Set(pplUi.selectedSheetRowIds || []);
      const allVisibleSelected = filteredSheetItems.length > 0 && filteredSheetItems.every(r => selectedIdSet.has(r.rowId));

      const peopleDirectoryListHtml = pplUi.peopleListOpen
        ? `<div class="prof-subcontent-box" style="margin-top:10px;">
            <div class="prof-sub-toolbar"><span class="prof-sub-title">People List</span></div>
            ${renderSheetActionToolbar("people_list")}
            <div class="people-vertical-list">
              ${allDir.length > 0
                ? allDir.map(item => `
                    <div class="people-vertical-row">
                      <span class="people-v-name">${esc(item.name)}</span>
                      <span class="people-v-mob">${esc(item.mobile)}</span>
                    </div>`).join("")
                : `<div class="prof-muted-note">No people found.</div>`}
            </div>
          </div>` : "";

      let personSheetHtml = "";
      if (pplUi.personSheetOpen && selectedPerson) {
        const latest = getLatestPersonEntry(selectedPerson);
        const allEntries = getPersonLedgerEntries(selectedPerson);
        const hasDateFilter = Boolean(String(pplUi.personFromDate || "").trim() || String(pplUi.personToDate || "").trim());
        const filteredEntries = hasDateFilter
          ? filterByDateRange(allEntries, pplUi.personFromDate, pplUi.personToDate)
          : (pplUi.personSheetAllOpen ? allEntries : []);
        const showExpandedRows = hasDateFilter || pplUi.personSheetAllOpen;

        personSheetHtml = `
          <div class="person-sheet-card">
            <div class="prof-sub-toolbar">
              <span class="prof-sub-title">${esc(selectedPerson.name)}</span>
            </div>

            ${renderSheetActionToolbar("person_individual_sheet")}

            <div class="pl-filter-bar">
              <div class="prof-field">
                <label>From Date</label>
                <input type="text" id="personFromDateInp" value="${esc(pplUi.personFromDate || "")}" placeholder="From date..." />
              </div>
              <div class="prof-field">
                <label>To Date</label>
                <input type="text" id="personToDateInp" value="${esc(pplUi.personToDate || "")}" placeholder="To date..." />
              </div>
              <button type="button" id="personSheetAllBtn" class="prof-all-btn ${pplUi.personSheetAllOpen ? "active" : ""}">All</button>
            </div>

            <div class="latest-cell-box">
              <span class="latest-cell-badge">Latest</span>
              <div class="joined-dab-grid">
                <div class="joined-dab-col">
                  <div class="joined-dab-head">Date</div>
                  <div class="joined-dab-val">${esc(latest.date)}</div>
                </div>
                <div class="joined-dab-col">
                  <div class="joined-dab-head">Advance</div>
                  <div class="joined-dab-val">${esc(latest.advance)}</div>
                </div>
                <div class="joined-dab-col">
                  <div class="joined-dab-head">Balance</div>
                  <div class="joined-dab-val">${esc(latest.balance)}</div>
                </div>
                <div class="joined-dab-col"><div class="joined-dab-head">Note</div><div class="joined-dab-val" style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(latest.note || "")}</div></div>
              </div>
            </div>

            ${showExpandedRows ? `<div class="pl-table-wrap"><table class="pl-table"><thead><tr><th>Date</th><th>Advance</th><th>Balance</th><th>Note</th></tr></thead><tbody>${filteredEntries.map(en=>`<tr><td>${esc(en.date || "—")}</td><td>${esc(v160Amount(en.advance ?? "0"))}</td><td>${esc(v160Amount(en.balance ?? "0"))}</td><td style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(en.note || "")}</td></tr>`).join("")}</tbody></table></div>` : ""}
          </div>`;
      }

      const searchBoxHtml = pplUi.searchModeOpen
        ? `<div class="prof-subcontent-box" style="margin-top:10px;">
            <div class="people-search-bar">
              <div class="people-search-controls">
                <input
                  type="text"
                  id="peopleSearchInp"
                  class="prof-search-input"
                  value="${esc(pplUi.searchQuery || "")}"
                  placeholder="Type Name or Mobile Number..."
                  autocomplete="off"
                />
                <button type="button" id="peopleSearchArrowBtn" class="pl-arrow-btn ${pplUi.personSheetOpen ? "active" : ""}" title="Open Person Sheet">&rarr;</button>
              </div>
            </div>

            ${(!pplUi.personSheetOpen && String(pplUi.searchQuery || "").trim().length > 0)
              ? `<div class="people-matched-list">
                  ${matchedList.length > 0
                    ? matchedList.map(m => {
                        const isSel = selectedPerson && selectedPerson.key === m.key;
                        return `
                          <div class="people-matched-item ${isSel ? "selected" : ""}" data-pick-person-key="${esc(m.key)}">
                            <span>${esc(m.name)}</span>
                            <span class="prof-dd-sub">${esc(m.mobile)}</span>
                          </div>`;
                      }).join("")
                    : `<div class="prof-muted-note">No matching person found.</div>`}
                 </div>`
              : ""}

            ${personSheetHtml}
          </div>` : "";

      const peopleSubTabBody = `
        <div class="prof-subcontent-box">
          <div class="prof-subtabs-bar" style="margin-top:0;">
            <button type="button" class="people-subtab-btn ${pplUi.peopleListOpen ? "active" : ""}" id="peopleSubPeopleBtn">People</button>
            <button type="button" class="people-search-btn ${pplUi.searchModeOpen ? "active" : ""}" id="peopleSubSearchBtn">Search</button>
          </div>
          ${peopleDirectoryListHtml}
          ${searchBoxHtml}
        </div>`;

      const sheetSubTabBody = `
        <div class="prof-subcontent-box">
          <div class="prof-sub-toolbar">
            <span class="prof-sub-title">People Sheet${selectedIdSet.size > 0 ? ` (${selectedIdSet.size} selected)` : ""}</span>
          </div>

          ${renderSheetActionToolbar("people_sheet")}

          <div class="pl-filter-bar">
            <div class="prof-field">
              <label>From Date</label>
              <input type="text" id="peopleSheetFromInp" value="${esc(pplUi.sheetFromDate || "")}" placeholder="From date..." />
            </div>
            <div class="prof-field">
              <label>To Date</label>
              <input type="text" id="peopleSheetToInp" value="${esc(pplUi.sheetToDate || "")}" placeholder="To date..." />
            </div>
          </div>

          <div class="pl-table-wrap">
            <table class="pl-table">
              <thead>
                <tr>
                  <th style="width:42px;text-align:center;">
                    <input type="checkbox" id="peopleSheetSelectAllChk" class="people-row-chk" ${allVisibleSelected ? "checked" : ""} title="Select All" />
                  </th>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Advance</th>
                  <th>Balance</th><th>Note</th>
                </tr>
              </thead>
              <tbody>
                ${filteredSheetItems.length > 0
                  ? filteredSheetItems.map(r => {
                      const isChecked = selectedIdSet.has(r.rowId);
                      return `
                        <tr>
                          <td style="text-align:center;">
                            <input type="checkbox" class="people-row-chk" data-people-sheet-row="${esc(r.rowId)}" ${isChecked ? "checked" : ""} />
                          </td>
                          <td>${esc(r.date)}</td>
                          <td>${esc(r.name)}</td>
                          <td>${esc(v160Amount(r.advance))}</td>
                          <td>${esc(v160Amount(r.balance))}</td><td style="white-space:pre-wrap">${esc(r.note || "")}</td>
                        </tr>`;
                    }).join("")
                  : `<tr><td colspan="5" style="text-align:center;color:#64748b;">No records found</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>`;

      return `
        <div id="peopleTabPanel" class="prof-panel people-panel">
          <div class="prof-subtabs-bar" style="margin-top:0;">
            <button type="button" class="people-subtab-btn ${isPeopleMain ? "active" : ""}" id="peopleMainSubPeopleBtn">People</button>
            <button type="button" class="people-subtab-btn ${isSheetMain ? "active" : ""}" id="peopleMainSubSheetBtn">People Sheet</button>
          </div>
          ${isPeopleMain ? peopleSubTabBody : (isSheetMain ? sheetSubTabBody : "")}
        </div>`;
    }

    function bindPeopleTabEvents() {
      ensureProfileStore();
      const pplUi = state.peopleUi;

      document.getElementById("peopleMainSubPeopleBtn")?.addEventListener("click", () => {
        pplUi.mainSub = pplUi.mainSub === "people" ? "" : "people";
        pplUi.shareMenuKey = "";
        saveState();
        renderView();
      });

      document.getElementById("peopleMainSubSheetBtn")?.addEventListener("click", () => {
        pplUi.mainSub = pplUi.mainSub === "sheet" ? "" : "sheet";
        pplUi.shareMenuKey = "";
        saveState();
        renderView();
      });

      document.getElementById("peopleSubPeopleBtn")?.addEventListener("click", () => {
        pplUi.peopleListOpen = !pplUi.peopleListOpen;
        if (pplUi.peopleListOpen) {
          pplUi.searchModeOpen = false;
          pplUi.personSheetOpen = false;
        }
        pplUi.shareMenuKey = "";
        renderView();
      });

      document.getElementById("peopleSubSearchBtn")?.addEventListener("click", () => {
        pplUi.searchModeOpen = !pplUi.searchModeOpen;
        if (pplUi.searchModeOpen) {
          pplUi.peopleListOpen = false;
        } else {
          pplUi.personSheetOpen = false;
          pplUi.personSheetAllOpen = false;
        }
        pplUi.shareMenuKey = "";
        renderView();
      });

      const sInp = document.getElementById("peopleSearchInp");
      if (sInp) {
        sInp.addEventListener("input", e => {
          pplUi.searchQuery = e.target.value;
          pplUi.personSheetOpen = false;
          pplUi.personSheetAllOpen = false;
          const matches = getMatchingPeopleByQuery(pplUi.searchQuery);
          if (matches.length === 1) {
            pplUi.selectedPersonKey = matches[0].key;
          } else if (!matches.some(m => m.key === pplUi.selectedPersonKey)) {
            pplUi.selectedPersonKey = matches.length > 0 ? matches[0].key : "";
          }
          renderView();
          const re = document.getElementById("peopleSearchInp");
          if (re) {
            re.focus();
            const len = re.value.length;
            re.setSelectionRange(len, len);
          }
        });
      }

      document.querySelectorAll("[data-pick-person-key]").forEach(el => {
        el.addEventListener("click", () => {
          const k = el.getAttribute("data-pick-person-key") || "";
          const picked = getPeopleDirectoryList().find(x => x.key === k);
          pplUi.selectedPersonKey = k;
          if (picked) pplUi.searchQuery = picked.name;
          renderView();
        });
      });

      document.getElementById("peopleSearchArrowBtn")?.addEventListener("click", () => {
        const matches = getMatchingPeopleByQuery(pplUi.searchQuery);
        if (!pplUi.selectedPersonKey && matches.length > 0) {
          pplUi.selectedPersonKey = matches[0].key;
        }
        if (!pplUi.selectedPersonKey) {
          showToast("Select or type a person name first.");
          return;
        }
        pplUi.peopleListOpen = false;
        pplUi.personSheetOpen = true;
        pplUi.personSheetAllOpen = false;
        pplUi.personFromDate = "";
        pplUi.personToDate = "";
        pplUi.shareMenuKey = "";
        renderView();
      });

      const pFromInp = document.getElementById("personFromDateInp");
      if (pFromInp) {
        pFromInp.addEventListener("input", e => {
          pplUi.personFromDate = e.target.value;
          renderView();
          const re = document.getElementById("personFromDateInp");
          if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
        });
      }
      const pToInp = document.getElementById("personToDateInp");
      if (pToInp) {
        pToInp.addEventListener("input", e => {
          pplUi.personToDate = e.target.value;
          renderView();
          const re = document.getElementById("personToDateInp");
          if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
        });
      }
      document.getElementById("personSheetAllBtn")?.addEventListener("click", () => {
        pplUi.personSheetAllOpen = !pplUi.personSheetAllOpen;
        renderView();
      });

      if (pplUi.personSheetOpen) {
        const selectedPerson = getPeopleDirectoryList().find(x => x.key === pplUi.selectedPersonKey) || null;
        if (selectedPerson) {
          bindSheetActionEvents(
            "person_individual_sheet",
            `${selectedPerson.name} Sheet`,
            ["Date", "Advance", "Balance", "Note"],
            getPersonExportData(selectedPerson)
          );
        }
      }

      if (pplUi.mainSub === "people" && pplUi.peopleListOpen) {
        const allDir = getPeopleDirectoryList();
        bindSheetActionEvents(
          "people_list",
          "People List",
          ["Name", "Mobile Number"],
          allDir.map(item => [item.name, item.mobile])
        );
      }

      if (pplUi.mainSub === "sheet") {
        const fromInp = document.getElementById("peopleSheetFromInp");
        if (fromInp) {
          fromInp.addEventListener("input", e => {
            pplUi.sheetFromDate = e.target.value;
            renderView();
            const re = document.getElementById("peopleSheetFromInp");
            if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
          });
        }
        const toInp = document.getElementById("peopleSheetToInp");
        if (toInp) {
          toInp.addEventListener("input", e => {
            pplUi.sheetToDate = e.target.value;
            renderView();
            const re = document.getElementById("peopleSheetToInp");
            if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
          });
        }
        const filteredSheetItems = filterByDateRange(getPeopleSheetLedgerRows(), pplUi.sheetFromDate, pplUi.sheetToDate);
        document.getElementById("peopleSheetSelectAllChk")?.addEventListener("change", e => {
          const checked = e.target.checked;
          const curSet = new Set(pplUi.selectedSheetRowIds || []);
          filteredSheetItems.forEach(item => {
            if (checked) curSet.add(item.rowId);
            else curSet.delete(item.rowId);
          });
          pplUi.selectedSheetRowIds = Array.from(curSet);
          renderView();
        });

        document.querySelectorAll("[data-people-sheet-row]").forEach(chk => {
          chk.addEventListener("change", () => {
            const rid = chk.getAttribute("data-people-sheet-row") || "";
            const curSet = new Set(pplUi.selectedSheetRowIds || []);
            if (chk.checked) curSet.add(rid);
            else curSet.delete(rid);
            pplUi.selectedSheetRowIds = Array.from(curSet);
            renderView();
          });
        });

        const selectedIdSet = new Set(pplUi.selectedSheetRowIds || []);
        const chosenSheetItems = selectedIdSet.size > 0
          ? filteredSheetItems.filter(r => selectedIdSet.has(r.rowId))
          : filteredSheetItems;

        bindSheetActionEvents(
          "people_sheet",
          "People Sheet",
          ["Date", "Name", "Advance", "Balance", "Note"],
          chosenSheetItems.map(r => [r.date, r.name, r.advance, r.balance, r.note || ""])
        );
      }
    }

    /* ==================== PAYMENTS TAB ==================== */
    function getPeopleBalanceRows(fromDt = "", toDt = "", nameFilter = "", mobileFilter = "") {
      const qN = String(nameFilter || "").trim().toLowerCase();
      const qM = String(mobileFilter || "").trim();
      const filtered = filterByDateRange(state.paymentsPeopleHistory || [], fromDt, toDt)
        .filter(r => {
          const nOk = qN ? String(r.name || "").toLowerCase().includes(qN) : true;
          const mOk = qM ? String(r.mobile || "").includes(qM) : true;
          return nOk && mOk;
        });

      const map = new Map();
      filtered.forEach(item => {
        const nVal = String(item.name || "").trim();
        const mVal = String(item.mobile || "").trim();
        const key = `${nVal.toLowerCase()}__${mVal}`;
        const prev = map.get(key) || {
          date: item.date || "—",
          name: nVal || "—",
          mobile: mVal,
          cashBalance: "0",
          advanceBalance: "0"
        };
        const cashVal = item.cashBalance ?? item.cash ?? "0";
        const advVal = item.advanceBalance ?? item.advance ?? "0";
        map.set(key, {
          date: item.date || prev.date || "—",
          name: nVal || prev.name || "—",
          mobile: mVal || prev.mobile || "",
          cashBalance: cashVal !== "" ? cashVal : prev.cashBalance,
          advanceBalance: advVal !== "" ? advVal : prev.advanceBalance
        });
      });
      return Array.from(map.values());
    }

    function addPersonFromPaymentsEntry() {
      ensureProfileStore();
      const pUi = state.paymentsUi;
      const pName = String(pUi.entryPeopleName || "").trim();
      const pMob = String(pUi.entryPeopleMobile || "").trim();
      const dtVal = String(pUi.entryDate || "").trim() || todayFormatted();

      if (!pName || !pMob) {
        showToast("Enter person name and mobile number.");
        return;
      }

      const existing = state.people.find(x => String(x.name || "").trim().toLowerCase() === pName.toLowerCase());
      if (existing) {
        if (pMob) existing.mobile = pMob;
        if (!existing.date) existing.date = dtVal;
        showToast(`Updated "${existing.name}" in People.`);
      } else {
        state.people.push({
          id: "PPL_" + Date.now(),
          name: pName,
          mobile: pMob,
          date: dtVal
        });
        showToast(`Added "${pName}" to People.`);
      }
      saveState();
      renderView();
    }

    function v162Ledger(advance,balance,delta){const net=Math.round((Number(advance)-Number(balance)+Number(delta))*100)/100;return {advance:Math.max(0,net),balance:Math.max(0,-net)};}
    function v258BillMath({net,baseNet=net,bank=0,advance=0,balance=0,cash=null,deductedAllowance=0,overdueDeduction=0}){
      const round=n=>Math.round((Number(n)||0)*100)/100;
      const previous=round(Number(advance)-Number(balance));
      const previousAdvance=Math.max(0,previous),previousBalance=Math.max(0,-previous);
      const payable=Math.max(0,round(baseNet-bank-previousAdvance));
      const expected=Math.max(0,round(payable+previousBalance));
      const received=cash===null?expected:Math.max(0,round(cash));
      const newDebt=cash===null?0:Math.max(0,round(payable-received));
      const autoDeducted=newDebt>0?Math.max(0,round(deductedAllowance)):Math.max(0,round(overdueDeduction));
      const balancePaid=round(newDebt+(newDebt>0?autoDeducted:0));
      const previousBalancePaid=Math.min(previousBalance,Math.max(0,round(received-payable)));
      const advancePaid=Math.max(0,round(received-payable-previousBalance));
      const closing=round(previous+received-(Number(net)-Number(bank)));
      return {advance:previousAdvance,balance:previousBalance,advanceDue:previousAdvance,balanceDue:previousBalance,received,expected,payable,advancePaid,balancePaid,previousBalancePaid,newDebt,autoDeducted,deductTotal:round(newDebt+autoDeducted),deductionReason:newDebt>0?'Debt':autoDeducted>0?'Overdue':'',closingAdvance:Math.max(0,closing),closingBalance:Math.max(0,-closing)};
    }
    function savePaymentFromPaymentsTab() {
      ensureProfileStore();
      const pUi = state.paymentsUi;
      const cat = pUi.entryCategory || "profile";
      // Read live fields, including browser autofill, before validation.
      for (const [id, key] of Object.entries({payEntryPeopleNameInp:'entryPeopleName',payEntryPeopleMobInp:'entryPeopleMobile',payEntryNoteInp:'entryNote',payEntryDescInp:'description',payCashAmountInp:'cashAmount',payVoucherAmountInp:'voucherAmount',payEntryDateInp:'entryDate'})) {
        const el = document.getElementById(id);
        if (el) pUi[key] = el.value;
      }
      const dtVal = String(pUi.entryDate || "").trim() || todayFormatted();
      const direction = pUi.entryDirection === "pay" ? "pay" : "receive";
      const sign = direction === "receive" ? 1 : -1;

      const cashNum = parseNumericAmount(pUi.cashAmount);
      const voucherNum = parseNumericAmount(pUi.voucherAmount);
      const hasCashInput = String(pUi.cashAmount ?? "").trim() !== "";
      const hasVoucherInput = String(pUi.voucherAmount ?? "").trim() !== "";

      if (!hasCashInput && !hasVoucherInput) {
        showToast("Enter Cash or Voucher amount.");
        return;
      }

      const totalAbs = cashNum + voucherNum;
      const signedCash = sign * cashNum;
      const signedVoucher = sign * voucherNum;
      const signedTotal = sign * totalAbs;
      const note = String(pUi.entryNote || "");

      if(cat==='profile'){const p=state.profiles.find(x=>x.id===pUi.entryProfileId)||state.profiles.find(x=>String(x.name).toLowerCase()===String(pUi.entryProfileName||'').trim().toLowerCase());if(!p){showToast('Select existing profile.');return;}if(!String(p.mobile||'').trim()){showToast('Profile Mobile Number is required.');return;}if(p.status==='Archive'){const l=p.subData.partner_ledger||{},a=Number(l.advance)||0,b=Number(l.balance)||0,net=a-b,next=net+signedTotal;if(cashNum<0||voucherNum<0||!net||Math.abs(next)>Math.abs(net)||net*next<0){showToast('Archived profile: outstanding settlement only.');return;}}}
      if (!Number.isFinite(cashNum) || !Number.isFinite(voucherNum) || cashNum < 0 || voucherNum < 0 || totalAbs <= 0) { showToast("Enter a valid positive payment amount."); return; }
      if (cat === "people") {
        const name = String(pUi.entryPeopleName || "").trim();
        const mobile = String(pUi.entryPeopleMobile || "").trim();
        if (!name) { showToast("Enter People name."); return; }
        const existing = state.people.find(x => String(x.name || "").trim().toLowerCase() === name.toLowerCase());
        if (!mobile) { showToast("Enter Mobile Number."); return; }
        if (existing && mobile && existing.mobile && String(existing.mobile).trim() !== mobile) { showToast("Name already exists with another mobile number. Check the details."); return; }
        if (!existing && state.people.some(x => String(x.mobile || "").trim() === mobile)) { showToast("Mobile already exists. Select the saved People name."); return; }
      }
      if (direction === "pay") {
        const availableCash = Math.max(0, Number(state.inHandCash) || 0);
        const availableVoucher = Math.max(0, Number(state.inHandVoucher) || 0);
        if (cashNum > availableCash + 0.000001 || voucherNum > availableVoucher + 0.000001) {
          showToast("Insufficient funds. Available Cash: " + money(availableCash) + " | Voucher: " + money(availableVoucher));
          return;
        }
      }
      if(cat==='profile'){const selected=state.profiles.find(x=>String(x.id)===String(pUi.entryProfileId))||state.profiles.find(x=>String(x.name||'').trim().toLowerCase()===String(pUi.entryProfileName||'').trim().toLowerCase());if(!selected){showToast('Select existing profile.');return;}pUi.entryProfileId=selected.id;pUi.entryProfileName=selected.name;}
      // Update Hand Over in-hand cash & voucher
      state.inHandCash = (Number(state.inHandCash) || 0) + signedCash;
      state.inHandVoucher = (Number(state.inHandVoucher) || 0) + signedVoucher;
      

      state.payments.push({
        id: "PAY_" + Date.now(),
        date: dtVal,
        category: cat,
        name: cat === "profile" ? (state.profiles.find(p=>p.id===pUi.entryProfileId)?.name || pUi.entryProfileName || "") : (pUi.entryPeopleName || ""),
        direction: direction,
        description: String(pUi.description || "").trim(),
        cashAmount: cashNum,
        voucherAmount: voucherNum,
        amount: totalAbs,
        numericAmount: signedTotal, profileId: cat === "profile" ? pUi.entryProfileId : undefined, mobile: cat === "profile" ? state.profiles.find(p=>p.id===pUi.entryProfileId)?.mobile : pUi.entryPeopleMobile, note
      });

      if (cat === "profile") {
        let prof = state.profiles.find(p => p.id === pUi.entryProfileId) ||
                   state.profiles.find(p => String(p.name || "").toLowerCase() === String(pUi.entryProfileName || "").trim().toLowerCase());
        if (!prof) {
          const pName = String(pUi.entryProfileName || "").trim();
          if (!pName) {
            showToast("Select or search a Profile name.");
            return;
          }
          prof = {
            id: "PRF_" + Date.now(),
            name: pName,
            mobile: "",
            status: "Active",
            subData: defaultSubDataForProfile(pName, "")
          };
          state.profiles.push(prof);
        }


        const plObj = prof.subData.partner_ledger || { date: "", advance: "", balance: "", entries: [] };
        if (!Array.isArray(plObj.entries)) plObj.entries = [];

        const prevEntry = plObj.entries.length > 0 ? plObj.entries[plObj.entries.length - 1] : null;
        const prevAdvNum = parseNumericAmount(prevEntry ? (prevEntry.advance ?? "0") : (plObj.advance ?? "0"));
        const prevBalNum = parseNumericAmount(prevEntry ? (prevEntry.balance ?? "0") : (plObj.balance ?? "0"));

        // Advance updates from Cash, Balance updates from Voucher (or total when single)
        const adjusted = v162Ledger(prevAdvNum,prevBalNum,signedTotal);
        const nextAdvNum = adjusted.advance;
        const nextBalNum = adjusted.balance;

        const nextAdvStr = String(nextAdvNum);
        const nextBalStr = String(nextBalNum);

        plObj.date = dtVal;
        plObj.advance = nextAdvStr;
        plObj.balance = nextBalStr;
        plObj.entries.push({
          id: "PL_" + Date.now(),
          date: dtVal,
          advance: nextAdvStr,
          balance: nextBalStr, note
        });
        prof.subData.partner_ledger = plObj;

        if (state.profileUi.draftsByProfile && state.profileUi.draftsByProfile[prof.id]) {
          state.profileUi.draftsByProfile[prof.id].partner_ledger = JSON.parse(JSON.stringify(plObj));
        }

        const prevProfRow = [...state.paymentsProfileSheet]
          .reverse()
          .find(r => r.profileId === prof.id);
        const prevSheetBal = parseNumericAmount(prevProfRow ? prevProfRow.balance : "0");
        const nextSheetBal = nextBalNum;

        state.paymentsProfileSheet.push({
          id: "PS_" + Date.now(),
          date: dtVal,
          profileId: prof.id,
          name: prof.name,
          kandunees: String(totalAbs),
          advance: String(nextAdvNum), balance: String(nextSheetBal), note
        });

        v129ClearPaymentEntry(pUi);
        saveState();
        showToast(`Payment added for ${prof.name} (${dtVal}). Partner Ledger updated.`);
        renderView();
        requestAnimationFrame(() => document.getElementById(cat === "profile" ? "payEntryProfileInp" : "payEntryPeopleNameInp")?.focus());
      } else {
        const pName = String(pUi.entryPeopleName || "").trim();
        const pMob = String(pUi.entryPeopleMobile || "").trim();
        if (!pName) {
          showToast("Enter People name.");
          return;
        }

        let existingPerson = state.people.find(x => String(x.name || "").trim().toLowerCase() === pName.toLowerCase());
        const resolvedMob = pMob || (existingPerson ? existingPerson.mobile : "") || "";
        if (!existingPerson) {
          existingPerson = {
            id: "PPL_" + Date.now(),
            name: pName,
            mobile: resolvedMob,
            date: dtVal
          };
          state.people.push(existingPerson);
        } else {
          if (resolvedMob) existingPerson.mobile = resolvedMob;
          existingPerson.date = dtVal;
        }

        // Advance = total amount (10,000), Balance = 0 (unless prior balance exists)
        const prevPersonTx = [...state.paymentsPeopleHistory]
          .reverse()
          .find(r => String(r.name || "").toLowerCase() === pName.toLowerCase());
        const prevAdv = parseNumericAmount(prevPersonTx ? (prevPersonTx.advance ?? prevPersonTx.advanceBalance ?? "0") : "0");
        const prevBal = parseNumericAmount(prevPersonTx ? (prevPersonTx.balance ?? "0") : "0");
        const prevCashBal = parseNumericAmount(prevPersonTx ? (prevPersonTx.cashBalance ?? "0") : "0");

        const adjusted = v162Ledger(prevAdv,prevBal,signedTotal);
        const nextAdv = adjusted.advance;
        const nextBal = adjusted.balance;
        const nextCashBal = prevCashBal + signedCash;

        state.paymentsPeopleHistory.push({
          id: "PPH_" + Date.now(),
          date: dtVal,
          name: pName,
          mobile: resolvedMob,
          advance: String(nextAdv),
          balance: String(nextBal),
          cashBalance: String(nextCashBal),
          advanceBalance: String(nextAdv), note
        });

        v129ClearPaymentEntry(pUi);
        saveState();
        showToast(`Payment added for ${pName} (${dtVal}). Advance: ${nextAdv}, Balance: ${nextBal}.`);
        renderView();
        requestAnimationFrame(() => document.getElementById(cat === "profile" ? "payEntryProfileInp" : "payEntryPeopleNameInp")?.focus());
      }
    }

    function buildPaymentsTabHtml() {
      ensureProfileStore();
      const pUi = state.paymentsUi;
      pUi.entryCategory = String(pUi.entryCategory || "profile").trim().toLowerCase() === "people" ? "people" : "profile";
      const isAddPay = pUi.mainSub === "add_pay";
      const isSheet = pUi.mainSub === "sheet";
      const isProfSheet = pUi.sheetSub === "profile";
      const isPeopleSheet = pUi.sheetSub === "people";
      const isPeopleDir = pUi.peopleInnerSub === "people";
      const isPeopleSearchBy = pUi.peopleInnerSub === "search_by";

      const isSavedPerson = pUi.entryCategory === "people" && String(pUi.entryPeopleName || "").trim().length > 0
        ? state.people.some(x => String(x.name || "").trim().toLowerCase() === String(pUi.entryPeopleName || "").trim().toLowerCase())
        : true;

      let activeSheetTitle = "Profile Payments Sheet";
      let activeHeaders = ["Date", "Name", "Advance", "Balance", "Note"];
      let activeRows = [];

      const rawPeopleHist = Array.isArray(state.paymentsPeopleHistory) ? state.paymentsPeopleHistory : [];
      const hasProfDateFilter = Boolean(String(pUi.profFromDate || "").trim() || String(pUi.profToDate || "").trim());
      const filteredProfRows = filterByDateRange(state.paymentsProfileSheet || [], pUi.profFromDate, pUi.profToDate);
      const profDisplayRows = (pUi.profShowAll || hasProfDateFilter)
        ? filteredProfRows
        : (filteredProfRows.length > 0 ? [filteredProfRows[filteredProfRows.length - 1]] : []);

      let peopleSheetDisplayRows = [];
      if (pUi.peopleSheetShowAll) {
        peopleSheetDisplayRows = rawPeopleHist.map(r => ({
          date: r.date || "—",
          name: r.name || "—",
          advance: r.advance ?? r.advanceBalance ?? "0",
          balance: r.balance ?? "0"
        }));
      } else if (pUi.peopleSheetDateApplied) {
        const finalMatched = filterByDateRange(rawPeopleHist, pUi.profFromDate, pUi.profToDate);
        peopleSheetDisplayRows = finalMatched.map(r => ({
          date: r.date || "—",
          name: r.name || "—",
          advance: r.advance ?? r.advanceBalance ?? "0",
          balance: r.balance ?? "0"
        }));
      }

      if (isSheet && isProfSheet) {
        activeSheetTitle = "Payments — Profile Sheet";
        activeHeaders = ["Date", "Name", "Advance", "Balance", "Note"];
        activeRows = profDisplayRows.map(r => [
          r.date || "—",
          r.name || "—",
          r.kandunees ?? "0",
          r.balance ?? "0", r.note || ""
        ]);
      } else if (isSheet && isPeopleSheet) {
        activeSheetTitle = "Payments — People Sheet";
        activeHeaders = ["Date", "Name", "Advance", "Balance"];
        activeRows = peopleSheetDisplayRows.map(r => [
          r.date,
          r.name,
          r.advance,
          r.balance
        ]);
      }

      const addPayHtml = `
        <div class="v184-voucher v187-payment">
          <h2>Pay / Add &amp; Pay</h2><div class="v184-layout"><section class="v184-details"><h3>Transaction details</h3>

          <div class="prof-form-grid">
            <div class="prof-field">
              <label>Type</label>
              <select id="payEntryCategorySel">
                <option value="profile" ${pUi.entryCategory === "profile" ? "selected" : ""}>Profile</option>
                <option value="people" ${pUi.entryCategory === "people" ? "selected" : ""}>People</option>
              </select>
            </div>

            <div class="prof-field">
              <label>Date</label>
              <input type="text" id="payEntryDateInp" value="${esc(pUi.entryDate || todayFormatted())}" placeholder="DD/MM/YYYY" />
            </div>


          </div>

          ${pUi.entryCategory === "profile" ? `
            <div class="prof-form-grid" style="margin-top:10px;">
              <div class="prof-field">
                <label>Name *</label>
                <input
                  type="text"
                  id="payEntryProfileInp"
                  value="${esc(pUi.entryProfileName || "")}"
                  placeholder="Search profile name..."
                />
                <datalist id="payProfileNamesList">
                  ${state.profiles.map(p => `<option value="${esc(p.name)}"></option>`).join("")}
                </datalist>
              </div><div class="prof-field"><label>Mobile Number *</label><input id="payEntryProfileMobile" readonly value="${esc(state.profiles.find(p=>String(p.id)===String(pUi.entryProfileId))?.mobile || "")}" placeholder="Mobile number" /></div>
            </div>` : `
            <div class="prof-form-grid" style="margin-top:10px;">
              <div class="prof-field">
                <label>Name *</label>
                <input
                  type="text"
                  id="payEntryPeopleNameInp"
                  value="${esc(pUi.entryPeopleName || "")}"
                  placeholder="Enter people name..."
                />
                <datalist id="payPeopleNamesList">
                  ${state.people.map(x => `<option value="${esc(x.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div class="prof-field">
                <label>Mobile Number *</label>
                <div class="pay-inline-add-wrap">
                  <input
                    type="text"
                    id="payEntryPeopleMobInp" inputmode="tel" autocomplete="tel"
                    value="${esc(pUi.entryPeopleMobile || "")}"
                    placeholder="Enter mobile number..."
                  />
                  
                </div>
              </div>
            </div>`}

          <div class="prof-field" style="margin-top:12px;position:relative"><label for="payEntryDescInp">Description</label><input id="payEntryDescInp" autocomplete="off" placeholder="Search or create description" value="${esc(pUi.description||'')}"><div id="payDescSuggestions" class="v196-desc" hidden></div></div><div class="prof-field" style="margin-top:12px"><label for="payEntryNoteInp">Note (Optional)</label><textarea id="payEntryNoteInp" rows="3" style="width:100%;box-sizing:border-box;padding:10px;border:1px solid #cbd5e1;border-radius:8px" placeholder="Enter or paste payment note...">${esc(pUi.entryNote || "")}</textarea></div>
          </section><section class="v184-controller"><h3>Payment Controller</h3>            <div class="prof-field">
              <label>Direction</label>
              <div class="pay-direction-box">
                <label class="pay-chk-label">
                  <input type="checkbox" id="payDirPayChk" ${pUi.entryDirection === "pay" ? "checked" : ""} />
                  <span>Pay</span>
                </label>
                <label class="pay-chk-label">
                  <input type="checkbox" id="payDirReceiveChk" ${pUi.entryDirection !== "pay" ? "checked" : ""} />
                  <span>Receive</span>
                </label>
              </div>
            </div>          <div class="pay-head-split-grid">
            <div class="prof-field">
              <label>Cash</label>
              <input
                type="text"
                id="payCashAmountInp"
                value="${esc(pUi.cashAmount || "")}"
                placeholder="Enter cash amount..."
              />
            </div>
            <div class="prof-field">
              <label>Voucher</label>
              <input
                type="text"
                id="payVoucherAmountInp"
                value="${esc(pUi.voucherAmount || "")}"
                placeholder="Enter voucher amount..."
              />
            </div>
          </div>
          <div style="text-align:right;margin-top:10px"><button type="button" id="paySaveEntryBtn" class="prof-save-btn">Add Payment</button></div>
        </section></div></div>`;

      const profileSheetHtml = `
        <div class="pl-filter-bar">
          <div class="prof-field">
            <label>From Date</label>
            <input type="text" id="payProfFromInp" value="${esc(pUi.profFromDate || "")}" placeholder="From date..." />
          </div>
          <div class="prof-field">
            <label>To Date</label>
            <div class="pl-bal-wrap">
              <input type="text" id="payProfToInp" value="${esc(pUi.profToDate || "")}" placeholder="To date..." />
              <button type="button" id="payProfArrowBtn" class="pl-arrow-btn ${hasProfDateFilter ? "active" : ""}" title="Filter by Date">&rarr;</button>
            </div>
          </div>
          <button type="button" id="payProfShowAllBtn" class="prof-all-btn ${pUi.profShowAll ? "active" : ""}">Show All</button>
        </div>
        <div class="pl-table-wrap">
          <table class="pl-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Advance</th>
                <th>Balance</th><th>Note</th>
              </tr>
            </thead>
            <tbody>
              ${activeRows.length > 0
                ? activeRows.map(r => `
                    <tr>
                      <td>${esc(r[0])}</td>
                      <td>${esc(r[1])}</td>
                      <td>${esc(v160Amount(r[2]))}</td>
                      <td>${esc(v160Amount(r[3]))}</td><td style="white-space:pre-wrap">${esc(r[4])}</td>
                    </tr>`).join("")
                : `<tr><td colspan="5" style="text-align:center;color:#64748b;">No profile payments found</td></tr>`
              }
            </tbody>
          </table>
        </div>`;

      const peopleDirHtml = `
        <div class="pl-table-wrap">
          <table class="pl-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Mobile Number</th>
              </tr>
            </thead>
            <tbody>
              ${activeRows.length > 0
                ? activeRows.map(r => `
                    <tr>
                      <td>${esc(r[0])}</td>
                      <td>${esc(r[1])}</td>
                    </tr>`).join("")
                : `<tr><td colspan="2" style="text-align:center;color:#64748b;">No people added yet</td></tr>`
              }
            </tbody>
          </table>
        </div>`;

      const peopleSearchByHtml = `
        <div class="pl-filter-bar">
          <div class="prof-field">
            <label>Date</label>
            <input type="text" id="paySbDateInp" value="${esc(pUi.sbDate || "")}" placeholder="Date..." />
          </div>
          <div class="prof-field">
            <label>Name</label>
            <input type="text" id="paySbNameInp" value="${esc(pUi.sbName || "")}" placeholder="Name..." />
          </div>
          <div class="prof-field">
            <label>Mobile Number</label>
            <input type="text" id="paySbMobInp" value="${esc(pUi.sbMobile || "")}" placeholder="Mobile number..." />
          </div>
          <button type="button" id="paySbArrowBtn" class="pl-arrow-btn" title="Search">&rarr;</button>
          <button type="button" id="paySbAllBtn" class="prof-all-btn ${pUi.peopleResultMode === "all" && !pUi.subFromDate && !pUi.subToDate ? "active" : ""}">Show All</button>
          <datalist id="payPeopleNamesList">
            ${state.people.map(x => `<option value="${esc(x.name)}"></option>`).join("")}
          </datalist>
        </div>

        <div class="pl-filter-bar" style="background:#f1f5f9;padding:8px 10px;border-radius:8px;border-bottom:none;">
          <div class="prof-field">
            <label>From Date</label>
            <input type="text" id="paySubFromInp" value="${esc(pUi.subFromDate || "")}" placeholder="From date..." />
          </div>
          <div class="prof-field">
            <label>To Date</label>
            <input type="text" id="paySubToInp" value="${esc(pUi.subToDate || "")}" placeholder="To date..." />
          </div>
          <button type="button" id="paySubClearBtn" class="prof-all-btn ${(!pUi.subFromDate && !pUi.subToDate) ? "active" : ""}">Show All</button>
        </div>

        <div class="pl-table-wrap">
          <table class="pl-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Cash Balance</th>
                <th>Advance Balance</th>
              </tr>
            </thead>
            <tbody>
              ${activeRows.length > 0
                ? activeRows.map(r => `
                    <tr>
                      <td>${esc(r[0])}</td>
                      <td>${esc(r[1])}</td>
                      <td>${esc(r[2])}</td>
                      <td>${esc(r[3])}</td>
                    </tr>`).join("")
                : `<tr><td colspan="4" style="text-align:center;color:#64748b;">No records found</td></tr>`
              }
            </tbody>
          </table>
        </div>`;

      const sheetHtml = `
        <div class="prof-subcontent-box">
          <div class="prof-subtabs-bar" style="margin-top:0;margin-bottom:10px;">
            <button type="button" class="prof-subtab-btn ${isProfSheet ? "active" : ""}" id="paySheetSubProfileBtn">Profile</button>
            <button type="button" class="prof-subtab-btn ${isPeopleSheet ? "active" : ""}" id="paySheetSubPeopleBtn">People</button>
          </div>

          ${renderSheetActionToolbar("payments_sheet", activeSheetTitle, activeHeaders, activeRows)}

          ${isProfSheet ? profileSheetHtml : `
            <div class="pl-filter-bar">
              <div class="prof-field">
                <label>From Date</label>
                <input type="text" id="payPplFromInp" value="${esc(pUi.profFromDate || "")}" placeholder="From date..." />
              </div>
              <div class="prof-field">
                <label>To Date</label>
                <div class="pl-bal-wrap">
                  <input type="text" id="payPplToInp" value="${esc(pUi.profToDate || "")}" placeholder="To date..." />
                  <button type="button" id="payPplDateArrowBtn" class="pl-arrow-btn ${pUi.peopleSheetDateApplied ? "active" : ""}" title="Apply Date Filter">&rarr;</button>
                </div>
              </div>
              <button type="button" id="payPplShowAllBtn" class="prof-all-btn ${pUi.peopleSheetShowAll ? "active" : ""}">Show All</button>
            </div>

            <div class="pl-table-wrap">
              <table class="pl-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Advance</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  ${activeRows.length > 0
                    ? activeRows.map(r => `
                        <tr>
                          <td>${esc(r[0])}</td>
                          <td>${esc(r[1])}</td>
                          <td>${esc(v160Amount(r[2]))}</td>
                          <td>${esc(v160Amount(r[3]))}</td>
                        </tr>`).join("")
                    : `<tr><td colspan="4" style="text-align:center;color:#64748b;">${(pUi.peopleSheetShowAll || pUi.peopleSheetDateApplied) ? "No records found" : "Click Show All or enter Date and click →"}</td></tr>`
                  }
                </tbody>
              </table>
            </div>
          `}
        </div>`;

      return `
        <div id="paymentsTabPanel" class="prof-panel pay-panel">
          <div class="prof-subtabs-bar" style="margin-top:0;">
            <button type="button" class="pay-subtab-btn ${isAddPay ? "active" : ""}" id="payMainSubAddBtn">Pay / Add &amp; Pay</button>
            <button type="button" class="pay-subtab-btn ${isSheet ? "active" : ""}" id="payMainSubSheetBtn">Sheet</button>
          </div>
          ${isAddPay ? addPayHtml : (isSheet ? sheetHtml : "")}
        </div>`;
    }

    function bindPaymentsTabEvents() {
      ensureProfileStore();
      const pUi = state.paymentsUi;
      v196Bind(document.getElementById('payEntryDescInp'),document.getElementById('payDescSuggestions'),()=>({cat:pUi.entryCategory,name:document.getElementById(pUi.entryCategory==='people'?'payEntryPeopleNameInp':'payEntryProfileInp')?.value}),v=>{pUi.description=v;});
      document.getElementById("payMainSubAddBtn")?.addEventListener("click", () => {
        v129ClearPaymentEntry(pUi);
        pUi.mainSub = pUi.mainSub === "add_pay" ? "" : "add_pay";
        pUi.shareMenuKey = "";
        saveState();
        renderView();
      });

      document.getElementById("payMainSubSheetBtn")?.addEventListener("click", () => {
        v129ClearPaymentEntry(pUi);
        pUi.mainSub = pUi.mainSub === "sheet" ? "" : "sheet";
        pUi.shareMenuKey = "";
        saveState();
        renderView();
      });

      document.getElementById("payEntryCategorySel")?.addEventListener("change", e => {
        v129ClearPaymentEntry(pUi);
        pUi.entryCategory = e.target.value;
        saveState();
        renderView();
        requestAnimationFrame(() => document.getElementById(pUi.entryCategory === "profile" ? "payEntryProfileInp" : "payEntryPeopleNameInp")?.focus());
      });

      document.getElementById("payEntryDateInp")?.addEventListener("input", e => {
        pUi.entryDate = e.target.value;
      });

      document.getElementById("payDirPayChk")?.addEventListener("change", e => {
        pUi.entryDirection = e.target.checked ? "pay" : "receive";
        renderView();
      });

      document.getElementById("payDirReceiveChk")?.addEventListener("change", e => {
        pUi.entryDirection = e.target.checked ? "receive" : "pay";
        renderView();
      });

      document.getElementById("payCashAmountInp")?.addEventListener("input", e => {
        pUi.cashAmount = e.target.value;
      });

      document.getElementById("payVoucherAmountInp")?.addEventListener("input", e => {
        pUi.voucherAmount = e.target.value;
      });

      document.getElementById("payEntryProfileInp")?.addEventListener("input", e => {
        pUi.entryProfileName = e.target.value;
        const matched = state.profiles.find(p => p.name.toLowerCase() === e.target.value.trim().toLowerCase());
        pUi.entryProfileId = matched ? matched.id : "";
      });

      
      const pNameInp = document.getElementById("payEntryPeopleNameInp");
      if (pNameInp) {
        pNameInp.addEventListener("input", e => {
          pUi.entryPeopleName = e.target.value;
          const matched = state.people.find(x => String(x.name || "").trim().toLowerCase() === e.target.value.trim().toLowerCase());
          const previousName = pUi._mobileOwner || '';
          const nextName = e.target.value.trim().toLowerCase();
          if (matched?.mobile) pUi.entryPeopleMobile = String(matched.mobile);
          else if (previousName && previousName !== nextName) pUi.entryPeopleMobile = '';
          pUi._mobileOwner = matched ? nextName : '';
          const mobileInput = document.getElementById("payEntryPeopleMobInp");
          if (mobileInput) mobileInput.value = pUi.entryPeopleMobile;
        });
      }

      document.getElementById("payEntryPeopleMobInp")?.addEventListener("input", e => {
        pUi.entryPeopleMobile = e.target.value;
      });

      document.getElementById("payAddNewPersonBtn")?.addEventListener("click", () => {
        addPersonFromPaymentsEntry();
      });

      document.getElementById("payEntryNoteInp")?.addEventListener("input", e => { pUi.entryNote = e.target.value; });
      document.getElementById("paySaveEntryBtn")?.addEventListener("click", () => {
        savePaymentFromPaymentsTab();
      });

      document.getElementById("paySheetSubProfileBtn")?.addEventListener("click", () => {
        pUi.sheetSub = "profile";
        pUi.shareMenuKey = "";
        renderView();
      });

      document.getElementById("paySheetSubPeopleBtn")?.addEventListener("click", () => {
        pUi.sheetSub = "people";
        pUi.shareMenuKey = "";
        renderView();
      });

      v171BindPaymentNames();
      const bindReFocusInput = (id, setter) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener("input", e => {
          setter(e.target.value);
          renderView();
          const re = document.getElementById(id);
          if (re) {
            re.focus();
            const len = re.value.length;
            re.setSelectionRange(len, len);
          }
        });
      };

      bindReFocusInput("payProfFromInp", v => { pUi.profFromDate = v; });
      bindReFocusInput("payProfToInp", v => { pUi.profToDate = v; });
      document.getElementById("payProfArrowBtn")?.addEventListener("click", () => {
        pUi.profShowAll = false;
        renderView();
      });
      document.getElementById("payProfShowAllBtn")?.addEventListener("click", () => {
        pUi.profShowAll = !pUi.profShowAll;
        if (!pUi.profShowAll) {
          pUi.profFromDate = "";
          pUi.profToDate = "";
        }
        renderView();
      });

      bindReFocusInput("payPplFromInp", v => { pUi.profFromDate = v; });
      bindReFocusInput("payPplToInp", v => { pUi.profToDate = v; });

      document.getElementById("payPplDateArrowBtn")?.addEventListener("click", () => {
        pUi.peopleSheetShowAll = false;
        pUi.peopleSheetDateApplied = true;
        renderView();
      });

      document.getElementById("payPplShowAllBtn")?.addEventListener("click", () => {
        pUi.peopleSheetShowAll = !pUi.peopleSheetShowAll;
        if (pUi.peopleSheetShowAll) {
          pUi.peopleSheetDateApplied = false;
        }
        renderView();
      });

      if (pUi.mainSub === "sheet") {
        let activeSheetTitle = "Payments — Profile Sheet";
        let activeHeaders = ["Date", "Name", "Advance", "Balance", "Note"];
        let activeRows = [];
        if (pUi.sheetSub === "profile") {
          const hasProfDt = Boolean(String(pUi.profFromDate || "").trim() || String(pUi.profToDate || "").trim());
          const fRows = filterByDateRange(state.paymentsProfileSheet || [], pUi.profFromDate, pUi.profToDate);
          const dRows = (pUi.profShowAll || hasProfDt) ? fRows : (fRows.length > 0 ? [fRows[fRows.length - 1]] : []);
          activeRows = dRows.map(r => [r.date || "—", r.name || "—", r.kandunees ?? "0", r.balance ?? "0", r.note || ""]);
        } else {
          activeSheetTitle = "Payments — People Sheet";
          activeHeaders = ["Date", "Name", "Advance", "Balance"];
          const rawPpl = Array.isArray(state.paymentsPeopleHistory) ? state.paymentsPeopleHistory : [];
          let pRows = [];
          if (pUi.peopleSheetShowAll) {
            pRows = rawPpl;
          } else if (pUi.peopleSheetDateApplied) {
            pRows = filterByDateRange(rawPpl, pUi.profFromDate, pUi.profToDate);
          }
          activeRows = pRows.map(r => [r.date || "—", r.name || "—", r.advance ?? r.advanceBalance ?? "0", r.balance ?? "0"]);
        }
        bindSheetActionEvents("payments_sheet", activeSheetTitle, activeHeaders, activeRows);
      }
    }

    function getDraftFor(profileId, subKey, savedObj) {
      const ui = state.profileUi;
      if (!ui.draftsByProfile[profileId]) ui.draftsByProfile[profileId] = {};
      if (!ui.draftsByProfile[profileId][subKey]) {
        ui.draftsByProfile[profileId][subKey] = JSON.parse(JSON.stringify(savedObj || {}));
      }
      return ui.draftsByProfile[profileId][subKey];
    }

    function setDraftField(profileId, subKey, field, val) {
      const prof = state.profiles.find(p => p.id === profileId);
      if (!prof) return;
      if (prof.status === "Closed") return;
      const savedObj = prof.subData[subKey] || {};
      const draft = getDraftFor(profileId, subKey, savedObj);
      draft[field] = val;
    }

    function applySameAsPersonalToDraft(draft) {
      draft.fatherHouseName = draft.houseName || "";
      draft.fatherMobile = draft.mobile || "";
      draft.fatherPlace = draft.place || "";
      draft.fatherLocalBodyType = draft.localBodyType || "";
      draft.fatherLocalBodyName = draft.localBodyName || "";
      draft.fatherLandmark = draft.landmark || "";
      draft.fatherPincode = draft.pincode || "";
      draft.fatherDistrict = draft.district || "";
      draft.fatherState = draft.state || "";
      draft.fatherCountry = draft.country || "";
    }

    function createNewProfile() {
      v119SavedMenu=false;
      for(const p of state.profiles.filter(p=>!v124Valid(p)))delete state.profileUi.draftsByProfile[p.id];
      state.profiles=state.profiles.filter(v124Valid);
      v117Open.clear();
      const newId = "PRF_" + Date.now();
      const newProf = {
        id: newId,
        name: "",
        mobile: "",
        status: "Active",
        subData: defaultSubDataForProfile("", "")
      };
      state.profiles.push(newProf);
      state.profileUi.selectedProfileId = newId;
      state.profileUi.searchQuery = "";
      state.profileUi.dropdownOpen = false;
      state.profileUi.allListOpen = false;
      state.profileUi.activeSubKey = "personal";
      state.profileUi.piOpenSections = {profile_info:true};
      state.profileUi.draftsByProfile[newId] = {
        personal: JSON.parse(JSON.stringify(newProf.subData.personal))
      };
      showToast("Enter Profile Name, Mobile and Department, then click Save Profile.");
      renderView();
    }

    function syncReferralToReferrerProfile(profile, pData, savedDate) {
      const refId = String(pData.referredById || "").trim();
      const refName = String(pData.referredByName || "").trim();
      if (!refId && !refName) return;

      const referrer = state.profiles.find(p => p.id !== profile.id && (p.id === refId || p.name.toLowerCase() === refName.toLowerCase()));
      if (!referrer) return;

      if (!referrer.subData.referral) referrer.subData.referral = { entries: [] };
      if (!Array.isArray(referrer.subData.referral.entries)) referrer.subData.referral.entries = [];

      const entryDate = savedDate || pData.joiningDate || todayFormatted();
      const existingIdx = referrer.subData.referral.entries.findIndex(e => e.referredProfileId === profile.id);
      const entryObj = {
        referredProfileId: profile.id,
        referredName: profile.name,
        mobile: profile.mobile || "",
        joinedDate: entryDate
      };

      if (existingIdx >= 0) referrer.subData.referral.entries[existingIdx] = entryObj;
      else referrer.subData.referral.entries.push(entryObj);
    }


    function setProfileStatusAction(id,target){
 if(!v116Unlocked)return showToast('Use protected Administration');
 const p=state.profiles.find(x=>String(x.id)===String(id));if(!p||p.status===target||!confirm('Confirm '+target+' for '+p.name+'?'))return;
 const clone=x=>JSON.parse(JSON.stringify(x)), eq=x=>String(x)===String(p.id), date=todayFormatted();
 const ledger=p.subData.partner_ledger??={entries:[]};
 const amounts=()=>{const last=ledger.entries?.at(-1)||ledger;return {advance:Number(last.advance||0),balance:Number(last.balance||0)};};
 if(target==='Archive'){p.status='Archive';p.subData.personal.archiveDate=date;p.archiveSnapshot={date,...amounts()};}
 else if(target==='Active'&&p.status==='Archive'){
 if(p.reactivatedTo)return showToast('Already reactivated');
 const data=defaultSubDataForProfile(p.name,p.mobile);for(const k of ['personal','work','salary'])data[k]=clone(p.subData[k]||data[k]);
 data.personal.joiningDate=date;data.personal.archiveDate='';delete data.personal.endingDate;
 const next={id:'PRF_'+Date.now(),name:p.name,mobile:p.mobile,status:'Active',subData:data,reactivatedFrom:p.id};
 const a=amounts();if(!Number.isFinite(a.advance)||!Number.isFinite(a.balance))return showToast('Invalid ledger balance');
 const log={date,from:p.id,to:next.id,books:[],boxes:[],customers:[],drafts:[],digitalBooks:[],...a};
 for(const [arr,key] of [[state.books,'books'],[state.boxes,'boxes']])for(const b of arr||[])if(eq(b.issuedTo)&&b.status==='Issued'){log[key].push(b.id);b.issuedTo=next.id;b.issuedToName=next.name;}
 const box=bxStore();if(box.hold[p.id]){box.hold[next.id]=box.hold[p.id];delete box.hold[p.id];}
 for(const c of box.customers||[])if(eq(c.pid)){log.customers.push(c.id);c.pid=next.id;}
 for(const b of box.serials||[])if(eq(b.pid)){b.pid=next.id;}
 for(const d of state.v149Pending||[])if(eq(d.profileId)){log.drafts.push(d.id);d.profileId=next.id;}
 for(const b of v244DB().books)if(eq(b.pid)&&b.status==='Issued'){log.digitalBooks.push(b.id);b.pid=next.id;}
 if(state.v245Limits?.[p.id])state.v245Limits[next.id]=clone(state.v245Limits[p.id]);
 if(p.period!==undefined)next.period=clone(p.period);if(p.periods!==undefined)next.periods=clone(p.periods);
 const entry={id:'REACT_'+next.id,date,transfer:true};ledger.entries??=[];ledger.entries.push({...entry,advance:'0',balance:'0',transferTo:next.id});Object.assign(ledger,{date,advance:'0',balance:'0'});
 data.partner_ledger={date,advance:String(a.advance),balance:String(a.balance),entries:[{...entry,advance:String(a.advance),balance:String(a.balance),transferFrom:p.id}]};
 if(state.profileUi?.draftsByProfile?.[p.id])state.profileUi.draftsByProfile[p.id].partner_ledger=clone(ledger);
 p.reactivatedTo=next.id;state.profiles.push(next);(state.lifecycleTransfers??=[]).push(log);
 }saveState();renderView();}

    function v111Collection(){const root=document.getElementById('v111Collection');if(!root)return;let expanded=false;const $=id=>document.getElementById(id),p=state.profiles.find(x=>String(x.id)===root.dataset.id);function draw(){const from=$('c111From').value,to=$('c111To').value;let rows=(state.bills||[]).filter(b=>String(b.profileId)===root.dataset.id);rows=filterByDateRange(rows,from,to).sort((a,b)=>parseAnyDateMs(b.date)-parseAnyDateMs(a.date));if(!expanded&&!from&&!to)rows=rows.filter(b=>b.date===rows[0]?.date);v85RenderReport($('c111Body'),p.name+' — Collection',['Date','Income','Commission','Allowance'],rows.map(b=>[b.date,b.summary?.total||0,b.summary?.commission||0,b.summary?.allowance||0]));$('c111Expand').textContent=expanded?'Collapse':'Expand';} $('c111Expand').onclick=()=>{expanded=!expanded;draw()};$('c111From').onchange=$('c111To').onchange=draw;draw();}

    function saveSubheadingProfile(profileId, subKey) {
      const prof = state.profiles.find(p => p.id === profileId);
      if (!prof) return;
      if(!v117Batch){v117Save();return;}
      const savedObj = prof.subData[subKey] || {};
      const draft = getDraftFor(profileId, subKey, savedObj);

      if (subKey === "personal") {
        const pName = String(draft.profileName || "").trim();
        const pMob = String(draft.mobile || "").trim();
        if (!pName || !pMob) {
          showToast("Profile Name and Mobile are compulsory.");
          return;
        }
        if (draft.sameAsPersonal) applySameAsPersonalToDraft(draft);
        const saveDate = todayFormatted();
        if (!String(draft.joiningDate || "").trim()) draft.joiningDate = savedObj.joiningDate || saveDate;
        draft.referredByDate = saveDate;
        prof.subData.personal = { ...savedObj, ...draft };
        prof.name = pName;
        prof.mobile = pMob;
        state.profileUi.searchQuery = pName;
        syncReferralToReferrerProfile(prof, prof.subData.personal, prof.subData.personal.joiningDate || saveDate);
      } else if (subKey === "partner_ledger") {
        const dtVal = String(draft.date || "").trim() || todayFormatted();
        const advVal = String(draft.advance || "").trim();
        const balVal = String(draft.balance ?? draft.advanceBalance ?? "").trim();
        const prevEntries = Array.isArray(savedObj.entries) ? savedObj.entries.slice() : [];
        if (advVal || balVal || draft.date) {
          prevEntries.push({ id: "PL_" + Date.now(), date: dtVal, advance: advVal, balance: balVal });
        }
        prof.subData.partner_ledger = { date: dtVal, advance: advVal, balance: balVal, entries: prevEntries };
      } else if (subKey === "relief") {
        const autoDate = todayFormatted();
        const amtVal = String(draft.givenAmount ?? "").trim();
        const prodVal = String(draft.givenProduct ?? "").trim();
        const noteVal = String(draft.notes ?? "").trim();
        const prevEntries = Array.isArray(savedObj.entries) ? savedObj.entries.slice() : [];
        if (amtVal || prodVal || noteVal) {
          prevEntries.push({ id: "RLF_" + Date.now(), date: autoDate, givenAmount: amtVal, givenProduct: prodVal, notes: noteVal });
        }
        prof.subData.relief = { date: autoDate, givenAmount: "", givenProduct: "", notes: "", entries: prevEntries };
      } else if (subKey === "assets") {
        const autoDate = todayFormatted();
        const prodVal = String(draft.product ?? "").trim();
        const assetNoVal = String(draft.assetNo ?? "").trim();
        const retNoVal = String(draft.returnAssetNo ?? "").trim();
        const retReasonVal = String(draft.returnReason ?? "").trim();
        const prevEntries = Array.isArray(savedObj.entries) ? savedObj.entries.slice() : [];
        const prevReturnEntries = Array.isArray(savedObj.returnEntries) ? savedObj.returnEntries.slice() : [];
        if (prodVal || assetNoVal) {
          prevEntries.push({ id: "AST_" + Date.now(), date: autoDate, assetNo: assetNoVal, product: prodVal });
        }
        if (retNoVal || retReasonVal) {
          const matchedAsset = prevEntries.find(e => String(e.assetNo || "").trim().toLowerCase() === retNoVal.toLowerCase());
          prevReturnEntries.push({ id: "ASTR_" + Date.now(), date: autoDate, assetNo: retNoVal, product: matchedAsset ? matchedAsset.product : "", reason: retReasonVal });
        }
        prof.subData.assets = { date: autoDate, product: "", assetNo: "", returnAssetNo: "", returnReason: "", entries: prevEntries, returnEntries: prevReturnEntries };
      } else {
        prof.subData[subKey] = { ...savedObj, ...draft };
      }

      if (state.profileUi.draftsByProfile[profileId]) {
        state.profileUi.draftsByProfile[profileId][subKey] = JSON.parse(JSON.stringify(prof.subData[subKey]));
      }
      saveState();
      const subObj = PROFILE_SUBHEADINGS.find(s => s.key === subKey);
      if(!v117Batch){showToast(`Saved ${subObj ? subObj.label : subKey} for ${prof.name}`);renderView();}
    }

    function renderPersonalInformationHtml(profileId, draft) {
      const d = draft || {};
      const qRef = String(d.referredByName || "").trim().toLowerCase();
      const refMatches = state.profiles.filter(p => p.id !== profileId && (!qRef || String(p.name || "").toLowerCase().includes(qRef)));

      const inp = (key, lbl, type = "text", ph = "", req = false, readOnly = false) => `
        <div class="prof-field">
          <label>${esc(lbl)}${req ? `<span class="prof-req">*</span>` : ""}</label>
          <input type="${type}" data-pi-field="${esc(key)}" value="${esc(d[key] || "")}" placeholder="${esc(ph)}" ${req ? "required" : ""} ${readOnly ? "readonly" : ""} />
        </div>`;

      const renderLocalBodyBlock = (prefix, typeVal, nameVal) => {
        const isChecked = (t) => typeVal === t ? "checked" : "";
        return `
          <div class="pi-local-body-box">
            <div class="pi-tick-row">
              <label class="pi-tick-label"><input type="checkbox" data-pi-lb-type="${esc(prefix)}" value="Corporation" ${isChecked("Corporation")} /><span>Corporation</span></label>
              <label class="pi-tick-label"><input type="checkbox" data-pi-lb-type="${esc(prefix)}" value="Municipality" ${isChecked("Municipality")} /><span>Municipality</span></label>
              <label class="pi-tick-label"><input type="checkbox" data-pi-lb-type="${esc(prefix)}" value="Panchayath" ${isChecked("Panchayath")} /><span>Panchayath</span></label>
            </div>
            ${typeVal ? `
              <div class="prof-field" style="margin-top:8px;">
                <label>${esc(typeVal)} Name</label>
                <input type="text" data-pi-field="${esc(prefix === "personal" ? "localBodyName" : "fatherLocalBodyName")}" value="${esc(nameVal || "")}" placeholder="Enter ${esc(typeVal)} name..." />
              </div>` : ""}
          </div>`;
      };

      const refDropdownHtml = (state.profileUi.refDropdownOpen && qRef.length > 0)
        ? `<div class="pi-ref-dropdown">
            ${refMatches.length > 0
              ? refMatches.map(p => `<div class="pi-ref-item" data-pick-referrer-id="${esc(p.id)}" data-pick-referrer-name="${esc(p.name)}"><span>${v197Highlight(p.name,qRef)}</span><span class="prof-dd-sub">${esc(p.mobile || "")}</span></div>`).join("")
              : `<div class="pi-ref-item"><span class="prof-dd-sub">No matching saved profile</span></div>`
            }
           </div>`
        : "";

      const openSecs = state.profileUi.piOpenSections || {profile_info:true};
      const focused = Object.keys(openSecs).find(k=>openSecs[k]);
      const hideSec = k => focused && focused !== k ? 'style="display:none"' : "";
      const isOpen = (secKey) => Boolean(openSecs[secKey]);

      return `
        <div class="pi-two-col" style="${focused ? ( ["profile_info","father_address"].includes(focused) ? "grid-template-columns:1fr" : "display:none") : ""}">
          <div class="pi-section-card ${isOpen("profile_info") ? "is-open" : ""}" ${hideSec("profile_info")} >
            <div class="pi-dot-heading" data-pi-toggle-sec="profile_info">
              <span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Profile Information</span></span>
              <span class="pi-dot-heading-right"><span class="pi-chevron">&#9654;</span></span>
            </div>
            ${isOpen("profile_info") ? `
              <div class="prof-form-grid">
                ${inp("profileName", "Profile Name", "text", "Enter Profile Name", true)}
                ${inp("mobile", "Mobile", "text", "Enter mobile number", true)}
                ${inp("houseName", "House Name", "text", "Enter house name")}
                ${inp("place", "Place", "text", "Enter place")}
              </div>
              ${renderLocalBodyBlock("personal", d.localBodyType || "", d.localBodyName || "")}
              <div class="prof-form-grid" style="margin-top:10px;">
                ${inp("landmark", "Landmark", "text", "Enter landmark")}
                ${inp("pincode", "Pincode", "text", "Enter pincode")}
                ${inp("district", "District", "text", "Enter district")}
                ${inp("state", "State", "text", "Enter state")}
                ${inp("country", "Country", "text", "Enter country")}
              </div>
            ` : ""}
          </div>

          <div class="pi-section-card ${isOpen("father_address") ? "is-open" : ""}" ${hideSec("father_address")} >
            <div class="pi-dot-heading" data-pi-toggle-sec="father_address">
              <span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Father Address</span></span>
              <span class="pi-dot-heading-right">
                <label class="pi-same-tick" data-pi-stop-toggle="1">
                  <input type="checkbox" id="piSameAsPersonalChk" ${d.sameAsPersonal ? "checked" : ""} />
                  <span>Same as Personal</span>
                </label>
                <span class="pi-chevron">&#9654;</span>
              </span>
            </div>
            ${isOpen("father_address") ? `
              <div class="prof-form-grid">
                ${inp("fatherName", "Father Name", "text", "Enter father name")}
                ${inp("fatherMobile", "Mobile", "text", "Enter mobile number")}
                ${inp("fatherHouseName", "House Name", "text", "Enter house name")}
                ${inp("fatherPlace", "Place", "text", "Enter place")}
              </div>
              ${renderLocalBodyBlock("father", d.fatherLocalBodyType || "", d.fatherLocalBodyName || "")}
              <div class="prof-form-grid" style="margin-top:10px;">
                ${inp("fatherLandmark", "Landmark", "text", "Enter landmark")}
                ${inp("fatherPincode", "Pincode", "text", "Enter pincode")}
                ${inp("fatherDistrict", "District", "text", "Enter district")}
                ${inp("fatherState", "State", "text", "Enter state")}
                ${inp("fatherCountry", "Country", "text", "Enter country")}
              </div>
            ` : ""}
          </div>
        </div>

        <div class="pi-two-col" style="${focused ? (["educational_info","joining_ref"].includes(focused) ? "grid-template-columns:1fr" : "display:none") : "margin-top:12px"}">
          <div class="pi-section-card ${isOpen("educational_info") ? "is-open" : ""}" ${hideSec("educational_info")} >
            <div class="pi-dot-heading" data-pi-toggle-sec="educational_info">
              <span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Educational Information</span></span>
              <span class="pi-dot-heading-right"><span class="pi-chevron">&#9654;</span></span>
            </div>
            ${isOpen("educational_info") ? `
              <div class="prof-form-grid">
                ${inp("eduReligious", "Religious", "text", "Religious education")}
                ${inp("eduGraduation", "Graduation", "text", "Graduation details")}
              </div>
            ` : ""}
          </div>

          <div class="pi-section-card ${isOpen("joining_ref") ? "is-open" : ""}" ${hideSec("joining_ref")} >
            <div class="pi-dot-heading" data-pi-toggle-sec="joining_ref">
              <span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Joining Date & Reference By</span></span>
              <span class="pi-dot-heading-right"><span class="pi-chevron">&#9654;</span></span>
            </div>
            ${isOpen("joining_ref") ? `
              <div class="prof-form-grid">
                ${inp("joiningDate", "Joining Date", "text", "Auto date on save", false, true)}
                ${inp("archiveDate", "Archive Date", "text", "Auto date when archived", false, true)}
                
                <div class="prof-field pi-ref-wrap">
                  <label>Reference By (Profile Name)</label>
                  <input type="text" id="piReferredByInput" data-pi-field="referredByName" value="${esc(d.referredByName || "")}" placeholder="Type saved profile name..." autocomplete="off" />
                  ${refDropdownHtml}
                </div>
              </div>
            ` : ""}
          </div>
        </div>
      `;
    }

    function profileMovementData(profileId,key){
      const match=x=>String(x.profileId)===String(profileId), day=d=>{d=String(d||'');return d.includes('/')?d.split('/').reverse().join('-'):d.slice(0,10);}, events=[];
      for(const x of state.bookIssues||[])if(match(x))for(const r of x.books||[])events.push({date:day(x.date),type:r.type,id:String(r.id),kind:'issue'});
      for(const x of [...(state.bills||[]),...(state.archivedBills||[]).filter(b=>b.archiveMode==="Summary Only"),...(state.bookReturns||[])])if(match(x))for(const r of x.lines||[])events.push({date:day(x.date),type:r.type,id:String(r.bookId),kind:'return'});
      const accept=t=>key==='box'?String(t).toLowerCase()==='box':String(t).toLowerCase()!=='box';
      const current=bwRows().filter(r=>accept(r.type)&&r.status==='Issued'&&[...state.books,...state.boxes].some(b=>String(b.id)===r.id&&String(b.issuedTo)===String(profileId)));
      const ev=events.filter(e=>accept(e.type)&&e.date).sort((a,b)=>a.date.localeCompare(b.date));
      const held=new Map(current.map(r=>[r.id,r.type]));const output=[];
      for(const date of [...new Set(ev.map(e=>e.date))].reverse()){
        const group=ev.filter(e=>e.date===date), types=[...new Set([...held.values(),...group.map(e=>e.type)])].sort();let total=0;
        for(const type of types){const issued=group.filter(e=>e.type===type&&e.kind==='issue').length,returned=group.filter(e=>e.type===type&&e.kind==='return').length, end=[...held.values()].filter(t=>t===type).length;total+=end;output.push([date,type,returned||'',Math.max(0,end-issued),issued||'',end]);}
        output.push([date,'Total','','','','('+total+')']);
        for(const e of [...group].reverse()){if(e.kind==='issue')held.delete(e.id);else held.set(e.id,e.type);}
      }
      if(!output.length&&current.length){for(const t of new Set(current.map(r=>r.type))){const n=current.filter(r=>r.type===t).length;output.push(['',t,'',n,'',n]);}output.push(['','Total','','','','('+current.length+')']);}
      return output;
    }
    function movementGrouped(id,key){
      if(key==='books'){const raw=profileMovementData(id,key);return [...new Set(raw.map(r=>r[0]))].map(d=>{const rs=raw.filter(r=>r[0]===d&&r[1]!=='Total');return [d,...[2,3,4,5].map(k=>rs.filter(r=>r[k]!==''&&Number(r[k])!==0).map(r=>r[1]+' – '+r[k]).join(', ')+(k===5?' ('+rs.reduce((n,r)=>n+Number(r[k]||0),0)+')':''))];});}
      const b=bxStore(), held=Object.fromEntries(b.types.map(t=>[t,bxTotal(b.hold[id]?.[t])])), ev=b.moves.filter(m=>String(m.profileId)===String(id)&&m.date), out=[];
      for(const d of [...new Set(ev.map(m=>m.date))].sort().reverse()){const ret={},cust={},iss={};for(const m of ev.filter(m=>m.date===d))for(const c of m.changes||[]){const target=m.customerId?cust:m.action==='Return'?ret:iss;target[c.t]=(target[c.t]||0)+(m.customerId&&m.action==='Return'?-c.n:c.n);}
      const bal=Object.fromEntries(b.types.map(t=>[t,(held[t]||0)-(iss[t]||0)]));const fmt=o=>Object.entries(o).filter(([t,n])=>n!==0).map(([t,n])=>t+' – '+n).join(', ');out.push([d,fmt(ret),fmt(cust),fmt(bal),fmt(iss),fmt(held)+' ('+Object.values(held).reduce((a,n)=>a+n,0)+')']);for(const t of b.types)held[t]=(bal[t]||0)+(ret[t]||0)+(cust[t]||0);}
      return out;
    }
    function movementHeaders(key){return key==='books'?['Date','Returned Books','Balance in Hand','Issued Books','Total']:['Date','Returned Box','Customer Issued','Balance in Hand','Issued Box','Total'];}
    function profileMovementHtml(id,key){const rows=movementGrouped(id,key), headers=movementHeaders(key);return `<div id="profileMovementPanel" data-kind="${key}"><button type="button" id="movementExpand">Expand</button>${renderSheetActionToolbar('profile_movement')}<div id="movementTable"></div></div>`;}
    function bindMovementPanel(scope=document){const panel=scope.querySelector('#profileMovementPanel');if(!panel)return;const p=state.profiles.find(x=>String(x.id)===String(state.profileUi.selectedProfileId));if(!p)return;const key=panel.dataset.kind,rows=movementGrouped(String(p.id),key),h=movementHeaders(key),btn=panel.querySelector('#movementExpand');let expanded=false;function draw(){const visible=expanded?rows:rows.slice(0,1);btn.textContent=expanded?'Collapse':'Expand';panel.querySelector('#movementTable').innerHTML=`<div class="pl-table-wrap"><table class="pl-table"><thead><tr>${h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${visible.map(r=>`<tr>${r.map((v,i)=>`<td style="border-bottom:1px solid #cbd5e1;white-space:nowrap">${i===r.length-1?esc(v.replace(/\s*\(\d+\)$/,''))+' <span style="display:inline-flex;border:1px solid #64748b;border-radius:50%;min-width:26px;height:26px;align-items:center;justify-content:center">'+esc(v.match(/\((\d+)\)$/)?.[1]||'0')+'</span>':esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;bindSheetActionEvents('profile_movement',p.name+' - '+key+' History',h,visible);}btn.onclick=()=>{expanded=!expanded;draw();};draw();}
    function v252VerificationId(){return 'V'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
    function v252VerificationDate(at){const d=new Date(at);return Number.isNaN(d.getTime())?'—':d.toLocaleDateString('en-GB');}
    function v252VerificationTime(at){const d=new Date(at);return Number.isNaN(d.getTime())?'—':d.toLocaleTimeString('en-IN');}
    function v252VerificationTimeline(profileId){
      const list=[];
      const p=state.profiles.find(x=>String(x.id)===String(profileId));
      (p?.verifications||[]).forEach(v=>{if(v&&v.at)list.push({id:v.id||('P:'+v.at),at:v.at,note:String(v.note||''),source:'profile'});});
      const seen=new Set();
      [...(state.bills||[]),...(state.archivedBills||[])].filter(b=>String(b.profileId)===String(profileId)).forEach(b=>{
        if(seen.has(String(b.id)))return;seen.add(String(b.id));
        const checks=Array.isArray(b.bankChecks)?b.bankChecks:[];
        checks.forEach((t,i)=>{if(t)list.push({id:'B:'+String(b.id)+':'+i,at:t,note:i===checks.length-1?String(b.bankNote||''):'',source:'bill',billId:b.id,billNo:b.billNo||b.originalBillNo});});
      });
      return list.sort((a,b)=>{const d=new Date(b.at)-new Date(a.at);return d||String(b.id).localeCompare(String(a.id));});
    }
    function v252BankVerificationHtml(profileId){
      const timeline=v252VerificationTimeline(profileId),active=timeline[0]||null,history=timeline.slice(1),canUntick=!!active&&active.source==='profile';
      const source=v=>v.source==='bill'?'Bill #'+esc(v.billNo||''):'Profile';
      return `<div class="v252verify"><div class="v252verify-top"><div class="v252verify-left"><button type="button" id="v252VerifyTick" class="v252tick ${active?'on':''}" role="checkbox" aria-checked="${active?'true':'false'}" title="Record a new verification tick">✓</button><label class="v252untick"><input type="checkbox" id="v252Untick" ${canUntick?'':'disabled'}> Untick</label></div><div class="v252verify-main">${active?`<div class="v252active-note">${active.note?esc(active.note):'<span class="v252muted">No note</span>'}</div><div class="v252active-meta">${esc(v252VerificationDate(active.at))} ${esc(v252VerificationTime(active.at))} · ${source(active)}</div>`:'<div class="v252muted">No active verification.</div>'}</div><button type="button" id="v252HistoryBtn" class="v252history-btn" aria-expanded="false">History (${history.length})</button></div><div id="v252NoteEntry" class="v252note" hidden><label>Note (optional)<textarea id="v252NoteInput" rows="2" maxlength="500"></textarea></label><div class="v252note-actions"><button type="button" id="v252NoteDone">Done</button><button type="button" id="v252NoteCancel">Cancel</button></div></div><div id="v252HistoryPanel" class="v252history" hidden>${history.length?`<div class="pl-table-wrap"><table class="pl-table"><thead><tr><th>Tick</th><th>Date</th><th>Time</th><th>Note</th><th>Source</th></tr></thead><tbody>${history.map(v=>`<tr><td>✓</td><td>${esc(v252VerificationDate(v.at))}</td><td>${esc(v252VerificationTime(v.at))}</td><td>${v.note?esc(v.note):'—'}</td><td>${source(v)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="v252muted">No previous verification records.</div>'}</div></div>`;
    }
    function v252BindBankVerification(profileId){
      const tick=document.getElementById('v252VerifyTick');if(!tick)return;
      const entry=document.getElementById('v252NoteEntry'),input=document.getElementById('v252NoteInput');
      tick.onclick=()=>{entry.hidden=false;input.value='';input.focus();};
      document.getElementById('v252NoteCancel').onclick=()=>{entry.hidden=true;input.value='';};
      document.getElementById('v252NoteDone').onclick=()=>{const p=state.profiles.find(x=>String(x.id)===String(profileId));if(!p)return;(p.verifications??=[]).push({id:v252VerificationId(),at:new Date().toISOString(),note:String(input.value||'').trim()});saveState();renderView();};
      const histBtn=document.getElementById('v252HistoryBtn'),panel=document.getElementById('v252HistoryPanel');
      histBtn.onclick=()=>{panel.hidden=!panel.hidden;histBtn.setAttribute('aria-expanded',String(!panel.hidden));};
      const untick=document.getElementById('v252Untick');
      untick.onchange=()=>{const active=v252VerificationTimeline(profileId)[0];if(!active||active.source!=='profile'){untick.checked=false;return;}const p=state.profiles.find(x=>String(x.id)===String(profileId));if(!p)return;const list=p.verifications||[];const idx=list.findIndex(v=>String(v.id||('P:'+v.at))===String(active.id));if(idx>=0)list.splice(idx,1);untick.checked=false;saveState();renderView();};
    }
    function renderSubheadingFieldsHtml(profileId, subKey, dataObj) {
      const d = dataObj || {};
      if(subKey === "collection") {
        const p=state.profiles.find(x=>String(x.id)===String(profileId));
        const fe=v253IsFieldExec(p);
        const collectionPanel=`<section data-v231-panel="collection"><div id="v111Collection" data-id="${esc(profileId)}"><label>From Date <input type="date" id="c111From"></label> <label>To Date <input type="date" id="c111To"></label> <button id="c111Expand">Expand</button><div id="c111Body"></div></div></section>`;
        if(!fe)return `<div class="v231collection">${collectionPanel}</div>`;
        const periods=v230Periods(p);
        return `<div class="v231collection"><div class="v231tabs" role="group" aria-label="Collection sections"><button type="button" aria-pressed="true" onclick="v231Switch(this,'collection')"><span>▤</span> Collection</button><button type="button" aria-pressed="false" onclick="v231Switch(this,'period')"><span>◷</span> Period</button></div>${collectionPanel}<section data-v231-panel="period" hidden><h4>Period Selection</h4><p>Select one or both applicable periods. Changes apply only after Save Profile; leaving without saving restores the saved selection.</p><div class="v231choices">${[1,2].map(n=>`<label><input type="checkbox" data-v231-period="${n}" ${periods.includes(n)?'checked':''}><span><strong>Period ${n===1?'One':'Two'} (G${n})</strong><small>${n===1?40:70} Days</small></span></label>`).join('')}</div><p class="v231hint">Saved: ${periods.length?'Period '+periods.join(' + '):'Not selected'}</p></section></div>`;
      }
      if(subKey==='bank'){const p=state.profiles.find(p=>String(p.id)===String(profileId)),bs=(state.bills||[]).filter(b=>String(b.profileId)===String(profileId));return `<details><summary>Bank Amount</summary><table class="pl-table"><tr><th>Date</th><th>Bill No.</th><th>Amount</th></tr>${bs.map(b=>`<tr><td>${esc(b.date)}</td><td>${esc(b.billNo||'')}</td><td>${money(b.summary?.bank||0)}</td></tr>`).join('')}</table></details><details><summary>QR</summary><input id="qr108" value="${esc(p?.qrDetails||'')}" placeholder="QR Details"><button type="button" id="v117Copy">Copy</button><button type="button" data-qr-save="${esc(profileId)}">Save</button></details><details><summary>Verification</summary>${v252BankVerificationHtml(profileId)}</details>`;}
      if (subKey === "personal") return renderPersonalInformationHtml(profileId, d);

      const inp = (key, lbl, type = "text", ph = "") => `
        <div class="prof-field">
          <label>${esc(lbl)}</label>
          <input type="${type}" data-sub-field="${esc(key)}" value="${esc(d[key] || "")}" placeholder="${esc(ph)}" />
        </div>`;

      if (subKey === "work") {
        const wOpen = state.profileUi.workOpenSections || {};
        const isWOpen = (k) => Boolean(wOpen[k]);
        const deptOptOpen = Boolean(state.profileUi.workDeptOptionOpen);
        const lbType = d.workLocalBodyType || "";
        const isLbChecked = (t) => lbType === t ? "checked" : "";

        const wInp = (key, lbl, ph = "", commaHint = false) => `
          <div class="prof-field">
            <label>${esc(lbl)}</label>
            <input type="text" data-wk-field="${esc(key)}" value="${esc(d[key] || "")}" placeholder="${esc(ph)}" />
            ${commaHint ? `<div class="wk-comma-note">Separate multiple values with comma (,)</div>` : ""}
          </div>`;

        return `
          <div class="pi-section-card ${isWOpen("department") ? "is-open" : ""}">
            <div class="pi-dot-heading" data-wk-toggle-sec="department">
              <span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Department</span></span>
              <span class="pi-dot-heading-right"><span class="pi-chevron">&#9654;</span></span>
            </div>
            ${isWOpen("department") ? `
              <div class="prof-field">
                <label>Department</label>
                <input type="text" id="wkDepartmentInput" required data-wk-field="department" value="${esc(String(d.department||"").trim().toLowerCase()==="field executive"?"FIELD EXECUTIVE":d.department||"")}" placeholder="Click to pick inbuilt option or type department..." autocomplete="off" />
              </div>
              ${deptOptOpen ? `
                <div class="wk-dept-builtin-box">
                  <button type="button" id="wkPickFieldExecBtn" class="wk-dept-chip-btn">FIELD EXECUTIVE</button>
                  <button type="button" class="wk-dept-chip-btn" id="wkPickOfficeBtn">OFFICE</button>
                </div>` : ""}
            ` : ""}
          </div>

          <div class="pi-section-card ${isWOpen("work_location") ? "is-open" : ""}">
            <div class="pi-dot-heading" data-wk-toggle-sec="work_location">
              <span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Work Location</span></span>
              <span class="pi-dot-heading-right"><span class="pi-chevron">&#9654;</span></span>
            </div>
            ${isWOpen("work_location") ? `
              <div class="prof-form-grid">
                ${wInp("workCountry", "Country", "e.g. India", true)}
                ${wInp("workState", "State", "e.g. Kerala", true)}
                ${wInp("workDistrict", "District", "e.g. Kozhikode, Malappuram", true)}
              </div>
              <div class="pi-local-body-box">
                <div class="prof-field" style="margin-bottom:6px;"><label>Local Body Type</label></div>
                <div class="pi-tick-row">
                  <label class="pi-tick-label"><input type="checkbox" data-wk-lb-type="1" value="Corporation" ${isLbChecked("Corporation")} /><span>Corporation</span></label>
                  <label class="pi-tick-label"><input type="checkbox" data-wk-lb-type="1" value="Municipality" ${isLbChecked("Municipality")} /><span>Municipality</span></label>
                  <label class="pi-tick-label"><input type="checkbox" data-wk-lb-type="1" value="Panchayath" ${isLbChecked("Panchayath")} /><span>Panchayat</span></label>
                </div>
                <div class="prof-field" style="margin-top:10px;">
                  <label>Local Body</label>
                  <input type="text" data-wk-field="workLocalBody" value="${esc(d.workLocalBody || "")}" placeholder="Enter local body name(s)..." />
                  <div class="wk-comma-note">Separate multiple local bodies with comma (,)</div>
                </div>
              </div>
              <div class="prof-form-grid" style="margin-top:10px;">
                ${wInp("workPinNumber", "Pin Number", "e.g. 673602, 673001", true)}
                ${wInp("workWardOrDivision", "Ward or Division", "e.g. Ward 4, Division 2", true)}
                ${wInp("workArea", "Area", "e.g. Madavoor, Kunnamangalam", true)}
              </div>
            ` : ""}
          </div>
        `;
      }
      if (subKey === "salary") {
        const plans = Array.isArray(d.customCommissionPlans) ? d.customCommissionPlans : [];
        const sInp = (key, lbl, ph = "Enter %") => `
          <div class="prof-field">
            <label>${esc(lbl)}</label>
            <input type="text" data-sal-field="${esc(key)}" value="${esc(d[key] || "")}" placeholder="${esc(ph)}" />
          </div>`;

        const plansHtml = plans.map((pl, idx) => {
          const group=v253PlanGroup(pl,d);
          return `
          <div class="sal-custom-row">
            <div class="prof-field sal-group-field">
              <label>Group</label>
              <select data-sal-plan-idx="${idx}" data-sal-plan-prop="group">
                <option value="G1" ${group==='G1'?'selected':''}>G1</option>
                <option value="G2" ${group==='G2'?'selected':''}>G2</option>
              </select>
            </div>
            <div class="prof-field">
              <label>Commission Name</label>
              <input type="text" data-sal-plan-idx="${idx}" data-sal-plan-prop="name" value="${esc(pl.name || "")}" placeholder="Enter commission name..." />
            </div>
            <div class="prof-field">
              <label>Percentage (%)</label>
              <input type="text" data-sal-plan-idx="${idx}" data-sal-plan-prop="percent" value="${esc(pl.percent || "")}" placeholder="Enter percentage..." />
            </div>
            <button type="button" class="sal-rem-btn" data-sal-remove-plan="${idx}">Remove</button>
          </div>`;
        }).join("");

        return `
          <div class="pi-section-card is-open">
            <div class="pi-dot-heading" style="cursor:default;">
              <span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Salary Information</span></span>
            </div>
            <div class="sal-pair-row">
              ${sInp("generalCommissionOne", "General Commission 1 (%)", "Enter %")}
              ${sInp("generalAllowanceOne", "General Allowance 1 (%)", "Enter %")}
            </div>
            <div class="sal-pair-row">
              ${sInp("generalCommissionTwo", "General Commission 2 (%)", "Enter %")}
              ${sInp("generalAllowanceTwo", "General Allowance 2 (%)", "Enter %")}
            </div>
            ${(()=>{const gp=state.profiles.find(x=>String(x.id)===String(profileId)),ps=v230Periods(gp);return `<p class="sal-groups-note">Applicable Collection Period: <strong>${ps.length?'P'+ps.join(' + P'):'Not selected'}</strong> ${ps.length?'(Salary Group '+ps.map(n=>'G'+n).join(' + ')+')':''}${ps.length===1?' — all salary entries apply to this group.':''}</p>`;})()}
            <div style="margin-top:12px;">${plansHtml}</div>
            <div style="margin-top:8px;"><button type="button" id="salAddPlanBtn" class="sal-add-btn">+ Add</button></div>
          </div>
        `;
      }
      if (subKey === "partner_ledger") {
        const sheetOpen = Boolean(state.profileUi.plSheetOpen);
        const showAll = Boolean(state.profileUi.plShowAll);
        const fromDt = String(state.profileUi.plFromDate || "").trim();
        const toDt = String(state.profileUi.plToDate || "").trim();
        const hasDateFilter = Boolean(fromDt || toDt);

        const rawEntries = Array.isArray(d.entries) ? d.entries : [];
        const latestEntry = rawEntries.length > 0 ? rawEntries[rawEntries.length - 1] : null;
        const autoDateVal = d.date || (latestEntry ? latestEntry.date : "") || todayFormatted();
        const autoAdvanceVal = d.advance ?? (latestEntry ? latestEntry.advance : "") ?? "0";
        const autoBalanceVal = d.balance ?? d.advanceBalance ?? (latestEntry ? latestEntry.balance : "") ?? "0";

        // Determine latest date / latest entry reference
        const latestDateStr = latestEntry ? String(latestEntry.date || autoDateVal) : autoDateVal;

        const baseDisplayEntries = (showAll || hasDateFilter)
          ? filterByDateRange(rawEntries, fromDt, toDt)
          : (latestEntry ? [latestEntry] : [{ date: autoDateVal, advance: autoAdvanceVal || "0", balance: autoBalanceVal || "0", __isLatest: true }]);

        const latestIdxInRaw = rawEntries.length - 1;
        const exportHeaders = ["Date", "Advance", "Balance", "Note", "Status"];
        const exportRows = baseDisplayEntries.map((en, idx) => {
          const isLat = Boolean(en.__isLatest) || (!showAll && !hasDateFilter && idx === 0) || (latestEntry && en.id && en.id === latestEntry.id) || (String(en.date || "") === latestDateStr && idx === baseDisplayEntries.length - 1);
          return [en.date || "—", en.advance || "0", en.balance ?? en.advanceBalance ?? "0", en.note || "", isLat ? "Latest" : ""];
        });

        const sheetHtml = sheetOpen ? `
          <div class="pl-sheet-box">
            ${renderSheetActionToolbar("partner_ledger", "Partner Ledger Sheet", exportHeaders, exportRows)}
            <div class="pl-filter-bar">
              <div class="prof-field"><label>From Date</label><input type="text" id="plFromDateInp" value="${esc(fromDt)}" placeholder="From date..." /></div>
              <div class="prof-field"><label>To Date</label><input type="text" id="plToDateInp" value="${esc(toDt)}" placeholder="To date..." /></div>
              <button type="button" id="plShowAllBtn" class="prof-all-btn ${showAll ? "active" : ""}">Show All</button>
            </div>
            <div class="pl-table-wrap">
              <table class="pl-table">
                <thead><tr><th>Date</th><th>Advance</th><th>Balance</th><th>Note</th></tr></thead>
                <tbody>
                  ${baseDisplayEntries.length > 0
                    ? baseDisplayEntries.map((en, idx) => {
                        const rowBal = en.balance ?? en.advanceBalance ?? "0";
                        const rowAdv = en.advance ?? "0";
                        const isLat = Boolean(en.__isLatest) || (!showAll && !hasDateFilter && idx === 0) || (latestEntry && en.id && en.id === latestEntry.id) || (rawEntries.indexOf(en) === latestIdxInRaw);
                        return `<tr class="${isLat ? "pl-latest-row" : ""}">
                          <td>${esc(en.date || "—")}${isLat ? `<span class="latest-pill-tag">Latest</span>` : ""}</td>
                          <td>${esc(v160Amount(rowAdv))}</td>
                          <td>${esc(v160Amount(rowBal))}</td><td style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(en.note || "")}</td>
                        </tr>`;
                      }).join("")
                    : `<tr><td colspan="3" style="text-align:center;color:#64748b;">No records found</td></tr>`
                  }
                </tbody>
              </table>
            </div>
          </div>` : "";

        return `
          <div class="pi-section-card is-open">
            <div class="pi-dot-heading" style="cursor:default;">
              <span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Partner Ledger</span></span>
            </div>
            <div class="pl-top-grid">
              <div class="prof-field"><label>Date</label><input type="text" id="plDateSearchInp" data-pl-field="date" value="${esc(autoDateVal)}" readonly /></div>
              <div class="prof-field"><label>Advance</label><input type="text" data-pl-field="advance" value="${esc(autoAdvanceVal)}" placeholder="Auto advance" readonly /></div>
              <div class="prof-field">
                <label>Balance</label>
                <div class="pl-bal-wrap">
                  <input type="text" data-pl-field="balance" value="${esc(autoBalanceVal)}" placeholder="Auto balance" readonly />
                  <button type="button" id="plSheetArrowBtn" class="pl-arrow-btn ${sheetOpen ? "active" : ""}" title="Open Partner Ledger Sheet">&rarr;</button>
                </div>
              </div>
            </div>
            <div class="prof-field"><label>Note</label><div style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(latestEntry?.note || "")}</div></div>
            ${sheetHtml}
          </div>
        `;
      }
      if (subKey === "box") return v85ProfileHtml(profileId,"box");
      if (subKey === "books") return v85ProfileHtml(profileId,subKey);
      if (subKey === "referral") {
        const entries = Array.isArray(d.entries) ? d.entries : [];
        return `
          <div class="pi-section-card is-open">
            <div class="pi-dot-heading" style="cursor:default;"><span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Referral</span></span></div>
            <div class="pl-table-wrap">
              <table class="pl-table">
                <thead><tr><th>Referred Name</th><th>Joined Date</th></tr></thead>
                <tbody>
                  ${entries.length > 0
                    ? entries.map(en => `<tr><td>${esc(en.referredName || "—")}</td><td>${esc(en.joinedDate || en.date || "—")}</td></tr>`).join("")
                    : `<tr><td colspan="2" style="text-align:center;color:#64748b;">No referred profiles yet</td></tr>`
                  }
                </tbody>
              </table>
            </div>
          </div>`;
      }
      if (subKey === "relief") {
        const autoDateVal = todayFormatted();
        const sheetOpen = Boolean(state.profileUi.reliefSheetOpen);
        const fromDt = String(state.profileUi.reliefFromDate || "").trim();
        const toDt = String(state.profileUi.reliefToDate || "").trim();
        const rawEntries = Array.isArray(d.entries) ? d.entries : [];
        const filteredEntries = filterByDateRange(rawEntries, fromDt, toDt);
        const exportHeaders = ["Date", "Given Amount", "Given Product", "Note"];
        const exportRows = filteredEntries.map(en => [en.date || "—", en.givenAmount || "—", en.givenProduct || "—", en.notes || "—"]);

        const sheetHtml = sheetOpen ? `
          <div class="pl-sheet-box">
            ${renderSheetActionToolbar("relief", "Relief Sheet", exportHeaders, exportRows)}
            <div class="pl-filter-bar">
              <div class="prof-field"><label>From Date</label><input type="text" id="reliefFromDateInp" value="${esc(fromDt)}" placeholder="Search from date..." /></div>
              <div class="prof-field"><label>To Date</label><input type="text" id="reliefToDateInp" value="${esc(toDt)}" placeholder="Search to date..." /></div>
              <button type="button" id="reliefClearFilterBtn" class="prof-all-btn ${(!fromDt && !toDt) ? "active" : ""}">Show All</button>
            </div>
            <div class="pl-table-wrap">
              <table class="pl-table">
                <thead><tr><th>Date</th><th>Given Amount</th><th>Given Product</th><th>Note</th></tr></thead>
                <tbody>
                  ${filteredEntries.length > 0
                    ? filteredEntries.map(en => `<tr><td>${esc(en.date || "—")}</td><td>${esc(en.givenAmount || "—")}</td><td>${esc(en.givenProduct || "—")}</td><td>${esc(en.notes || "—")}</td></tr>`).join("")
                    : `<tr><td colspan="4" style="text-align:center;color:#64748b;">No relief records found</td></tr>`
                  }
                </tbody>
              </table>
            </div>
          </div>` : "";

        return `
          <div class="pi-section-card is-open">
            <div class="pi-dot-heading" style="cursor:default;"><span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Relief</span></span></div>
            <div class="pl-top-grid">
              <div class="prof-field"><label>Date</label><input type="text" data-rlf-field="date" value="${esc(autoDateVal)}" readonly /></div>
              <div class="prof-field"><label>Given Amount</label><input type="text" data-rlf-field="givenAmount" value="${esc(d.givenAmount || "")}" placeholder="Enter given amount..." /></div>
              <div class="prof-field">
                <label>Given Product</label>
                <div class="pl-bal-wrap">
                  <input type="text" data-rlf-field="givenProduct" value="${esc(d.givenProduct || "")}" placeholder="Enter given product..." />
                  <button type="button" id="reliefSheetArrowBtn" class="pl-arrow-btn ${sheetOpen ? "active" : ""}" title="Open Relief Sheet">&rarr;</button>
                </div>
              </div>
            </div>
            <div class="prof-field" style="margin-top:10px;"><label>Note</label><textarea data-rlf-field="notes" placeholder="Enter relief note...">${esc(d.notes || "")}</textarea></div>
            ${sheetHtml}
          </div>`;
      }
      if (subKey === "assets") {
        const autoDateVal = todayFormatted();
        const givenSubOpen = Boolean(state.profileUi.assetGivenOpen);
        const returnSubOpen = Boolean(state.profileUi.assetReturnOpen);
        const inHandSubOpen = Boolean(state.profileUi.assetInHandOpen);
        const givenSheetOpen = Boolean(state.profileUi.assetSheetOpen);
        const returnSheetOpen = Boolean(state.profileUi.assetReturnSheetOpen);
        const inHandSheetOpen = Boolean(state.profileUi.assetInHandSheetOpen);
        const fromDt = String(state.profileUi.assetFromDate || "").trim();
        const toDt = String(state.profileUi.assetToDate || "").trim();
        const expMap = state.profileUi.sheetExpandedMap || {};

        const rawGivenEntries = Array.isArray(d.entries) ? d.entries : [];
        const rawReturnEntries = Array.isArray(d.returnEntries) ? d.returnEntries : [];
        const returnedAssetNoSet = new Set(rawReturnEntries.map(r => String(r.assetNo || "").trim().toLowerCase()).filter(Boolean));
        const rawInHandEntries = rawGivenEntries.filter(g => {
          const code = String(g.assetNo || "").trim().toLowerCase();
          return !code || !returnedAssetNoSet.has(code);
        });

        const filteredGiven = filterByDateRange(rawGivenEntries, fromDt, toDt);
        const filteredReturns = filterByDateRange(rawReturnEntries, fromDt, toDt);
        const filteredInHand = filterByDateRange(rawInHandEntries, fromDt, toDt);

        const givenHeaders = ["Date", "Asset No", "Asset"];
        const givenRows = filteredGiven.map(en => [en.date || "—", en.assetNo || "—", en.product || "—"]);
        const returnHeaders = ["Return Date", "Asset No", "Asset", "Return Reason"];
        const returnRows = filteredReturns.map(en => [en.date || "—", en.assetNo || "—", en.product || "—", en.reason || "—"]);
        const inHandHeaders = ["Date", "Asset No", "Asset"];
        const inHandRows = filteredInHand.map(en => [en.date || "—", en.assetNo || "—", en.product || "—"]);

        const givenSheetHtml = givenSheetOpen ? `
          <div class="pl-sheet-box">
            <div class="sheet-heading-row"><span class="prof-sub-title">Given Assets Sheet</span><button type="button" class="sheet-expand-btn ${expMap.given ? "active" : ""}" data-toggle-sheet-expand="given">${expMap.given ? "Collapse" : "Expand"}</button></div>
            ${renderSheetActionToolbar("assets_given", "Given Assets Sheet", givenHeaders, givenRows)}
            <div class="pl-filter-bar">
              <div class="prof-field"><label>From Date</label><input type="text" data-asset-filter="from" value="${esc(fromDt)}" placeholder="From date..." /></div>
              <div class="prof-field"><label>To Date</label><input type="text" data-asset-filter="to" value="${esc(toDt)}" placeholder="To date..." /></div>
              <button type="button" data-asset-clear="1" class="prof-all-btn ${(!fromDt && !toDt) ? "active" : ""}">Show All</button>
            </div>
            <div class="pl-table-wrap ${expMap.given ? "is-expanded" : "is-collapsed"}">
              <table class="pl-table"><thead><tr><th>Date</th><th>Asset No</th><th>Asset</th></tr></thead><tbody>
                ${filteredGiven.length > 0 ? filteredGiven.map(en => `<tr><td>${esc(en.date || "—")}</td><td>${esc(en.assetNo || "—")}</td><td>${esc(en.product || "—")}</td></tr>`).join("") : `<tr><td colspan="3" style="text-align:center;color:#64748b;">No given assets found</td></tr>`}
              </tbody></table>
            </div>
          </div>` : "";

        const returnSheetHtml = returnSheetOpen ? `
          <div class="pl-sheet-box">
            <div class="sheet-heading-row"><span class="prof-sub-title">Returned Assets Sheet</span><button type="button" class="sheet-expand-btn ${expMap.returned ? "active" : ""}" data-toggle-sheet-expand="returned">${expMap.returned ? "Collapse" : "Expand"}</button></div>
            ${renderSheetActionToolbar("assets_return", "Returned Assets Sheet", returnHeaders, returnRows)}
            <div class="pl-filter-bar">
              <div class="prof-field"><label>From Date</label><input type="text" data-asset-filter="from" value="${esc(fromDt)}" placeholder="From date..." /></div>
              <div class="prof-field"><label>To Date</label><input type="text" data-asset-filter="to" value="${esc(toDt)}" placeholder="To date..." /></div>
              <button type="button" data-asset-clear="1" class="prof-all-btn ${(!fromDt && !toDt) ? "active" : ""}">Show All</button>
            </div>
            <div class="pl-table-wrap ${expMap.returned ? "is-expanded" : "is-collapsed"}">
              <table class="pl-table"><thead><tr><th>Return Date</th><th>Asset No</th><th>Asset</th><th>Return Reason</th></tr></thead><tbody>
                ${filteredReturns.length > 0 ? filteredReturns.map(en => `<tr><td>${esc(en.date || "—")}</td><td>${esc(en.assetNo || "—")}</td><td>${esc(en.product || "—")}</td><td>${esc(en.reason || "—")}</td></tr>`).join("") : `<tr><td colspan="4" style="text-align:center;color:#64748b;">No returned assets found</td></tr>`}
              </tbody></table>
            </div>
          </div>` : "";

        const inHandSheetHtml = inHandSheetOpen ? `
          <div class="pl-sheet-box">
            <div class="sheet-heading-row"><span class="prof-sub-title">In-Hand Assets Sheet</span><button type="button" class="sheet-expand-btn ${expMap.in_hand ? "active" : ""}" data-toggle-sheet-expand="in_hand">${expMap.in_hand ? "Collapse" : "Expand"}</button></div>
            ${renderSheetActionToolbar("assets_in_hand", "In-Hand Assets Sheet", inHandHeaders, inHandRows)}
            <div class="pl-filter-bar">
              <div class="prof-field"><label>From Date</label><input type="text" data-asset-filter="from" value="${esc(fromDt)}" placeholder="From date..." /></div>
              <div class="prof-field"><label>To Date</label><input type="text" data-asset-filter="to" value="${esc(toDt)}" placeholder="To date..." /></div>
              <button type="button" data-asset-clear="1" class="prof-all-btn ${(!fromDt && !toDt) ? "active" : ""}">Show All</button>
            </div>
            <div class="pl-table-wrap ${expMap.in_hand ? "is-expanded" : "is-collapsed"}">
              <table class="pl-table"><thead><tr><th>Date</th><th>Asset No</th><th>Asset</th></tr></thead><tbody>
                ${filteredInHand.length > 0 ? filteredInHand.map(en => `<tr><td>${esc(en.date || "—")}</td><td>${esc(en.assetNo || "—")}</td><td>${esc(en.product || "—")}</td></tr>`).join("") : `<tr><td colspan="3" style="text-align:center;color:#64748b;">No in-hand assets found</td></tr>`}
              </tbody></table>
            </div>
          </div>` : "";

        return `
          <div class="pi-section-card ${givenSubOpen ? "is-open" : ""}">
            <div class="pi-dot-heading" data-ast-toggle-sub="given"><span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Given Assets</span></span><span class="pi-dot-heading-right"><span class="pi-chevron">&#9654;</span></span></div>
            ${givenSubOpen ? `
              <div class="pl-top-grid">
                <div class="prof-field"><label>Date</label><input type="text" data-ast-field="date" value="${esc(autoDateVal)}" readonly /></div>
                <div class="prof-field"><label>Asset No</label><input type="text" data-ast-field="assetNo" value="${esc(d.assetNo || "")}" placeholder="Enter asset number..." /></div>
                <div class="prof-field"><label>Asset</label><div class="pl-bal-wrap"><input type="text" data-ast-field="product" value="${esc(d.product || "")}" placeholder="Enter asset name..." /><button type="button" id="assetSheetArrowBtn" class="pl-arrow-btn ${givenSheetOpen ? "active" : ""}" title="Open Given Assets Sheet">&rarr;</button></div></div>
              </div>${givenSheetHtml}` : ""}
          </div>
          <div class="pi-section-card ${returnSubOpen ? "is-open" : ""}">
            <div class="pi-dot-heading" data-ast-toggle-sub="returned"><span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>Returned Assets</span></span><span class="pi-dot-heading-right"><span class="pi-chevron">&#9654;</span></span></div>
            ${returnSubOpen ? `
              <div class="sal-pair-row">
                <div class="prof-field"><label>Return (Asset No)</label><input type="text" data-ast-field="returnAssetNo" value="${esc(d.returnAssetNo || "")}" placeholder="Enter asset number to return..." /></div>
                <div class="prof-field"><label>Reason</label><div class="pl-bal-wrap"><input type="text" data-ast-field="returnReason" value="${esc(d.returnReason || "")}" placeholder="Enter reason for return / damage..." /><button type="button" id="assetReturnSheetArrowBtn" class="pl-arrow-btn ${returnSheetOpen ? "active" : ""}" title="Open Returned Assets Sheet">&rarr;</button></div></div>
              </div>${returnSheetHtml}` : ""}
          </div>
          <div class="pi-section-card ${inHandSubOpen ? "is-open" : ""}">
            <div class="pi-dot-heading" data-ast-toggle-sub="in_hand"><span class="pi-dot-title-wrap"><span class="pi-dot"></span><span>In-Hand Assets</span></span><span class="pi-dot-heading-right"><span class="pi-chevron">&#9654;</span></span></div>
            ${inHandSubOpen ? `
              <div class="pl-top-grid">
                <div class="prof-field"><label>Date</label><input type="text" value="${esc(rawInHandEntries.length > 0 ? (rawInHandEntries[rawInHandEntries.length - 1].date || "—") : "—")}" readonly /></div>
                <div class="prof-field"><label>Asset No</label><input type="text" value="${esc(rawInHandEntries.length > 0 ? (rawInHandEntries[rawInHandEntries.length - 1].assetNo || "—") : "—")}" readonly /></div>
                <div class="prof-field"><label>Asset</label><div class="pl-bal-wrap"><input type="text" value="${esc(rawInHandEntries.length > 0 ? (rawInHandEntries[rawInHandEntries.length - 1].product || "—") : "—")}" readonly /><button type="button" id="assetInHandSheetArrowBtn" class="pl-arrow-btn ${inHandSheetOpen ? "active" : ""}" title="Open In-Hand Assets Sheet">&rarr;</button></div></div>
              </div>${inHandSheetHtml}` : ""}
          </div>`;
      }
      return "";
    }

    const v117Open=new Set(); let v117Batch=false; let v119SavedMenu=false;
    function v146Dept(p){return String(p.subData?.work?.department||'').trim();}
    function v253DeptNorm(p){return String(p?.subData?.work?.department||'').trim().replace(/\s+/g,' ').toLowerCase();}
    function v253IsFieldExec(p){return v253DeptNorm(p)==='field executive';}
    function v253AvailableGroups(p){return v230Periods(p).map(n=>'G'+n);}
    function v253PlanGroup(pl,d={}){const g=String(pl?.group||'').toUpperCase();if(g==='G1'||g==='G2')return g;const g1=String(d.generalCommissionOne??'').trim()||String(d.generalAllowanceOne??'').trim(),g2=String(d.generalCommissionTwo??'').trim()||String(d.generalAllowanceTwo??'').trim();return g1&&!g2?'G1':g2&&!g1?'G2':'G1';}
    function v253ConfiguredGroups(d={}){const groups=new Set();if(String(d.generalCommissionOne??'').trim()||String(d.generalAllowanceOne??'').trim())groups.add('G1');if(String(d.generalCommissionTwo??'').trim()||String(d.generalAllowanceTwo??'').trim())groups.add('G2');for(const pl of Array.isArray(d.customCommissionPlans)?d.customCommissionPlans:[])if(String(pl?.name||'').trim())groups.add(v253PlanGroup(pl,d));return [...groups];}
    function v253PeriodsFromDom(){const nodes=[...document.querySelectorAll('[data-v231-period]')];if(!nodes.length)return null;return [...new Set(nodes.filter(n=>n.checked).map(n=>Number(n.dataset.v231Period)).filter(n=>n===1||n===2))].sort();}
    function v253ResetPeriodDom(p){document.querySelectorAll('[data-v231-period]').forEach(n=>{n.checked=v230Periods(p).includes(Number(n.dataset.v231Period));});}
    function v146DeptOptions(selected='',placeholder=false){const ds=[...new Set(state.profiles.map(v146Dept).filter(d=>d&&d.toLowerCase()!=='field executive'))].sort((a,b)=>a.localeCompare(b));return (placeholder?'<option value="" disabled '+(!selected?'selected':'')+'>DEPT</option>':'')+['Field Executive','Office',...ds.filter(d=>d.toLowerCase()!=='office'),'All'].map(d=>`<option value="${esc(d)}" ${selected===d?'selected':''}>${esc(d)}</option>`).join('');}
    function v146Matches(p,d){return !d||d==='All'||v146Dept(p).toLowerCase()===d.toLowerCase();}
    function buildProfileTabHtml() {
      ensureProfileStore();
      const ui = state.profileUi;
      const q = String(ui.searchQuery || "").trim().toLowerCase();
      const deptProfiles=ui.dept146?state.profiles.filter(p=>v146Matches(p,ui.dept146)):[]; const matchingProfiles = q ? state.profiles.filter(p => String(p.name || "").toLowerCase().includes(q)) : [];
      const selectedProfile = state.profiles.find(p => p.id === ui.selectedProfileId) || null;
      const activeSubKey = selectedProfile?.status === "Closed" ? "" : (ui.activeSubKey || "");
      const activeSubObj = PROFILE_SUBHEADINGS.find(s => s.key === activeSubKey) || null;

      const dropdownHtml = (ui.dropdownOpen && q.length > 0)
        ? `<div class="prof-dropdown">
            ${matchingProfiles.length > 0
              ? matchingProfiles.map(p => `<div class="prof-dd-item" data-select-profile="${esc(p.id)}"><span>${v197Highlight(p.name,q)}</span><span class="prof-dd-sub">${esc(p.mobile || "No Mobile")}</span></div>`).join("")
              : `<div class="prof-dd-item"><span class="prof-dd-sub">No matching profile found</span></div>`}
           </div>` : "";

      const allCardsHtml = ui.allListOpen && ui.dept146 && !q
        ? `<div class="prof-all-grid">
            ${deptProfiles.map(p => `<div class="prof-mini-card" data-select-profile="${esc(p.id)}"><div class="prof-mini-name">${esc(p.name)}</div><div class="prof-mini-mob">${esc(p.mobile || "—")}</div></div>`).join("")}
           </div>` : "";

      const curProfStatus = selectedProfile ? (selectedProfile.status || "Active") : "Active";
      const isClosedProf = curProfStatus === "Closed";
      const statusColumnsHtml = selectedProfile ? `<div class="prof-status-inline-bar"><div class="prof-st-col-box is-current" style="color:${isClosedProf?'#b91c1c':curProfStatus==='Archive'?'#92400e':'#15803d'}"><span>Status: ${esc(curProfStatus)}</span></div></div>` : "";

      const selectedNameBannerHtml = selectedProfile
        ? `<div class="prof-selected-banner">
            <div>
              <div class="prof-selected-name">${esc(selectedProfile.name)}</div>
              <div class="prof-selected-meta">${esc(selectedProfile.mobile ? "Mobile: " + selectedProfile.mobile : "Profile Selected")} • Status: ${esc(curProfStatus)}${(curProfStatus === "Closed" && selectedProfile.subData?.personal?.endingDate) ? " • Ending Date: " + esc(selectedProfile.subData.personal.endingDate) : ""}</div>
            </div>
          </div>${statusColumnsHtml}` : "";

      const subtabsHtml = "";
      const subcontentHtml = selectedProfile ? `<div class="v140photo"><img id="profilePhotoPreview" alt="Profile photo" ${selectedProfile.photo?`src="${esc(selectedProfile.photo)}"`:'hidden'} style="width:110px;height:110px;object-fit:cover;border-radius:8px"><span class="v140placeholder"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2"/></svg></span><label class="v140camera" title="Choose photo" aria-label="Choose photo"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3"/></svg><input id="profilePhotoInput" type="file" accept="image/*" hidden></label><button id="profilePhotoRemove" class="v140remove" title="Remove photo" aria-label="Remove photo" type="button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="v213proofbar"><button type="button" id="v213Pin" title="Proof attachments" aria-label="Proof attachments"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.4 11.6-9.2 9.2a6 6 0 0 1-8.5-8.5l10-10a4 4 0 0 1 5.7 5.7l-10 10a2 2 0 0 1-2.8-2.8l9.2-9.2"/></svg><span>${(selectedProfile.proofs||[]).length}</span></button></div>`+`<div class="v118-save"><button type="button" id="v117Save" class="prof-save-btn">Save Profile</button></div><div class="v118-sections">`+PROFILE_SUBHEADINGS.filter(sec=>!['salary','referral','relief','assets'].includes(sec.key)||!selectedProfile.subData.work?.department||selectedProfile.subData.work.department.trim().toLowerCase()==='field executive').map(sec=>`<details class="prof-subcontent-box" data-profile-section="${sec.key}" ${v117Open.has(sec.key)?'open':''}><summary class="prof-sub-toolbar" style="cursor:pointer;font-weight:bold"><span class="v213icon">${v213Icon(sec.key)}</span>${esc(sec.label)}</summary>${renderSubheadingFieldsHtml(selectedProfile.id,sec.key,getDraftFor(selectedProfile.id,sec.key,selectedProfile.subData[sec.key]||{}))}</details>`).join('')+'</div>' : '';

      return `
        <div id="profileTabPanel" class="prof-panel">
          <div class="prof-top-bar"><button type="button" id="profNewBtn" title="Alt + N" class="prof-new-btn">+ New Profile</button></div>
          <div class="prof-search-row">
            <div id="profDeptWrap147" style="position:relative;max-width:42%;min-width:76px"><button type="button" id="profDept146" class="prof-all-btn" aria-haspopup="true" aria-expanded="false" style="width:100%;white-space:normal">${esc(ui.dept146||'DEPT')} ▾</button><div id="profDeptMenu147" hidden style="position:absolute;top:100%;left:0;z-index:1000;background:white;color:#17365d;border:1px solid #cbd5e1;border-radius:8px;min-width:160px;max-height:260px;overflow:auto;box-shadow:0 5px 16px #0002">${['Field Executive',...new Set(state.profiles.map(v146Dept).filter(d=>d&& !['field executive','all','none'].includes(d.toLowerCase()))) ,'All','None'].map(d=>`<button type="button" data-dept147="${esc(d)}" style="display:block;width:100%;text-align:left;padding:10px;background:white;color:#17365d;border:0">${esc(d)}</button>`).join('')}</div></div>
            <div class="prof-search-wrap">
              <input type="text" id="profSearchInput" class="prof-search-input" value="${esc(ui.searchQuery || "")}" placeholder="Search profile name..." autocomplete="off" />
              ${dropdownHtml}
            </div>
          </div>
          ${allCardsHtml}
          ${selectedNameBannerHtml}
          ${isClosedProf ? "" : subtabsHtml}
          ${isClosedProf ? "" : subcontentHtml}${!selectedProfile&&v119SavedMenu?`<div class="v118-sections">${PROFILE_SUBHEADINGS.map(sec=>`<button type="button" class="prof-subcontent-box" data-v119-new="${sec.key}">${esc(sec.label)}</button>`).join('')}</div>`:''}
        </div>`;
    }

    function bindProfileTabEvents() {
      v85BindProfile(); v111Collection();
      document.querySelectorAll('[data-v119-new]').forEach(b=>b.onclick=()=>{const key=b.dataset.v119New;createNewProfile();v117Open.add(key);renderView();});
      const sections=[...document.querySelectorAll('[data-profile-section]')];
      function sync119(){const active=sections.find(d=>v117Open.has(d.dataset.profileSection));if(active?.dataset.profileSection!=='collection'){const p=state.profiles.find(x=>x.id===state.profileUi.selectedProfileId);if(p)v253ResetPeriodDom(p);}for(const d of sections){d.open=d===active;d.hidden=!!active&&d!==active;}const grid=document.querySelector('.v118-sections');if(grid)grid.classList.toggle('v119-single',!!active);if(active)requestAnimationFrame(()=>{if(!active.contains(document.activeElement)||!document.activeElement.matches("input,select,textarea,button"))v121Focus(active);});}
      sections.forEach(d=>d.querySelector('summary').addEventListener('click',e=>{e.preventDefault();const was=v117Open.has(d.dataset.profileSection);v117Open.clear();if(!was)v117Open.add(d.dataset.profileSection);sync119();}));sync119();
      document.getElementById("v117Save")?.addEventListener("click",v117Save);

      ensureProfileStore();
      const ui = state.profileUi;

      const qr=document.getElementById('qr108');if(qr){qr.oninput=()=>{const p=state.profiles.find(p=>p.id===ui.selectedProfileId);if(p)p.qrDetails=qr.value;};document.getElementById('v117Copy').onclick=async()=>{try{await navigator.clipboard.writeText(qr.value);}catch(e){qr.select();document.execCommand('copy');}};}
      if(document.getElementById('v252VerifyTick')&&ui.selectedProfileId)v252BindBankVerification(ui.selectedProfileId);
      const photoProfile=state.profiles.find(p=>p.id===ui.selectedProfileId);
      const photoInput=document.getElementById('profilePhotoInput');
      if(photoInput&&photoProfile) photoInput.onchange=()=>{const f=photoInput.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),scale=Math.min(1,480/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);photoProfile.photo=c.toDataURL('image/jpeg',0.8);saveState();renderView();};img.onerror=()=>showToast('Invalid image');img.src=reader.result;};reader.onerror=()=>showToast("Unable to read photo");reader.readAsDataURL(f);};
      const removePhoto=document.getElementById('profilePhotoRemove');if(removePhoto&&photoProfile)removePhoto.onclick=()=>{delete photoProfile.photo;saveState();renderView();};
      document.getElementById("profNewBtn")?.addEventListener("click", () => createNewProfile());
      document.getElementById("profAllBtn")?.addEventListener("click", () => {
        ui.allListOpen = !ui.allListOpen;
        ui.dropdownOpen = false;
        ui.refDropdownOpen = false;
        renderView();
      });

      const dept146=document.getElementById('profDept146'), menu147=document.getElementById('profDeptMenu147'), wrap147=document.getElementById('profDeptWrap147');if(dept146&&menu147){const close=()=>{menu147.hidden=true;dept146.setAttribute('aria-expanded','false');};dept146.onclick=()=>{menu147.hidden=!menu147.hidden;dept146.setAttribute('aria-expanded',String(!menu147.hidden));};menu147.onclick=e=>{const item=e.target.closest('[data-dept147]');if(!item)return;close();ui.dept146=item.dataset.dept147==='None'?'':item.dataset.dept147;ui.searchQuery='';ui.selectedProfileId=null;ui.allListOpen=!!ui.dept146;ui.dropdownOpen=false;v117Open.clear();renderView();};if(window.v147Outside)document.removeEventListener('pointerdown',window.v147Outside,true);window.v147Outside=e=>{if(!wrap147.contains(e.target))close();};document.addEventListener('pointerdown',window.v147Outside,true);wrap147.addEventListener('keydown',e=>{if(e.key==='Escape'){close();dept146.focus();}});}
      const searchInp = document.getElementById("profSearchInput");
      if (searchInp) {
        searchInp.addEventListener("input", e => {
          ui.searchQuery = e.target.value;
          ui.dropdownOpen = ui.searchQuery.trim().length > 0;
          ui.allListOpen = !ui.dropdownOpen && !!ui.dept146;
          if(!ui.dropdownOpen){ui.selectedProfileId=null;v117Open.clear();}
          ui.refDropdownOpen = false;
          renderView();
          const reInp = document.getElementById("profSearchInput");
          if (reInp) {
            reInp.focus();
            const len = reInp.value.length;
            reInp.setSelectionRange(len, len);
          }
        });
      }

      document.querySelectorAll("[data-select-profile]").forEach(el => {
        el.addEventListener("click", () => {
          const pid = el.getAttribute("data-select-profile");
          const prof = state.profiles.find(p => p.id === pid);
          if (!prof) return;
          v117Open.clear();
          ui.selectedProfileId = prof.id;
          ui.searchQuery = prof.name;
          ui.dropdownOpen = false;
          ui.allListOpen = false;
          ui.refDropdownOpen = false;
          renderView();
        });
      });

      document.querySelectorAll("[data-prof-subtab]").forEach(btn => {
        btn.addEventListener("click", () => {
          const nextKey = btn.getAttribute("data-prof-subtab");
          ui.activeSubKey = ui.activeSubKey === nextKey ? "" : nextKey;
          if(ui.activeSubKey === "personal") ui.piOpenSections = {profile_info:true};
          ui.refDropdownOpen = false;
          ui.shareMenuKey = "";
          renderView();
        });
      });

      if (state.profiles.find(p=>p.id===ui.selectedProfileId)?.status === "Closed") return;
      if (ui.selectedProfileId) {
        const prof = state.profiles.find(p => p.id === ui.selectedProfileId);
        const draft = getDraftFor(prof.id, "personal", prof.subData.personal);

        document.querySelectorAll("[data-pi-stop-toggle]").forEach(el => el.addEventListener("click", e => e.stopPropagation()));
        document.querySelectorAll("[data-pi-toggle-sec]").forEach(headEl => {
          headEl.addEventListener("click", () => {
            const secKey = headEl.getAttribute("data-pi-toggle-sec");
            ui.piOpenSections = ui.piOpenSections[secKey] ? {} : {[secKey]:true};
            renderView();
          });
        });

        document.querySelectorAll("[data-pi-field]").forEach(fieldEl => {
          const fKey = fieldEl.getAttribute("data-pi-field");
          if (fKey === "referredByName") {
            fieldEl.addEventListener("input", e => {
              draft.referredByName = e.target.value;
              draft.referredById = "";
              ui.refDropdownOpen = String(e.target.value || "").trim().length > 0;
              renderView();
              const reRef = document.getElementById("piReferredByInput");
              if (reRef) {
                reRef.focus();
                const len = reRef.value.length;
                reRef.setSelectionRange(len, len);
              }
            });
            return;
          }
          const handler = () => {
            draft[fKey] = fieldEl.value;
            if (draft.sameAsPersonal && ["houseName", "mobile", "place", "localBodyType", "localBodyName", "landmark", "pincode", "district", "state", "country"].includes(fKey)) {
              applySameAsPersonalToDraft(draft);
            }
          };
          fieldEl.addEventListener("input", handler);
          fieldEl.addEventListener("change", handler);
        });

        document.querySelectorAll("[data-pi-lb-type]").forEach(chk => {
          chk.addEventListener("change", () => {
            const prefix = chk.getAttribute("data-pi-lb-type");
            const val = chk.checked ? chk.value : "";
            if (prefix === "personal") {
              draft.localBodyType = val;
              if (!val) draft.localBodyName = "";
            } else {
              draft.fatherLocalBodyType = val;
              if (!val) draft.fatherLocalBodyName = "";
            }
            const chosen = chk.value;
            renderView();
            v122RestoreType("data-pi-lb-type", prefix, chosen);
          });
        });

        document.getElementById("piSameAsPersonalChk")?.addEventListener("change", e => {
          draft.sameAsPersonal = e.target.checked;
          if (draft.sameAsPersonal) applySameAsPersonalToDraft(draft);
          renderView();
        });

        document.querySelectorAll("[data-pick-referrer-id]").forEach(item => {
          item.addEventListener("click", () => {
            draft.referredById = item.getAttribute("data-pick-referrer-id") || "";
            draft.referredByName = item.getAttribute("data-pick-referrer-name") || "";
            if (!draft.referredByDate) draft.referredByDate = draft.joiningDate || todayFormatted();
            ui.refDropdownOpen = false;
            renderView();
          });
        });
      }
      if (ui.selectedProfileId) {
        const prof = state.profiles.find(p => p.id === ui.selectedProfileId);
        const draft = getDraftFor(prof.id, "work", prof.subData.work);

        document.querySelectorAll("[data-wk-toggle-sec]").forEach(headEl => {
          headEl.addEventListener("click", () => {
            const secKey = headEl.getAttribute("data-wk-toggle-sec");
            ui.workOpenSections[secKey] = !ui.workOpenSections[secKey];
            if (secKey === "department" && !ui.workOpenSections[secKey]) ui.workDeptOptionOpen = false;
            renderView();
          });
        });

        const deptInp = document.getElementById("wkDepartmentInput");
        if (deptInp) {
          deptInp.addEventListener("click", () => { v156Dept(deptInp,false); });
          deptInp.addEventListener("input", e => { draft.department = e.target.value; });
        }

        document.getElementById("wkPickOfficeBtn")?.addEventListener("click",()=>{draft.department="Office";ui.workDeptOptionOpen=false;renderView();});
        document.getElementById("wkPickFieldExecBtn")?.addEventListener("click", () => {
          draft.department = "FIELD EXECUTIVE";
          ui.workDeptOptionOpen = false;
          renderView();
        });

        document.querySelectorAll("[data-wk-field]").forEach(fieldEl => {
          const fKey = fieldEl.getAttribute("data-wk-field");
          if (fKey === "department") return;
          fieldEl.addEventListener("input", () => { draft[fKey] = fieldEl.value; });
        });

        document.querySelectorAll("[data-wk-lb-type]").forEach(chk => {
          chk.addEventListener("change", () => {
            draft.workLocalBodyType = chk.checked ? chk.value : "";
            const chosen = chk.value;
            renderView();
            v122RestoreType("data-wk-lb-type", "1", chosen);
          });
        });
      }
      if (ui.selectedProfileId) {
        const prof = state.profiles.find(p => p.id === ui.selectedProfileId);
        const draft = getDraftFor(prof.id, "salary", prof.subData.salary);
        if (!Array.isArray(draft.customCommissionPlans)) draft.customCommissionPlans = [];

        document.querySelectorAll("[data-sal-field]").forEach(fieldEl => {
          const fKey = fieldEl.getAttribute("data-sal-field");
          fieldEl.addEventListener("input", () => { draft[fKey] = fieldEl.value; });
        });

        document.querySelectorAll("[data-sal-plan-idx]").forEach(inpEl => {
          const idx = Number(inpEl.getAttribute("data-sal-plan-idx"));
          const prop = inpEl.getAttribute("data-sal-plan-prop");
          const apply=() => {
            if (!draft.customCommissionPlans[idx]) draft.customCommissionPlans[idx] = { name: "", percent: "", group: "G1" };
            draft.customCommissionPlans[idx][prop] = inpEl.value;
          };
          inpEl.addEventListener("input", apply);
          inpEl.addEventListener("change", apply);
        });

        document.getElementById("salAddPlanBtn")?.addEventListener("click", () => {
          const groups=v253AvailableGroups(prof);
          draft.customCommissionPlans.push({ name: "", percent: "", group: groups[0]||"G1" });
          renderView();
          const idx=draft.customCommissionPlans.length-1; requestAnimationFrame(()=>document.querySelector(`[data-sal-plan-idx="${idx}"][data-sal-plan-prop="name"]`)?.focus());
        });

        document.querySelectorAll("[data-sal-remove-plan]").forEach(remBtn => {
          remBtn.addEventListener("click", () => {
            if(!confirm("Remove this Special Commission?"))return;
            draft.customCommissionPlans.splice(Number(remBtn.getAttribute("data-sal-remove-plan")), 1);
            renderView();
          });
        });
      }
      if (ui.selectedProfileId) {
        const prof = state.profiles.find(p => p.id === ui.selectedProfileId);
        const draft = getDraftFor(prof.id, "partner_ledger", prof.subData.partner_ledger);

        document.querySelectorAll("[data-pl-field]").forEach(fieldEl => {
          const fKey = fieldEl.getAttribute("data-pl-field");
          fieldEl.addEventListener("input", () => { draft[fKey] = fieldEl.value; });
        });

        document.getElementById("plSheetArrowBtn")?.addEventListener("click", () => {
          ui.plSheetOpen = !ui.plSheetOpen;
          renderView();
        });

        const fromInp = document.getElementById("plFromDateInp");
        if (fromInp) {
          fromInp.addEventListener("input", e => {
            ui.plFromDate = e.target.value;
            renderView();
            const reFrom = document.getElementById("plFromDateInp");
            if (reFrom) { reFrom.focus(); reFrom.setSelectionRange(reFrom.value.length, reFrom.value.length); }
          });
        }
        const toInp = document.getElementById("plToDateInp");
        if (toInp) {
          toInp.addEventListener("input", e => {
            ui.plToDate = e.target.value;
            renderView();
            const reTo = document.getElementById("plToDateInp");
            if (reTo) { reTo.focus(); reTo.setSelectionRange(reTo.value.length, reTo.value.length); }
          });
        }
        document.getElementById("plShowAllBtn")?.addEventListener("click", () => {
          ui.plShowAll = !ui.plShowAll;
          if (!ui.plShowAll) {
            ui.plFromDate = "";
            ui.plToDate = "";
          }
          renderView();
        });

        if (ui.plSheetOpen) {
          const allEnts = Array.isArray(draft.entries) ? draft.entries : [];
          const hasDt = Boolean(String(ui.plFromDate || "").trim() || String(ui.plToDate || "").trim());
          const rowsToBind = (ui.plShowAll || hasDt)
            ? filterByDateRange(allEnts, ui.plFromDate, ui.plToDate)
            : (allEnts.length > 0 ? [allEnts[allEnts.length - 1]] : [{ date: draft.date || todayFormatted(), advance: draft.advance || "0", balance: draft.balance || "0" }]);
          bindSheetActionEvents("partner_ledger", `${prof.name} — Partner Ledger Sheet`, ["Date", "Advance", "Balance", "Note"], rowsToBind.map(en => [en.date || "—", en.advance || "0", en.balance ?? en.advanceBalance ?? "0", en.note || ""]));
        }
      }
      if (ui.selectedProfileId) {
        const prof = state.profiles.find(p => p.id === ui.selectedProfileId);
        const draft = getDraftFor(prof.id, "relief", prof.subData.relief);

        document.querySelectorAll("[data-rlf-field]").forEach(fieldEl => {
          const fKey = fieldEl.getAttribute("data-rlf-field");
          fieldEl.addEventListener("input", () => { draft[fKey] = fieldEl.value; });
        });

        document.getElementById("reliefSheetArrowBtn")?.addEventListener("click", () => {
          ui.reliefSheetOpen = !ui.reliefSheetOpen;
          renderView();
        });

        const rFrom = document.getElementById("reliefFromDateInp");
        if (rFrom) {
          rFrom.addEventListener("input", e => {
            ui.reliefFromDate = e.target.value;
            renderView();
            const re = document.getElementById("reliefFromDateInp");
            if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
          });
        }
        const rTo = document.getElementById("reliefToDateInp");
        if (rTo) {
          rTo.addEventListener("input", e => {
            ui.reliefToDate = e.target.value;
            renderView();
            const re = document.getElementById("reliefToDateInp");
            if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
          });
        }
        document.getElementById("reliefClearFilterBtn")?.addEventListener("click", () => {
          ui.reliefFromDate = "";
          ui.reliefToDate = "";
          renderView();
        });

        if (ui.reliefSheetOpen) {
          const filtered = filterByDateRange(Array.isArray(draft.entries) ? draft.entries : [], ui.reliefFromDate, ui.reliefToDate);
          bindSheetActionEvents("relief", `${prof.name} — Relief Sheet`, ["Date", "Given Amount", "Given Product", "Note"], filtered.map(en => [en.date || "—", en.givenAmount || "—", en.givenProduct || "—", en.notes || "—"]));
        }
      }
      if (ui.selectedProfileId) {
        const prof = state.profiles.find(p => p.id === ui.selectedProfileId);
        const draft = getDraftFor(prof.id, "assets", prof.subData.assets);

        document.querySelectorAll("[data-ast-toggle-sub]").forEach(headEl => {
          headEl.addEventListener("click", () => {
            const sec = headEl.getAttribute("data-ast-toggle-sub");
            if (sec === "given") { ui.assetGivenOpen = !ui.assetGivenOpen; if (!ui.assetGivenOpen) ui.assetSheetOpen = false; }
            else if (sec === "returned") { ui.assetReturnOpen = !ui.assetReturnOpen; if (!ui.assetReturnOpen) ui.assetReturnSheetOpen = false; }
            else if (sec === "in_hand") { ui.assetInHandOpen = !ui.assetInHandOpen; if (!ui.assetInHandOpen) ui.assetInHandSheetOpen = false; }
            renderView();
          });
        });

        document.querySelectorAll("[data-ast-field]").forEach(fieldEl => {
          const fKey = fieldEl.getAttribute("data-ast-field");
          fieldEl.addEventListener("input", () => { draft[fKey] = fieldEl.value; });
        });

        document.getElementById("assetSheetArrowBtn")?.addEventListener("click", () => { ui.assetSheetOpen = !ui.assetSheetOpen; renderView(); });
        document.getElementById("assetReturnSheetArrowBtn")?.addEventListener("click", () => { ui.assetReturnSheetOpen = !ui.assetReturnSheetOpen; renderView(); });
        document.getElementById("assetInHandSheetArrowBtn")?.addEventListener("click", () => { ui.assetInHandSheetOpen = !ui.assetInHandSheetOpen; renderView(); });

        document.querySelectorAll('[data-profile-section="assets"] [data-toggle-sheet-expand]').forEach(btn => {
          btn.addEventListener("click", () => {
            const sKey = btn.getAttribute("data-toggle-sheet-expand");
            ui.sheetExpandedMap[sKey] = !ui.sheetExpandedMap[sKey];
            renderView();
          });
        });

        document.querySelectorAll('[data-asset-filter="from"]').forEach(inpEl => {
          inpEl.addEventListener("input", e => {
            ui.assetFromDate = e.target.value;
            renderView();
            const re = document.querySelector('[data-asset-filter="from"]');
            if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
          });
        });
        document.querySelectorAll('[data-asset-filter="to"]').forEach(inpEl => {
          inpEl.addEventListener("input", e => {
            ui.assetToDate = e.target.value;
            renderView();
            const re = document.querySelector('[data-asset-filter="to"]');
            if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
          });
        });
        document.querySelectorAll("[data-asset-clear]").forEach(btn => {
          btn.addEventListener("click", () => { ui.assetFromDate = ""; ui.assetToDate = ""; renderView(); });
        });

        if (ui.assetSheetOpen) {
          const filteredAssets = filterByDateRange(Array.isArray(draft.entries) ? draft.entries : [], ui.assetFromDate, ui.assetToDate);
          bindSheetActionEvents("assets_given", `${prof.name} — Given Assets Sheet`, ["Date", "Asset No", "Asset"], filteredAssets.map(en => [en.date || "—", en.assetNo || "—", en.product || "—"]));
        }
        if (ui.assetReturnSheetOpen) {
          const filteredReturns = filterByDateRange(Array.isArray(draft.returnEntries) ? draft.returnEntries : [], ui.assetFromDate, ui.assetToDate);
          bindSheetActionEvents("assets_return", `${prof.name} — Returned Assets Sheet`, ["Return Date", "Asset No", "Asset", "Return Reason"], filteredReturns.map(en => [en.date || "—", en.assetNo || "—", en.product || "—", en.reason || "—"]));
        }
        if (ui.assetInHandSheetOpen) {
          const rawGiven = Array.isArray(draft.entries) ? draft.entries : [];
          const rawReturns = Array.isArray(draft.returnEntries) ? draft.returnEntries : [];
          const retSet = new Set(rawReturns.map(r => String(r.assetNo || "").trim().toLowerCase()).filter(Boolean));
          const rawInHand = rawGiven.filter(g => {
            const code = String(g.assetNo || "").trim().toLowerCase();
            return !code || !retSet.has(code);
          });
          const filteredInHand = filterByDateRange(rawInHand, ui.assetFromDate, ui.assetToDate);
          bindSheetActionEvents("assets_in_hand", `${prof.name} — In-Hand Assets Sheet`, ["Date", "Asset No", "Asset"], filteredInHand.map(en => [en.date || "—", en.assetNo || "—", en.product || "—"]));
        }
      } else if (ui.selectedProfileId && ui.activeSubKey) {
        document.querySelectorAll("[data-sub-field]").forEach(fieldEl => {
          const fKey = fieldEl.getAttribute("data-sub-field");
          fieldEl.addEventListener("input", () => setDraftField(ui.selectedProfileId, ui.activeSubKey, fKey, fieldEl.value));
        });
      }

      document.querySelectorAll("[data-save-subtab]").forEach(saveBtn => {
        saveBtn.addEventListener("click", () => {
          const sKey = saveBtn.getAttribute("data-save-subtab");
          if (!ui.selectedProfileId) return;
          saveSubheadingProfile(ui.selectedProfileId, sKey);
        });
      });
    }

    function renderOverview() {
      const boxesHtml = v209Overview ? buildOverviewBoxesHtml() : "";
      document.getElementById("appRoot").innerHTML = boxesHtml;
      bindOverviewBoxEvents();
      queueMicrotask(()=>{if(typeof v153Live === "function") v153Live();});
    }



    /* ==================== STATUS TAB ==================== */
    function v111StatusGroups(){const q=(state.statusUi.searchQuery||'').toLowerCase();const ps=state.profiles.filter(p=>[p.name,p.mobile].some(v=>String(v||'').toLowerCase().includes(q)));return {Active:ps.filter(p=>p.status!=='Archive'),Archive:ps.filter(p=>p.status==='Archive'&&!p.reactivatedTo),Reactive:ps.filter(p=>p.status!=='Archive'&&p.reactivatedFrom)};}
    function getStatusTabExportData(){const mode=state.statusUi.filterMode||'Active',g=v111StatusGroups(),keys=mode==='All'?Object.keys(g):[mode];return {title:'Profile Status — '+mode,headers:['Status','Profile Name','Mobile'],rows:keys.flatMap(k=>(g[k]||[]).map(p=>[k,p.name,p.mobile]))};}
    function buildStatusTabHtml(){const ui=state.statusUi,g=v111StatusGroups(),mode=ui.filterMode||'Active',keys=mode==='All'?Object.keys(g):[mode];return `<div class="prof-panel"><button id="stsMainSubBtn">Status</button>${ui.mainSub==='status'?`<div>${['Active','Archive','Reactive','All'].map(k=>`<button data-sts-mode="${k}">${k}</button>`).join('')}</div><input id="stsSearchInp" placeholder="Search Profile Name" value="${esc(ui.searchQuery||'')}">${renderSheetActionToolbar('status_sheet')}${keys.map(k=>`<h3>${k}</h3>${(g[k]||[]).map(p=>`<div class="card"><button data-v111-open="${esc(p.id)}">${esc(p.name)} — ${esc(p.mobile||'')}</button> ${k==='Reactive'?'':p.status==='Archive'?(p.reactivatedTo?'Reactivated':`<button data-v103-profile="${esc(p.id)}" data-v103-status="Active">Active</button>`):`<button data-v103-profile="${esc(p.id)}" data-v103-status="Archive">Archive</button>`}</div>`).join('')}`).join('')}`:''}</div>`;}

    function bindStatusTabEvents(){const ui=state.statusUi;document.getElementById('stsMainSubBtn').onclick=()=>{ui.mainSub=ui.mainSub==='status'?'':'status';renderView()};document.querySelectorAll('[data-sts-mode]').forEach(b=>b.onclick=()=>{ui.filterMode=b.dataset.stsMode;renderView()});document.querySelectorAll('[data-v103-profile]').forEach(b=>b.onclick=()=>setProfileStatusAction(b.dataset.v103Profile,b.dataset.v103Status));document.querySelectorAll('[data-v111-open]').forEach(b=>b.onclick=()=>{state.activeTab='Profile';state.profileUi.selectedProfileId=b.dataset.v111Open;state.profileUi.activeSubKey='personal';renderView()});const q=document.getElementById('stsSearchInp');if(q)q.onchange=()=>{ui.searchQuery=q.value;renderView()};const e=getStatusTabExportData();bindSheetActionEvents('status_sheet',e.title,e.headers,e.rows);}

    function addVoucherEntry() {
      ensureProfileStore();
      const vUi = state.voucherUi;
      const dtVal = todayFormatted();
      vUi.date = dtVal;

      const descVal = String(vUi.description || "").trim();
      const amtNum = parseNumericAmount(vUi.amount);

      if (!String(vUi.amount ?? "").trim() || amtNum <= 0) {
        showToast("Enter a valid Voucher amount.");
        return;
      }

      const curCash = Number(state.inHandCash) || 0;
      const curVoucher = Number(state.inHandVoucher) || 0;

      if (!Number.isFinite(amtNum) || amtNum > curCash) { showToast("Insufficient In Hand Cash."); return; }
      state.inHandCash = curCash - amtNum;
      state.inHandVoucher = curVoucher + amtNum;
      

      state.vouchers.push({
        id: "VCH_" + Date.now(),
        date: dtVal,
        description: descVal,
        amount: amtNum,
        inHandCashAfter: state.inHandCash,
        inHandVoucherAfter: state.inHandVoucher
      });

      vUi.description = "";
      vUi.amount = "";
      saveState();
      showToast(`Voucher added (${dtVal}): ${money(amtNum)}. In-Hand Cash: ${money(state.inHandCash)}, In-Hand Voucher: ${money(state.inHandVoucher)}.`);
      renderView();
    }

    function buildVoucherTabHtml() {
      ensureProfileStore();
      const vUi = state.voucherUi;
      const isVoucherSub = vUi.mainSub === "voucher";
      const autoDt = todayFormatted();

      const voucherBodyHtml = `
        <div class="prof-subcontent-box">
          <div class="vch-form-row">
            <div class="prof-field">
              <label>Date</label>
              <input type="text" id="vchDateInp" value="${esc(autoDt)}" readonly />
            </div>
            <div class="prof-field">
              <label>Description</label>
              <input
                type="text"
                id="vchDescInp"
                class="vch-desc-input"
                value="${esc(vUi.description || "")}"
                placeholder="Enter voucher description..."
                autocomplete="off"
              />
            </div>
            <div class="prof-field">
              <label>Amount</label>
              <input
                type="text"
                id="vchAmountInp"
                value="${esc(vUi.amount || "")}"
                placeholder="Enter amount..."
                autocomplete="off"
              />
            </div>
            <button type="button" id="vchAddPaymentBtn" class="vch-add-btn">Add Payment</button>
          </div>
        </div>`;

      return `
        <div id="voucherTabPanel" class="prof-panel vch-panel">
          <div class="prof-subtabs-bar" style="margin-top:0;">
            <button type="button" class="vch-subtab-btn ${isVoucherSub ? "active" : ""}" id="vchMainSubBtn">Voucher</button>
          </div>
          ${isVoucherSub ? voucherBodyHtml : ""}
        </div>`;
    }

    function bindVoucherTabEvents() {
      ensureProfileStore();
      const vUi = state.voucherUi;

      document.getElementById("vchMainSubBtn")?.addEventListener("click", () => {
        vUi.mainSub = vUi.mainSub === "voucher" ? "" : "voucher";
        saveState();
        renderView();
      });

      const descEl = document.getElementById("vchDescInp");
      if (descEl) {
        descEl.addEventListener("input", e => {
          vUi.description = e.target.value;
        });
      }

      const amtEl = document.getElementById("vchAmountInp");
      if (amtEl) {
        amtEl.addEventListener("input", e => {
          vUi.amount = e.target.value;
        });
      }

      document.getElementById("vchAddPaymentBtn")?.addEventListener("click", () => {
        addVoucherEntry();
      });
    }


    /* ==================== CASH BOOK TAB ==================== */
    function getAutoCashBookEntries() {
      ensureProfileStore();
      const rows = [];

      // 1. Summary Bills (Bill No, Profile Name, Income = Bill Total Amount, Commission, Allowance)
      (state.summaryBills || []).forEach((sb, idx) => {
        rows.push({
          id: sb.id || `SB_ROW_${idx}`,
          date: String(sb.date || todayFormatted()).trim() || todayFormatted(),
          billNo: String(sb.billNo ?? (idx + 1)).trim() || String(idx + 1),
          profileName: String(sb.profileName || "").trim() || "—",
          income: parseNumericAmount(sb.income ?? sb.totalAmount ?? 0),
          commission: parseNumericAmount(sb.commission ?? 0),
          allowance: parseNumericAmount(sb.allowance ?? 0)
        });
      });

      // 2. Any bills added via Bill tab if present
      (state.bills || []).forEach((b, idx) => {
        if (!b || typeof b !== "object") return;
        const pName = String(b.profileName || b.name || "").trim();
        if (!pName) return;
        const alreadyInSb = rows.some(r =>
          String(r.billNo) === String(b.billNo ?? "") &&
          String(r.profileName).toLowerCase() === pName.toLowerCase() &&
          String(r.date) === String(b.date || "")
        );
        if (v101Type(b) === "Non Field") {
          const existing = rows.find(r => String(r.billNo) === String(b.billNo ?? "") && String(r.profileName).toLowerCase() === pName.toLowerCase() && String(r.date) === String(b.date || ""));
          const entry = {id:b.id || `BILL_ROW_${idx}`,date:String(b.date || todayFormatted()),billNo:String(b.billNo || (rows.length+1)),profileName:pName,income:parseNumericAmount(b.summary?.total ?? b.totalAmount ?? b.income ?? 0),commission:0,allowance:0};
          if(existing) Object.assign(existing,entry); else rows.push(entry);
          return;
        }
        if (alreadyInSb) { const existing=rows.find(r=>String(r.billNo)===String(b.billNo??"")&&String(r.profileName).toLowerCase()===pName.toLowerCase()&&String(r.date)===String(b.date||"")); if(existing){existing.commission=parseNumericAmount(b.summary?.commission??b.commission??existing.commission);existing.allowance=parseNumericAmount(b.summary?.allowance??b.allowance??existing.allowance);} }
        if (!alreadyInSb) {
          rows.push({
            id: b.id || `BILL_ROW_${idx}`,
            date: String(b.date || todayFormatted()).trim() || todayFormatted(),
            billNo: String(b.billNo || (rows.length + 1)),
            profileName: pName,
            income: parseNumericAmount(b.totalAmount ?? b.income ?? b.amount ?? 0),
            commission: parseNumericAmount(b.summary?.commission ?? b.commission ?? 0),
            allowance: parseNumericAmount(b.summary?.allowance ?? b.allowance ?? 0)
          });
        }
      });

      return rows;
    }

    function getCashBookViewData() {
      ensureProfileStore();
      const cbUi = state.cashBookUi;
      const fromDt = String(cbUi.fromDate || "").trim();
      const toDt = String(cbUi.toDate || "").trim();
      const hasRangeFilter = Boolean(fromDt || toDt);
      const allEntries = getAutoCashBookEntries();

      const targetEntries = hasRangeFilter
        ? filterByDateRange(allEntries, fromDt, toDt)
        : allEntries.filter(r => String(r.date || "").trim() === todayFormatted());

      // Group entries by Date in order
      const groupsMap = new Map();
      targetEntries.forEach(r => {
        const dtKey = String(r.date || todayFormatted()).trim() || todayFormatted();
        if (!groupsMap.has(dtKey)) {
          groupsMap.set(dtKey, {
            date: dtKey,
            items: [],
            incomeTotal: 0,
            commissionTotal: 0,
            allowanceTotal: 0
          });
        }
        const g = groupsMap.get(dtKey);
        g.items.push(r);
        g.incomeTotal += Number(r.income) || 0;
        g.commissionTotal += Number(r.commission) || 0;
        g.allowanceTotal += Number(r.allowance) || 0;
      });

      const groups = Array.from(groupsMap.values());
      const overallIncome = groups.reduce((acc, g) => acc + g.incomeTotal, 0);
      const overallCommission = groups.reduce((acc, g) => acc + g.commissionTotal, 0);
      const overallAllowance = groups.reduce((acc, g) => acc + g.allowanceTotal, 0);

      const exportHeaders = ["Date", "Bill No", "Profile Name", "Income", "Commission", "Allowance"];
      const exportRows = [];
      groups.forEach(g => {
        g.items.forEach(r => {
          exportRows.push([
            r.date,
            r.billNo,
            r.profileName,
            money(r.income),
            money(r.commission),
            money(r.allowance)
          ]);
        });
        exportRows.push([
          g.date,
          "",
          "Total Amount",
          money(g.incomeTotal),
          money(g.commissionTotal),
          money(g.allowanceTotal)
        ]);
      });

      if (hasRangeFilter && groups.length > 0) {
        exportRows.push([
          "Overall Total",
          "",
          "",
          money(overallIncome),
          money(overallCommission),
          money(overallAllowance)
        ]);
      }

      const sheetTitle = hasRangeFilter
        ? `Day Book (${fromDt || "Start"} - ${toDt || "End"})`
        : `Day Book (${todayFormatted()})`;

      return {
        fromDt,
        toDt,
        hasRangeFilter,
        groups,
        overallIncome,
        overallCommission,
        overallAllowance,
        exportHeaders,
        exportRows,
        sheetTitle
      };
    }

    function buildCashBookTabHtml() {
      ensureProfileStore();
      const cbUi = state.cashBookUi;
      const isCashBookSub = cbUi.mainSub === "cash_book";
      const viewData = getCashBookViewData();
      const { fromDt, toDt, hasRangeFilter, groups, overallIncome, overallCommission, overallAllowance, exportHeaders, exportRows, sheetTitle } = viewData;

      const bodyRowsList = [];
      groups.forEach(g => {
        g.items.forEach((row, idx) => {
          const isLastItemInGroup = idx === g.items.length - 1;
          bodyRowsList.push(`
            <tr class="${isLastItemInGroup ? "cb-date-group-end" : "cb-row-same-date"}">
              <td>${esc(row.date)}</td>
              <td>${esc(row.billNo)}</td>
              <td>${esc(row.profileName)}</td>
              <td>${esc(money(row.income))}</td>
              <td>${esc(money(row.commission))}</td>
              <td>${esc(money(row.allowance))}</td>
            </tr>`);
        });

        bodyRowsList.push(`
          <tr class="cb-date-total-row">
            <td>${esc(g.date)}</td>
            <td></td>
            <td>Total Amount</td>
            <td>${esc(money(g.incomeTotal))}</td>
            <td>${esc(money(g.commissionTotal))}</td>
            <td>${esc(money(g.allowanceTotal))}</td>
          </tr>`);
      });

      if (hasRangeFilter && groups.length > 0) {
        bodyRowsList.push(`
          <tr class="cb-grand-total-row">
            <td>Total</td>
            <td></td>
            <td></td>
            <td>${esc(money(overallIncome))}</td>
            <td>${esc(money(overallCommission))}</td>
            <td>${esc(money(overallAllowance))}</td>
          </tr>`);
      }

      const tableRowsHtml = bodyRowsList.length > 0
        ? bodyRowsList.join("")
        : `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:14px;">No automatic bill entries found for the selected date.</td></tr>`;

      const cashBookBodyHtml = `
        <div class="prof-subcontent-box">
          <div class="cb-hint-bar">
            <span class="prof-sub-title">${hasRangeFilter ? "Day Book (Filtered Date Range)" : `Day Book (${esc(todayFormatted())})`}</span>
            <span class="cb-auto-badge">Automatic Ledger • Date Wise Total</span>
          </div>

          ${renderSheetActionToolbar("cash_book_sheet", sheetTitle, exportHeaders, exportRows)}

          <div class="pl-filter-bar">
            <div class="prof-field">
              <label>From Date</label>
              <input type="text" id="cbFromDateInp" value="${esc(fromDt)}" placeholder="From date (DD/MM/YYYY)..." />
            </div>
            <div class="prof-field">
              <label>To Date</label>
              <div class="pl-bal-wrap">
                <input type="text" id="cbToDateInp" value="${esc(toDt)}" placeholder="To date (DD/MM/YYYY)..." />
                <button type="button" id="cbFilterResetBtn" class="prof-all-btn ${!hasRangeFilter ? "active" : ""}">Today</button>
              </div>
            </div>
          </div>

          <div class="cb-table-wrap">
            <table class="cb-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Bill No</th>
                  <th>Profile Name</th>
                  <th>Income</th>
                  <th>Commission</th>
                  <th>Allowance</th>
                </tr>
              </thead>
              <tbody>
                ${tableRowsHtml}
              </tbody>
            </table>
          </div>
        </div>`;

      return `
        <div id="cashBookTabPanel" class="prof-panel cb-panel">
          <div class="prof-subtabs-bar" style="margin-top:0;">
            <button type="button" class="cb-subtab-btn ${isCashBookSub ? "active" : ""}" id="cbMainSubBtn">Day Book</button>
          </div>
          ${isCashBookSub ? cashBookBodyHtml : ""}
        </div>`;
    }

    function bindCashBookTabEvents() {
      ensureProfileStore();
      const cbUi = state.cashBookUi;
      document.getElementById("cbMainSubBtn")?.addEventListener("click", () => {
        cbUi.mainSub = cbUi.mainSub === "cash_book" ? "" : "cash_book";
        saveState();
        renderView();
      });

      const fromInp = document.getElementById("cbFromDateInp");
      if (fromInp) {
        fromInp.addEventListener("input", e => {
          cbUi.fromDate = e.target.value;
          saveState();
          renderView();
          const re = document.getElementById("cbFromDateInp");
          if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
        });
      }

      const toInp = document.getElementById("cbToDateInp");
      if (toInp) {
        toInp.addEventListener("input", e => {
          cbUi.toDate = e.target.value;
          saveState();
          renderView();
          const re = document.getElementById("cbToDateInp");
          if (re) { re.focus(); re.setSelectionRange(re.value.length, re.value.length); }
        });
      }

      document.getElementById("cbFilterResetBtn")?.addEventListener("click", () => {
        cbUi.fromDate = "";
        cbUi.toDate = "";
        saveState();
        renderView();
      });

      if (cbUi.mainSub === "cash_book") {
        const viewData = getCashBookViewData();
        bindSheetActionEvents("cash_book_sheet", viewData.sheetTitle, viewData.exportHeaders, viewData.exportRows);
      }
    }

    /* ==================== SPECIAL NOTE TAB ==================== */
    function stepDateByDays(dateStr, deltaDays) {
      const baseMs = parseAnyDateMs(dateStr);
      const d = baseMs !== null ? new Date(baseMs) : new Date();
      d.setDate(d.getDate() + deltaDays);
      return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
    }

    function sn144Date(d){return String(d||'').split('/').reverse().join('-');}
    function sn144Profile(){return state.profiles.find(p=>String(p.id)===String(state.specialNoteUi.profileId));}
    function sn144Rows(){const u=state.specialNoteUi, profile=u.mainSub==='profile_note',p=sn144Profile();return (state.specialNotes||[]).filter(n=>profile ? !!p&&n.category==='Profile'&&String(n.profileId)===String(p.id) : (n.category||'Office')==='Office').filter(n=>u.mode==='all'||(u.mode==='range'?(!u.from||sn144Date(n.date)>=u.from)&&(!u.to||sn144Date(n.date)<=u.to):n.date===u.filterDate)).slice().sort((a,b)=>sn144Date(b.date).localeCompare(sn144Date(a.date))||String(b.id).localeCompare(String(a.id)));}
    function saveSpecialNoteEntry(){const u=state.specialNoteUi,p=sn144Profile(),profile=u.mainSub==='profile_note',text=String(u.draftText||'').trim();if(profile&&!p)return showToast('Select a profile first.');if(!text)return showToast('Write a note first.');state.specialNotes.push({id:'SN_'+Date.now(),category:profile?'Profile':'Office',profileId:profile?p.id:null,profileName:profile?p.name:'',date:todayFormatted(),time:new Date().toLocaleTimeString('en-GB',{hour12:true}),text});u.draftText='';u.editorOpen=false;u.mode='day';u.filterDate=todayFormatted();saveState();renderView();}
    function buildSpecialNoteTabHtml(){ensureProfileStore();const u=state.specialNoteUi,profile=u.mainSub==='profile_note',p=sn144Profile(),ready=!profile||!!p,rows=sn144Rows();return `<div id="specialNoteTabPanel" class="prof-panel sn-panel"><div class="prof-subtabs-bar"><button id="snMainSubBtn" class="sn-subtab-btn ${u.mainSub==='special_note'?'active':''}">Office</button><button id="snProfileSubBtn" class="sn-subtab-btn ${profile?'active':''}">Profile</button></div>${!u.mainSub?'':`<div class="prof-subcontent-box"><h3>${profile?'Profile':'Office'}</h3>${profile?`<div class="prof-field"><label>Search Profile Name</label><input id="snSearch" autocomplete="off" placeholder="Enter profile name" value="${esc(p?.name||'')}"><div id="snMatches"></div></div>`:''}${ready?`<div class="sn-date-nav-wrap" style="flex-wrap:wrap"><button id="snPrevDayBtn">←</button><input id="snFilterDateInp" type="date" value="${esc(sn144Date(u.filterDate))}"><button id="snNextDayBtn">→</button><button id="snTodayBtn">Today</button><button id="snAllBtn">All Notes</button></div><div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0"><label>From Date <input type="date" id="snFrom" value="${esc(u.from||'')}"></label><label>To Date <input type="date" id="snTo" value="${esc(u.to||'')}"></label><button id="snRange">Filter</button></div><button id="snOpenAddNoteBtn" class="sn-add-note-btn">+ Add Note</button>${u.editorOpen?`<div class="sn-editor-card"><label>Date: ${esc(todayFormatted())}</label><textarea id="snNoteTextarea" class="sn-editor-textarea" placeholder="Write your note here...">${esc(u.draftText||'')}</textarea><button id="snCancelNoteBtn">Cancel</button><button id="snDoneNoteBtn">Done</button></div>`:''}<h4>${u.mode==='all'?'All Notes':u.mode==='range'?'Filtered Notes':esc(u.filterDate)} — ${rows.length}</h4>${renderSheetActionToolbar('sn144')}${rows.map(n=>`<div class="sn-note-item"><div class="sn-note-meta">${esc(n.date)} · ${esc(n.time||'')}</div><div class="sn-note-text" style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(n.text)}</div></div>`).join('')||'<p>No notes found.</p>'}`:'<p>Select a saved profile to view or add notes.</p>'}${profile&&(state.specialNotes||[]).some(n=>n.category==='Profile'&&!n.profileId)?'<p>Older unassigned profile notes are retained separately; no profile was assigned to them.</p>':''}</div>`}</div>`;}
    function bindSpecialNoteTabEvents(){const u=state.specialNoteUi,$=id=>document.getElementById(id),on=(id,fn)=>{if($(id))$(id).onclick=fn;},refresh=()=>{saveState();renderView();};for(const [id,key] of [['snMainSubBtn','special_note'],['snProfileSubBtn','profile_note']])on(id,()=>{u.mainSub=u.mainSub===key?'':key;u.editorOpen=false;u.draftText='';u.mode='day';refresh();});const q=$('snSearch'),out=$('snMatches');if(q){const draw=()=>{out.replaceChildren();const v=q.value.trim().toLowerCase();if(!v)return;for(const p of state.profiles.filter(p=>String(p.name).toLowerCase().includes(v))){const b=document.createElement('button');b.type='button';b.innerHTML=v197Highlight(p.name,v)+' — '+esc(p.mobile||'');b.style.display='block';b.onclick=()=>{u.profileId=p.id;u.editorOpen=false;u.draftText='';u.mode='all';refresh();};out.append(b);}if(!out.children.length){out.innerHTML='<div class="v169empty">No Matches Found</div>';}};q.oninput=()=>{u.profileId=null;u.editorOpen=false;u.draftText='';const body=q.closest('.prof-subcontent-box');for(const child of [...body.children].slice(2))child.hidden=true;draw();};q.onkeydown=e=>{const bs=[...out.querySelectorAll('button')];if(!bs.length)return;let i=bs.findIndex(b=>b.classList.contains('v169active'));if(e.key==='Enter'){e.preventDefault();bs[Math.max(0,i)].click();}else if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();i=i<0?(e.key==='ArrowDown'?0:bs.length-1):(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach((b,j)=>b.classList.toggle('v169active',i===j));}};}
    const day=d=>{u.mode='day';u.filterDate=d;refresh();};on('snPrevDayBtn',()=>day(stepDateByDays(u.filterDate,-1)));on('snNextDayBtn',()=>day(stepDateByDays(u.filterDate,1)));on('snTodayBtn',()=>day(todayFormatted()));if($('snFilterDateInp'))$('snFilterDateInp').onchange=e=>{if(e.target.value)day(e.target.value.split('-').reverse().join('/'));};on('snAllBtn',()=>{u.mode='all';refresh();});on('snRange',()=>{u.from=$('snFrom').value;u.to=$('snTo').value;if(u.from&&u.to&&u.from>u.to)return showToast('Invalid date range');u.mode='range';refresh();});on('snOpenAddNoteBtn',()=>{u.editorOpen=true;refresh();$('snNoteTextarea')?.focus();});on('snCancelNoteBtn',()=>{u.editorOpen=false;u.draftText='';refresh();});on('snDoneNoteBtn',saveSpecialNoteEntry);if($('snNoteTextarea'))$('snNoteTextarea').oninput=e=>u.draftText=e.target.value;bindSheetActionEvents('sn144','Special Note — '+(u.mainSub==='profile_note'?(sn144Profile()?.name||'Profile'):'Office'),['Date','Time','Note'],sn144Rows().map(n=>[n.date,n.time,n.text]));}

    /* ==================== BOOK TAB ==================== */
    const BOOK_SUBHEADINGS = [
      { key: "press_order", label: "Press Order" },
      { key: "partial_generate", label: "Partial Generate" },
      { key: "books", label: "Books" },
      { key: "books_issue", label: "Books Issue" }, {key:"issued_books",label:"Issued Books"}, {key:"lost_books",label:"Lost Books"}
    ];

    function computePressOrderTotalAmount(amountPerBook, needCount) {
      const amt = parseNumericAmount(amountPerBook);
      const cnt = Math.max(0, Math.floor(parseNumericAmount(needCount)));
      return amt * cnt;
    }

    function generatePressOrderItems(draft, previewOnly = false) {
      const isBox = draft.mode === "box";
      const serial = String(draft.bookSerial || "").trim();
      const bookType = isBox ? "Box" : String(draft.bookType || "").trim();
      const startBookNo = Math.max(1, Math.floor(parseNumericAmount(draft.bookStartNo || "1")));
      const needCount = Math.max(0, Math.floor(parseNumericAmount(draft.needCount || "0")));
      const leavesPerBook = Math.max(0, Math.floor(parseNumericAmount(draft.leavesCount || "0")));
      const leavesStart = Math.floor(parseNumericAmount(draft.leavesStartNo || "0"));
      const amtPerBook = parseNumericAmount(draft.amountPerBook || "0");
      const totalAmt = amtPerBook * needCount;

      const items = [];
      let currentLeaf = leavesStart;

      for (let i = 0; i < needCount; i++) {
        if (isBox) {
          const baseNum = startBookNo + Math.floor(i / 2);
          const suffix = (i % 2 === 0) ? "A" : "B";
          const codeLabel = `${serial ? serial + "-" : ""}${baseNum}${suffix}`;
          let leafRangeText = "—";
          if (leavesPerBook > 0) {
            const fromLeaf = currentLeaf;
            const toLeaf = currentLeaf + leavesPerBook - 1;
            leafRangeText = `${fromLeaf}-${toLeaf}`;
            currentLeaf = toLeaf + 1;
          }
          items.push({
            index: i + 1,
            bookNumber: `${baseNum}${suffix}`,
            displayCode: codeLabel,
            bookType: "Box",
            leafRange: leafRangeText,
            amount: amtPerBook
          });
        } else {
          const bNum = startBookNo + i;
          const codeLabel = `${serial ? serial + "-" : ""}${bNum}`;
          let leafRangeText = "—";
          if (leavesPerBook > 0) {
            const fromLeaf = currentLeaf;
            const toLeaf = currentLeaf + leavesPerBook - 1;
            leafRangeText = `${fromLeaf}-${toLeaf}`;
            currentLeaf = toLeaf + 1;
          }
          items.push({
            index: i + 1,
            bookNumber: String(bNum),
            displayCode: codeLabel,
            bookType: bookType || "—",
            leafRange: leafRangeText,
            amount: amtPerBook
          });
        }
      }

      return {
        isBox,
        serial,
        bookType,
        startBookNo,
        needCount,
        leavesPerBook,
        leavesStart,
        amtPerBook,
        totalAmt,
        items,
        firstCode: items.length > 0 ? items[0].displayCode : "—",
        lastCode: needCount > 0 ? `${serial ? serial + "-" : ""}${isBox ? `${startBookNo + Math.floor((needCount - 1) / 2)}${needCount % 2 ? "A" : "B"}` : startBookNo + needCount - 1}` : "—"
      };
    }

    function clearPressOrderFormFields() {
      const poUi = state.pressOrderUi;
      poUi.pressName = "";
      poUi.amountPerBook = "";
      poUi.bookSerial = "";
      if (poUi.mode !== "box") {
        poUi.bookType = "";
      }
      poUi.bookStartNo = "";
      poUi.leavesCount = "";
      poUi.leavesStartNo = "";
      poUi.needCount = "";
      poUi.serialPopOpen = false;
      poUi.serialNewInput = "";
      poUi.typePopOpen = false;
      poUi.typeNewInput = "";
      poUi.selectedOrderId = "";
    }

    function duplicateBookKey(serial,type,number){const n=String(number||'').trim().toUpperCase().replace(/\s+/g,'').replace(/^0+(?=\d)/,'');return JSON.stringify([String(serial||'').trim().toUpperCase(),String(type||'').trim().toUpperCase(),n]);}
    function existingBookKeys(){const keys=new Set(bwRows().map(r=>duplicateBookKey(r.serial,r.type,r.number)));for(const o of state.pressOrders||[])for(const i of o.items||[])keys.add(duplicateBookKey(o.bookSerial,i.bookType||o.bookType,i.bookNumber));for(const o of state.partialGenerate?.orders||[])keys.add(duplicateBookKey(o.serial,o.type,o.number));return keys;}
    function v149Key(serial,type,number){return duplicateBookKey(serial==='—'?'':serial,type,number);}
    function v149Conflict(serial,type,number,start,end){
 const norm=x=>String(x??'').trim().toUpperCase(), ser=x=>['—','-','NONE','NO SERIAL'].includes(norm(x))?'':norm(x), n=x=>norm(x).replace(/\s+/g,'').replace(/^0+(?=\d)/,'');
 const scope=(a,b)=>ser(a)===ser(serial)&&(!ser(serial)||norm(b)===norm(type));
 const identity=(code,declared,num)=>{const c=norm(code);const m=c.match(/^(.*?)[- ]?(\d+\s*[A-Z]?)$/);const prefix=ser(m?.[1]?.replace(/[- ]+$/,''));return {serial:prefix||ser(declared),number:num||m?.[2]||c};};
 let book=false,leaf=false; const check=(a,b,c,ranges)=>{if(!scope(a,b))return;if(n(c)===n(number))book=true;for(const r of ranges||[])if(Number(r.start)<=end&&Number(r.end)>=start)leaf=true;};
 for(const [list,box] of [[state.books||[],false],[state.boxes||[],true]])for(const x of list){const k=identity(box?x.boxNo:x.bookNo,x.bookSerial??x.serial,x.bookNumber);check(k.serial,box?'Box':x.type,k.number,[...(x.leafRanges||[]),...(x.partialLeafRanges||[])]);}
 for(const o of state.pressOrders||[])for(const i of o.items||[]){const k=identity(i.displayCode,i.bookSerial??i.serial??o.bookSerial,i.bookNumber);const m=String(i.leafRange).match(/(\d+)\s*[-–]\s*(\d+)/);check(k.serial,i.bookType||o.bookType,k.number,m?[{start:+m[1],end:+m[2]}]:[]);}
 for(const o of state.partialGenerate?.orders||[])check(o.serial,o.type,o.number,[{start:o.start,end:o.end}]);
 return book&&leaf?'Error: Book & Leaf Number Already Exists':book?'Error: Book Number Already Exists':leaf?'Error: Leaf Number Already Exists':'';
 }
    function pressDuplicate(){const d=state.pressOrderUi;if(!(d.mode==='box'||d.bookType)||!d.bookStartNo||!d.leavesStartNo||!d.leavesCount||!d.needCount)return '';const count=Number(d.needCount);if(!Number.isSafeInteger(count)||count<1)return '';const g=generatePressOrderItems(d);for(const i of g.items){const m=i.leafRange.match(/(\d+)-(\d+)/);const err=m&&v149Conflict(g.serial,i.bookType||g.bookType,i.bookNumber,+m[1],+m[2]);if(err)return err+' — '+i.displayCode;}return '';}
    function showDuplicateField(input,button,message){if(!input||!button)return;let err=document.getElementById(input.id+'Duplicate');if(!err){err=document.createElement('div');err.id=input.id+'Duplicate';err.style.cssText='color:#dc2626;font-weight:600;font-size:13px;margin-top:4px';err.setAttribute('role','alert');input.insertAdjacentElement('afterend',err);}err.textContent=message;button.disabled=!!message;input.setAttribute('aria-invalid',String(!!message));}
    function placePressOrderAction() {
      ensureProfileStore();
      const poUi = state.pressOrderUi;
      const count = Number(poUi.needCount);
      if(!(poUi.mode==="box"||String(poUi.bookType||"").trim())||![poUi.bookStartNo,poUi.leavesCount,poUi.leavesStartNo,poUi.needCount].every(v=>Number.isSafeInteger(Number(v))&&Number(v)>0)){showToast("Complete required book fields.");return;}
      if (!Number.isSafeInteger(count) || count < 1) {
        showToast("Enter a positive whole number for Need Count.");
        return;
      }
      const duplicate=pressDuplicate(); if(duplicate){showToast(duplicate);return;}
      const gen = generatePressOrderItems(poUi);

      if (gen.needCount <= 0) {
        showToast("Enter Need Count (at least 1) to place an order.");
        return;
      }

      const orderDate = todayFormatted();
      const newOrder = {
        id: "PO_" + Date.now(),
        orderDate: orderDate,
        receiveDate: "",
        received: false,
        mode: poUi.mode === "box" ? "box" : "other",
        pressName: String(poUi.pressName || "").trim() || "—",
        amountPerBook: gen.amtPerBook,
        totalAmount: gen.totalAmt,
        bookSerial: gen.serial || "—",
        bookType: poUi.mode === "box" ? "Box" : (gen.bookType || "—"),
        bookStartNo: gen.startBookNo,
        leavesCount: gen.leavesPerBook,
        leavesStartNo: gen.leavesStart,
        needCount: gen.needCount,
        firstCode: gen.firstCode,
        lastCode: gen.lastCode,
        items: gen.items
      };

      newOrder.lastActivityAt = Date.now();
      state.pressOrders.push(newOrder);
      clearPressOrderFormFields();
      saveState();
      showToast(`Order placed (${orderDate}): ${newOrder.firstCode} to ${newOrder.lastCode} (${newOrder.needCount} books).`);
      renderView();
    }

    function getCurrentModePressOrder() {
      const ui = state.pressOrderUi;
      const mode = ui.mode === "box" ? "box" : "other";
      return state.pressOrders.find(o => o.id === ui.selectedOrderId && o.mode === mode)
        || [...state.pressOrders].reverse().find(o => o.mode === mode) || null;
    }

    function clearPressOrderAction() {
      clearPressOrderFormFields();
      saveState();
      showToast("Form cleared. Saved orders unchanged.");
      renderView();
    }
    function deletePressOrderAction(orderId) {
      ensureProfileStore();
      const target = state.pressOrders.find(o => o.id === orderId);
      if (!target || target.received || target.receiveDate) return;
      if (!window.confirm("Delete pending order?")) return;
      state.pressOrders = state.pressOrders.filter(o => o.id !== orderId);
      if (state.pressOrderUi.selectedOrderId === orderId) state.pressOrderUi.selectedOrderId = "";
      saveState();
      showToast("Order deleted and Status updated.");
      renderView();
    }

    function syncReceivedInventory(targetOrder) {
      // Sync received items to Books (Printed) or Boxes (Fresh) for Overview & inventory
      if (Array.isArray(targetOrder.items)) {
        if (targetOrder.mode === "box" || String(targetOrder.bookType || "").toLowerCase() === "box") {
          targetOrder.items.forEach(it => {
            const existsBox = state.boxes.some(bx => String(bx.boxNo) === String(it.displayCode));
            if (!existsBox) {
              state.boxes.push({
                id: "BX_" + targetOrder.id + "_" + it.index,
                boxNo: it.displayCode,
                type: "Large",
                status: "Fresh", leafRanges: billItemRanges(it)
              });
            }
          });
        } else {
          targetOrder.items.forEach(it => {
            const existsBook = state.books.some(b => String(b.bookNo) === String(it.displayCode) && String(b.type).toLowerCase() === String(targetOrder.bookType).toLowerCase());
            if (!existsBook) {
              state.books.push({
                id: "BK_" + targetOrder.id + "_" + it.index,
                bookNo: it.displayCode,
                type: targetOrder.bookType || "CB",
                status: "Non Collected", leafRanges: billItemRanges(it)
              });
            }
          });
        }
      }

    }
    function receivePressOrderAction(orderId) {
      ensureProfileStore();
      const poUi = state.pressOrderUi;
      const targetOrder = state.pressOrders.find(o => o.id === orderId && !o.received);
      if (!targetOrder) { showToast("No pending order found."); return; }
      targetOrder.received = true;
      targetOrder.receiveDate = todayFormatted();

      syncReceivedInventory(targetOrder);

      targetOrder.lastActivityAt = Date.now();
      poUi.selectedOrderId = targetOrder.id;
      saveState();
      showToast(`Received on ${targetOrder.receiveDate}: ${targetOrder.firstCode} to ${targetOrder.lastCode}. Status updated.`);
      renderView();
    }

    function pressStatusRows(ord) {
      const items = ord.items || [];
      const start = items[0]?.bookNumber || ord.bookStartNo || "—";
      const end = items[items.length - 1]?.bookNumber || ord.lastCode || "—";
      const details = [ord.pressName || "—", `${ord.bookSerial || "—"} ${ord.bookType || "—"} ${start} - ${end}`, money(ord.totalAmount || 0), String(ord.needCount || 0)];
      return [["Order", ord.orderDate || "—", ...details], ["Receive", ...(ord.received ? [ord.receiveDate || "—", ...details] : ["", "", "", "", ""])]];
    }
    function getPressOrderStatusExportData() {
      const ui = state.pressOrderUi;
      const orders = (state.pressOrders || []).filter(o => {
        const dates = [o.orderDate, ...(o.received && o.receiveDate ? [o.receiveDate] : [])];
        return filterByDateRange(dates.map(date => ({date})), ui.statusFromDate, ui.statusToDate).length > 0;
      }).reverse().sort((a,b) => (Number(b.lastActivityAt) || Number(String(b.id).split("_")[1]) || 0) - (Number(a.lastActivityAt) || Number(String(a.id).split("_")[1]) || 0));
      const entries = orders.flatMap(o => pressStatusRows(o).filter(r => {
        if (!ui.statusFromDate && !ui.statusToDate) return true;
        return !!r[1] && r[1] !== "—" && filterByDateRange([{date:r[1]}], ui.statusFromDate, ui.statusToDate).length > 0;
      }).map(row => ({row, order:o})));
      return {title: "Press Order Status Sheet", headers: ["", "Date", "Press Name", "Serial, Type, Start & End", "Amount", "Need Count"], rows: entries.map(e => e.row), rowOrders: entries.map(e => e.order), orders, latestOrder: orders[0], expanded: true};
    }

    function renderPressStatusTable(data, expandable) {
      const attr = expandable ? ' data-po-expand-status="1" style="cursor:pointer"' : '';
      return `<div class="pl-table-wrap"><table class="pl-table"><thead><tr>${data.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${!data.rows.length ? `<tr><td colspan="6">No matching orders</td></tr>` : ""}${data.rows.map((r,i) => {
        const ord = data.rowOrders?.[i] || data.orders?.[Math.floor(i/2)];
        const action = r[0] === "Order" ? `<button type="button" class="po-btn-order" aria-disabled="true" style="cursor:default;background:#2563eb">Order</button>${ord && !ord.received && !ord.receiveDate ? ` <button type="button" class="po-status-delete-icon" aria-label="Delete order" data-po-delete-id="${esc(ord.id)}" title="Delete Order and Receive"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/></svg></button>` : ""}` : `<button type="button" class="po-btn-receive" ${ord && !ord.received ? `data-po-receive-id="${esc(ord.id)}"` : 'disabled style="opacity:1;cursor:default"'}>Receive</button>`;
        return `<tr${attr}><td${attr}>${action}</td>${r.slice(1).map(v => `<td${attr}>${esc(v)}</td>`).join("")}</tr>`;
      }).join("")}</tbody></table></div>`;
    }


    function v134SyncBookCatalog(){
      const rows=bwRows();
      const merge=(key,values)=>{const a=Array.isArray(state[key])?state[key]:(state[key]=[]);for(const raw of values){const v=String(raw??'').trim();if(v&&!a.some(x=>String(x).trim().toLowerCase()===v.toLowerCase()))a.push(v);}};
      const orders=state.pressOrders||[], partial=state.partialGenerate?.orders||[];
      merge('bookSerials',[...rows.map(r=>r.serial),...orders.map(o=>o.bookSerial),...partial.map(o=>o.serial)]);
      merge('bookTypes',[...rows.map(r=>r.type),...orders.flatMap(o=>[o.mode==='box'?'Box':o.bookType,...(o.items||[]).map(i=>i.bookType)]),...partial.map(o=>o.type)]); for(const [key,kind] of [['bookTypes','Book Type'],['bookSerials','Book Serial']])state[key]=state[key].filter(x=>!v138Archived(kind,x));
    }
    function buildPressOrderSectionHtml() {
      ensureProfileStore();
      v134SyncBookCatalog();
      const poUi = state.pressOrderUi;
      const isOrderSub = poUi.activeSub === "order";
      const isStatusSub = poUi.activeSub === "status";
      const isBoxMode = poUi.mode === "box";
      const autoDate = todayFormatted();
      const computedTotal = computePressOrderTotalAmount(poUi.amountPerBook, poUi.needCount);



      const serialPopoverHtml = poUi.serialPopOpen
        ? `<div class="po-pop-box" data-po-stop-outside="1">
            <div class="po-pop-create-row">
              <input type="text" id="poNewSerialInp" value="${esc(poUi.serialNewInput || "")}" placeholder="New serial (e.g. T)..." />
              <button type="button" id="poCreateSerialBtn" class="po-pop-add-btn">Create</button>
            </div>
            <div class="po-pop-list">
              ${(state.bookSerials || []).length > 0
                ? state.bookSerials.map(ser => `
                    <div class="po-pop-item ${poUi.bookSerial === ser ? "selected" : ""}" data-pick-po-serial="${esc(ser)}">
                      <span>${esc(ser)}</span>
                    </div>`).join("")
                : `<div class="prof-muted-note">No serials created yet.</div>`}
            </div>
          </div>` : "";

      const typePopoverHtml = (!isBoxMode && poUi.typePopOpen)
        ? `<div class="po-pop-box" data-po-stop-outside="1">
            <div class="po-pop-create-row">
              <input type="text" id="poNewTypeInp" value="${esc(poUi.typeNewInput || "")}" placeholder="New type (e.g. CB)..." />
              <button type="button" id="poCreateTypeBtn" class="po-pop-add-btn">Create</button>
            </div>
            <div class="po-pop-list">
              ${(state.bookTypes || []).length > 0
                ? state.bookTypes.map(bt => `
                    <div class="po-pop-item ${poUi.bookType === bt ? "selected" : ""}" data-pick-po-type="${esc(bt)}">
                      <span>${esc(bt)}</span>
                    </div>`).join("")
                : `<div class="prof-muted-note">No book types created yet.</div>`}
            </div>
          </div>` : "";

      const orderViewHtml = `
        <div class="prof-subcontent-box">
          <div class="po-mode-bar">
            <label class="po-mode-chk">
              <input type="checkbox" id="poModeIsBoxChk" ${isBoxMode ? "checked" : ""} />
              <span>Is Box</span>
            </label>
            <label class="po-mode-chk">
              <input type="checkbox" id="poModeOtherChk" ${!isBoxMode ? "checked" : ""} />
              <span>Other</span>
            </label>
          </div>

          <div class="po-form-grid">
            <div class="prof-field">
              <label>Date</label>
              <input type="text" id="poDateInp" value="${esc(autoDate)}" readonly />
            </div>

            <div class="prof-field">
              <label>Press Name</label>
              <input type="text" id="poPressNameInp" value="${esc(poUi.pressName || "")}" placeholder="Select / create vendor..." autocomplete="off" /><div id="v140PressList" class="v140vendors" hidden></div>
            </div>

            <div class="prof-field">
              <label>Amount Per Book</label>
              <input type="text" id="poAmtPerBookInp" value="${esc(poUi.amountPerBook || "")}" placeholder="Enter amount per book..." autocomplete="off" />
            </div>

            <div class="prof-field">
              <label>Total</label>
              <input type="text" id="poTotalAmtInp" value="${esc(money(computedTotal))}" readonly />
            </div>

            <div class="prof-field po-pop-wrap" data-po-stop-outside="1">
              <label>Book Serial</label>
              <input
                type="text"
                id="poBookSerialInp"
                value="${esc(poUi.bookSerial || "")}"
                placeholder="Click to view/create serial..."
                autocomplete="off"
              />
              ${serialPopoverHtml}
            </div>

            <div class="prof-field po-pop-wrap" data-po-stop-outside="1">
              <label>Book Type</label>
              ${isBoxMode
                ? `<input type="text" id="poBookTypeInp" value="Box" readonly />`
                : `<input
                    type="text"
                    id="poBookTypeInp"
                    value="${esc(poUi.bookType || "")}"
                    placeholder="Click to view/create type..."
                    autocomplete="off"
                  />`}
              ${typePopoverHtml}
            </div>

            <div class="prof-field">
              <label>Book Starting Number</label>
              <input type="text" id="poBookStartNoInp" value="${esc(poUi.bookStartNo || "")}" placeholder="e.g. 1" autocomplete="off" />
            </div>

            <div class="prof-field">
              <label>Number of Leaves</label>
              <input type="text" id="poLeavesCountInp" value="${esc(poUi.leavesCount || "")}" placeholder="e.g. 50" autocomplete="off" />
            </div>

            <div class="prof-field">
              <label>Leaves Starting Number</label>
              <input type="text" id="poLeavesStartNoInp" value="${esc(poUi.leavesStartNo || "")}" placeholder="e.g. 101" autocomplete="off" />
            </div>

            <div class="prof-field">
              <label>Need Count</label>
              <input type="text" inputmode="numeric" pattern="[0-9]*" id="poNeedCountInp" value="${esc(poUi.needCount || "")}" placeholder="e.g. 10" autocomplete="off" />
            </div>
          </div>


          <div class="po-actions-bar">
            <button type="button" id="poActionOrderBtn" class="po-btn-order">Order</button>
            <button
              type="button"
              id="poActionDeleteBtn"
              class="po-btn-delete"
              title="Clear form only"
            >Delete</button>

          </div>
        </div>`;

      const statusData = getPressOrderStatusExportData();
      const statusViewHtml = `<div class="prof-subcontent-box" id="poStatusPanel" ${statusData.expanded ? '' : 'style="cursor:pointer"'}>
        <div class="prof-sub-toolbar"><span class="prof-sub-title">Press Order Status</span><span class="prof-muted-note">Share, Print &amp; Convert</span>${!statusData.expanded ? '<button type="button" id="poExpandSheetBtn" class="sheet-expand-btn">Expand</button>' : ''}</div>
        <div class="pl-filter-bar"><div class="prof-field"><label for="poStatusFrom">From Date</label><input type="date" id="poStatusFrom" value="${esc(poUi.statusFromDate || '')}" /></div><div class="prof-field"><label for="poStatusTo">To Date</label><input type="date" id="poStatusTo" value="${esc(poUi.statusToDate || '')}" /></div><button type="button" class="sheet-expand-btn" id="poStatusClearDates">Clear Dates</button></div>
        ${statusData.expanded ? `<div class="sheet-heading-row"><span class="prof-sub-title">Press Order Sheet</span></div>${renderSheetActionToolbar("press_order_status", statusData.title, statusData.headers, statusData.rows)}` : ''}
        ${renderPressStatusTable(statusData.expanded ? statusData : {...statusData, rows: statusData.latestOrder ? pressStatusRows(statusData.latestOrder) : [["Order", "", "", "", "", ""], ["Receive", "", "", "", "", ""]]}, !statusData.expanded)}
      </div>`;

      return `
        <div class="prof-subcontent-box">
          <div class="prof-subtabs-bar" style="margin-top:0;margin-bottom:10px;">
            <button type="button" class="po-subtab-btn ${isOrderSub ? "active" : ""}" id="poSubOrderBtn">Order</button>
            <button type="button" class="po-subtab-btn ${isStatusSub ? "active" : ""}" id="poSubStatusBtn">Status</button>
          </div>
          ${isOrderSub ? orderViewHtml : (isStatusSub ? statusViewHtml : "")}
        </div>`;
    }

    function bindPressOrderEvents() {
      ensureProfileStore();
      const poUi = state.pressOrderUi;

      document.getElementById("poSubOrderBtn")?.addEventListener("click", () => {
        poUi.activeSub = poUi.activeSub === "order" ? "" : "order";
        poUi.serialPopOpen = false;
        poUi.typePopOpen = false;
        saveState();
        renderView();
      });

      document.getElementById("poSubStatusBtn")?.addEventListener("click", () => {
        poUi.activeSub = "status";
        poUi.statusSheetExpanded = poUi.activeSub === "status";
        poUi.serialPopOpen = false;
        poUi.typePopOpen = false;
        saveState();
        renderView();
      });

      document.getElementById("poModeIsBoxChk")?.addEventListener("change", e => {
        poUi.mode = e.target.checked ? "box" : "other";
        poUi.selectedOrderId = "";
        if (poUi.mode === "box") {
          poUi.bookType = "Box";
          poUi.typePopOpen = false;
        } else if (poUi.bookType === "Box") {
          poUi.bookType = "";
        }
        saveState();
        renderView();
      });

      document.getElementById("poModeOtherChk")?.addEventListener("change", e => {
        poUi.mode = e.target.checked ? "other" : "box";
        poUi.selectedOrderId = "";
        if (poUi.mode === "box") {
          poUi.bookType = "Box";
          poUi.typePopOpen = false;
        } else if (poUi.bookType === "Box") {
          poUi.bookType = "";
        }
        saveState();
        renderView();
      });

      const bindFieldLive = (id, key) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener("input", e => {
          poUi[key] = key === "needCount" ? e.target.value.replace(/[^0-9]/g, "") : e.target.value;
          if (key === "needCount") e.target.value = poUi[key];
          saveState();
          const totEl = document.getElementById("poTotalAmtInp");
          if (totEl) {
            totEl.value = money(computePressOrderTotalAmount(poUi.amountPerBook, poUi.needCount));
          }

        });
      };

      bindFieldLive("poPressNameInp", "pressName");
      v140Vendor(document.getElementById("poPressNameInp"),document.getElementById("v140PressList"),()=>[...(state.pressOrders||[]).map(o=>o.pressName),...(state.v140PressVendors||[])],n=>{(state.v140PressVendors??=[]).push(n);saveState();},"poAmtPerBookInp");
      bindFieldLive("poAmtPerBookInp", "amountPerBook");
      bindFieldLive("poBookStartNoInp", "bookStartNo");
      bindFieldLive("poLeavesCountInp", "leavesCount");
      bindFieldLive("poLeavesStartNoInp", "leavesStartNo");
      bindFieldLive("poNeedCountInp", "needCount");

      const serInp = document.getElementById("poBookSerialInp");
      if (serInp) {
        serInp.addEventListener("click", e => {
          e.stopPropagation();
          poUi.serialPopOpen = true;
          poUi.typePopOpen = false;
          renderView();
        });
        serInp.addEventListener("input", e => {
          poUi.bookSerial = e.target.value;
          poUi.serialPopOpen = true;
          poUi.typePopOpen = false;
          saveState();
        });
      }

      const newSerInp = document.getElementById("poNewSerialInp");
      if (newSerInp) {
        newSerInp.addEventListener("input", e => {
          poUi.serialNewInput = e.target.value;
        });
      }

      document.getElementById("poCreateSerialBtn")?.addEventListener("click", e => {
        e.stopPropagation();
        const val = String(poUi.serialNewInput || poUi.bookSerial || "").trim();
        if (!val) {
          showToast("Enter a serial name (e.g. T).");
          return;
        }
        if (!state.bookSerials.some(s => s.toLowerCase() === val.toLowerCase())) {
          state.bookSerials.push(val);
        }
        poUi.bookSerial = val;
        poUi.serialNewInput = "";
        poUi.serialPopOpen = false;
        saveState();
        showToast(`Book Serial "${val}" created.`);
        renderView();
      });

      document.querySelectorAll("[data-pick-po-serial]").forEach(el => {
        el.addEventListener("click", e => {
          e.stopPropagation();
          poUi.bookSerial = el.getAttribute("data-pick-po-serial") || "";
          poUi.serialPopOpen = false;
          saveState();
          renderView();
        });
      });

      const typInp = document.getElementById("poBookTypeInp");
      if (typInp && poUi.mode !== "box") {
        typInp.addEventListener("click", e => {
          e.stopPropagation();
          poUi.typePopOpen = true;
          poUi.serialPopOpen = false;
          renderView();
        });
        typInp.addEventListener("input", e => {
          poUi.bookType = e.target.value;
          poUi.typePopOpen = true;
          poUi.serialPopOpen = false;
          saveState();
        });
      }

      const newTypInp = document.getElementById("poNewTypeInp");
      if (newTypInp) {
        newTypInp.addEventListener("input", e => {
          poUi.typeNewInput = e.target.value;
        });
      }

      document.getElementById("poCreateTypeBtn")?.addEventListener("click", e => {
        e.stopPropagation();
        const val = String(poUi.typeNewInput || poUi.bookType || "").trim();
        if (!val) {
          showToast("Enter a book type (e.g. CB).");
          return;
        }
        if (!state.bookTypes.some(t => t.toLowerCase() === val.toLowerCase())) {
          state.bookTypes.push(val);
        }
        poUi.bookType = val;
        poUi.typeNewInput = "";
        poUi.typePopOpen = false;
        saveState();
        showToast(`Book Type "${val}" created.`);
        renderView();
      });

      document.querySelectorAll("[data-pick-po-type]").forEach(el => {
        el.addEventListener("click", e => {
          e.stopPropagation();
          poUi.bookType = el.getAttribute("data-pick-po-type") || "";
          poUi.typePopOpen = false;
          saveState();
          renderView();
        });
      });

      const checkPressDuplicate=()=>showDuplicateField(document.getElementById('poLeavesStartNoInp'),document.getElementById('poActionOrderBtn'),pressDuplicate());
      for(const id of ['poBookStartNoInp','poNeedCountInp','poBookSerialInp','poBookTypeInp','poLeavesCountInp','poLeavesStartNoInp'])document.getElementById(id)?.addEventListener('input',checkPressDuplicate);
      if(document.getElementById('poBookStartNoInp'))checkPressDuplicate();
      document.getElementById("poActionOrderBtn")?.addEventListener("click", () => {
        placePressOrderAction();
      });

      document.getElementById("poActionDeleteBtn")?.addEventListener("click", () => {
        clearPressOrderAction();
      });

      document.querySelectorAll("[data-po-delete-id]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          deletePressOrderAction(btn.getAttribute("data-po-delete-id"));
        });
      });
      document.querySelectorAll("[data-po-receive-id]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          receivePressOrderAction(btn.getAttribute("data-po-receive-id"));
        });
      });

      [["poStatusFrom", "statusFromDate"], ["poStatusTo", "statusToDate"]].forEach(([id,key]) => {
        document.getElementById(id)?.addEventListener("change", e => { poUi[key] = e.target.value; poUi.statusSheetExpanded = true; saveState(); renderView(); });
      });
      document.getElementById("poStatusClearDates")?.addEventListener("click", e => { e.stopPropagation(); poUi.statusFromDate = ""; poUi.statusToDate = ""; saveState(); renderView(); });
      document.getElementById("poStatusPanel")?.addEventListener("click", (e) => {
        if (e.target.closest("select, option, input, label, button")) return;
        if (poUi.statusSheetExpanded) return;
        poUi.statusSheetExpanded = true;
        saveState();
        renderView();
      });

      document.getElementById("poCollapseSheetBtn")?.addEventListener("click", (e) => {
        e.stopPropagation();
        poUi.statusSheetExpanded = false;
        saveState();
        renderView();
      });

      if (poUi.activeSub === "status") {
        const expData = getPressOrderStatusExportData();
        bindSheetActionEvents("press_order_status", expData.title, expData.headers, expData.rows);
      }

      if (!window.__poOutsideDocBound) {
        window.__poOutsideDocBound = true;
        document.addEventListener("click", e => {
          if (!state.pressOrderUi) return;
          if (!state.pressOrderUi.serialPopOpen && !state.pressOrderUi.typePopOpen) return;
          if (e.target.closest("[data-po-stop-outside]")) return;
          state.pressOrderUi.serialPopOpen = false;
          state.pressOrderUi.typePopOpen = false;
          renderView();
        });
      }
    }

    function partialStore(){ return state.partialGenerate || (state.partialGenerate={orders:[],ui:{tab:'order',from:'',to:''}}); }
    function partialData(){ const {orders,ui}=partialStore(); const entries=[...orders].sort((a,b)=>b.activity-a.activity).flatMap(o=>{const d=[`${o.serial} ${o.type} ${o.number}`,String(o.start),String(o.end),String(o.count)];return [['Order',o.date,...d],['Receive',...(o.received?[o.receiveDate,...d]:['','','','',''])]].filter(r=>!ui.from&&!ui.to || r[1]&&filterByDateRange([{date:r[1]}],ui.from,ui.to).length).map(row=>({row,order:o}));});return {title:'Partial Generate Status',headers:['','Date','Serial, Type, Book Number','Leaves Start','Leaves End','Number of Leaves'],rows:entries.map(e=>e.row),rowOrders:entries.map(e=>e.order)}; }
    function buildPartialGenerate(){v134SyncBookCatalog();const {ui}=partialStore(); const d=partialData(); const field=(id,label,type='text',value='',extra='')=>`<div class="prof-field"><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${esc(value)}" ${extra}></div>`;const select=(id,label,values)=>`<div class="prof-field"><label for="${id}">${label}</label><select id="${id}"><option value="">Select ${label}</option>${values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('')}</select></div>`;return `<div class="prof-subcontent-box"><div class="prof-subtabs-bar"><button id="pgOrderTab" class="po-subtab-btn ${ui.tab==='order'?'active':''}">Order</button><button id="pgStatusTab" class="po-subtab-btn ${ui.tab==='status'?'active':''}">Status</button></div>${ui.tab==='order'?`<div class="po-form-grid">${field('pgDate','Date','date',new Date().toLocaleDateString('en-CA'))}${select('pgSerial','Book Serial',state.bookSerials||[])}${select('pgType','Book Type',state.bookTypes||[])}${field('pgNumber','Book Number','text','','placeholder="001 or 1 A"')}${field('pgCount','Number of Leaves','number','','min="1" step="1"')}${field('pgStart','Leaves Starting Number','number','','min="1" step="1"')}</div><div class="po-action-row"><button type="button" id="pgSave" class="po-btn-order">Order</button> <button type="button" id="pgClear" class="po-btn-delete">Delete</button></div>`:`<div class="pl-filter-bar">${field('pgFrom','From Date','date',ui.from)}${field('pgTo','To Date','date',ui.to)}<button id="pgClearDates" class="sheet-expand-btn">Clear Dates</button></div>${renderSheetActionToolbar('partial_generate_status',d.title,d.headers,d.rows)}${renderPressStatusTable(d,false).replaceAll('data-po-delete-id','data-pg-delete-id').replaceAll('data-po-receive-id','data-pg-receive-id')}`}</div>`;}
    function pg177CreateControls(){
 for(const [id,key,label,next] of [['pgSerial','bookSerials','Book Serial','pgType'],['pgType','bookTypes','Book Type','pgNumber']]){
 const a=document.getElementById(id);if(!a||a.dataset.pg177)return;a.dataset.pg177='1';const row=document.createElement('div');row.style.cssText='display:flex;gap:6px;align-items:center';a.before(row);row.append(a);a.style.cssText='flex:1;min-width:0';const button=document.createElement('button');button.type='button';button.className='po-pop-add-btn';button.textContent='Create';row.append(button);
 const panel=document.createElement('div');panel.style.display='none';panel.innerHTML='<input type="text" placeholder="New '+label+'"><button type="button" class="po-pop-add-btn">Save</button><div role="alert" style="color:#b91c1c"></div>';row.after(panel);const input=panel.querySelector('input'),error=panel.querySelector('[role=alert]');input.dataset.pg177='1';
 const close=()=>{panel.style.display='none';input.value='';error.textContent='';};const norm=x=>String(x??'').trim().toLowerCase();function create(){const v=input.value.trim();v134SyncBookCatalog();const arr=state[key]||(state[key]=[]);if(!v){error.textContent='Required Field';return;}if(arr.some(x=>norm(x)===norm(v))||v138Archived(label,v)){error.textContent='Error: '+label+' Already Exists';return;}arr.push(v);saveState();a.add(new Option(v,v));a.value=v;a.dispatchEvent(new Event('change',{bubbles:true}));close();document.getElementById(next)?.focus();}
 button.onclick=()=>{panel.style.display='block';input.focus();};panel.querySelector('button').onclick=create;input.oninput=()=>error.textContent='';input.pg177Save=create;document.getElementById('pgClear').addEventListener('click',close);
 }}
 window.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.pg177Save){e.preventDefault();e.stopImmediatePropagation();e.target.pg177Save();}},true);
    function bindPartialGenerate(){const p=partialStore(),ui=p.ui;const el=id=>document.getElementById(id);const refresh=()=>{saveState();renderView();}; const val=id=>el(id).value.trim(); for(const [id,tab] of [['pgOrderTab','order'],['pgStatusTab','status']])el(id).onclick=()=>{ui.tab=tab;refresh();};if(ui.tab==='order'){el('pgDate').value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);for(const id of ['pgDate','pgSerial','pgType','pgNumber','pgCount','pgStart']){el(id).addEventListener('input',()=>el('pgSave').disabled=false);el(id).addEventListener('change',()=>el('pgSave').disabled=false);}const pgDuplicate=()=>val('pgType')&&val('pgNumber')&&+val('pgStart')>0&&+val('pgCount')>0?v149Conflict(val('pgSerial'),val('pgType'),val('pgNumber'),+val('pgStart'),+val('pgStart')+ +val('pgCount')-1):'';const pgCheck=()=>showDuplicateField(el('pgStart'),el('pgSave'),pgDuplicate());for(const id of ['pgDate','pgSerial','pgType','pgNumber','pgCount','pgStart']){el(id).addEventListener('input',pgCheck);el(id).addEventListener('change',pgCheck);}el('pgClear').onclick=()=>{el('pgSave').disabled=false;for(const id of ['pgDate','pgSerial','pgType','pgNumber','pgCount','pgStart'])el(id).value='';pgCheck();};el('pgSave').onclick=e=>{e.preventDefault();e.stopPropagation();if(pgDuplicate()){pgCheck();showToast(pgDuplicate());return;}const date=val('pgDate'),serial=val('pgSerial'),type=val('pgType'),number=val('pgNumber'),count=Number(val('pgCount')),start=Number(val('pgStart')),end=start+count-1;if(!date||(serial&&!(state.bookSerials||[]).includes(serial))||!(state.bookTypes||[]).includes(type)||!number||!Number.isSafeInteger(count)||count<1||!Number.isSafeInteger(start)||start<1||!Number.isSafeInteger(end)){showToast('Complete all fields with valid leaf numbers.');return;}if(p.orders.some(o=>o.date===date&&o.serial===serial&&o.type===type&&o.number===number&&o.count===count&&o.start===start)){showToast('This order is already saved.');return;}if(p.orders.some(o=>o.serial===serial&&o.type===type&&o.number===number&&o.start<=end&&o.end>=start)){showToast('Overlapping leaf range already ordered.');return;}p.orders.push({id:'PG_'+Date.now(),activity:Date.now(),date,serial,type,number,count,start,end,received:false});saveState();el('pgClear').click();el('pgDate').value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);showToast('Partial order saved.');};}else{for(const [id,key] of [['pgFrom','from'],['pgTo','to']])el(id).onchange=()=>{ui[key]=el(id).value;refresh();};el('pgClearDates').onclick=()=>{ui.from=ui.to='';refresh();};document.querySelectorAll('[data-pg-delete-id]').forEach(b=>b.onclick=()=>{if(!p.orders.some(o=>o.id===b.dataset.pgDeleteId&&!o.received&&!o.receiveDate))return;if(window.confirm('Delete pending order?')){p.orders=p.orders.filter(o=>o.id!==b.dataset.pgDeleteId);refresh();}});document.querySelectorAll('[data-pg-receive-id]').forEach(b=>b.onclick=()=>{const o=p.orders.find(x=>x.id===b.dataset.pgReceiveId&&!x.received);if(!o)return;const box=o.type.toLowerCase()==='box';const list=box?state.boxes:state.books;const key=box?'boxNo':'bookNo';const code=(o.serial?o.serial+'-':'')+o.number;let item=list.find(x=>x[key]===code&&(box||x.type===o.type));if(!item){item={id:'PGI_'+Date.now(),[key]:code,type:box?'Large':o.type,status:'Partial',bookNumber:o.number,bookSerial:o.serial};list.push(item);}item.partialLeafRanges=item.partialLeafRanges||[];if(item.partialLeafRanges.some(r=>r.start<=o.end&&r.end>=o.start)){showToast('Leaf range already in inventory.');return;}item.partialLeafRanges.push({start:o.start,end:o.end,count:o.count});item.status='Partial';item.partialGenerated=true;o.received=true;o.receiveDate=todayFormatted();o.activity=Date.now();refresh();});const d=partialData();bindSheetActionEvents('partial_generate_status',d.title,d.headers,d.rows);}}

    const bwStatuses=['Non Collected','Issued','Collected','Partial','Lost'];
    function bwRows(){
      return [...(state.books||[]).map(b=>({b,box:false})),...(state.boxes||[]).map(b=>({b,box:true}))].map(({b,box})=>{
        const code=String(box?b.boxNo:b.bookNo), m=code.match(/^(.*?)[- ]?(\d+\s*[a-z]?)$/i), number=String(b.bookNumber||m?.[2]||code), serial=String(b.bookSerial||m?.[1]||'').replace(/[- ]+$/,'');
        const raw=String(b.status||'').trim().toLowerCase();
        const status=raw==='lost'?'Lost':raw==='collected'?'Collected':raw==='issued'?'Issued':raw==='partial'||b.partialLeafRanges?.length?'Partial':'Non Collected';
        const billNos=[...new Set([...(state.bills||[]),...(state.archivedBills||[])].filter(x=>!x.isReturn&&(x.lines||[]).some(l=>String(l.bookId)===String(b.id)&&['Collected','Partial','Lost'].includes(l.status))).map(x=>x.billNo||x.originalBillNo).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),undefined,{numeric:true}));return {id:String(b.id),code,number,serial,type:box?'Box':b.type,status,billNos};
      }).sort((a,b)=>a.number.localeCompare(b.number,undefined,{numeric:true})||a.code.localeCompare(b.code));
    }
    function bwFilter(rows,q,serial,types,statuses){q=String(q||'').trim();const parse=x=>{const m=String(x).trim().match(/^(\d+)\s*([a-z]*)$/i);return m?{n:Number(m[1]),suffix:m[2].toUpperCase()}:null;};const range=q.match(/^(\d+\s*[a-z]*)\s+(\d+\s*[a-z]*)$/i), single=parse(q), lo=range&&parse(range[1]), hi=range&&parse(range[2]);const cmp=(a,b)=>a.n-b.n||a.suffix.localeCompare(b.suffix);return rows.filter(r=>{if((serial&&r.serial!==serial)||!types.includes(r.type)||!statuses.includes(r.status))return false;if(!q)return true;const n=parse(r.number);if(lo&&hi){if(!n)return false;if(lo.suffix===hi.suffix&&n.suffix!==lo.suffix)return false;return cmp(n,lo)*cmp(n,hi)<=0;}if(single)return !!n&&cmp(n,single)===0;return String(r.number).trim().toLowerCase()===q.toLowerCase();});}
    function buildBooksWindow(issueMode=false){const rows=bwRows(), types=[...new Set([...(state.bookTypes||[]),...rows.map(r=>r.type)].filter(Boolean))].sort((a,b)=>a.localeCompare(b));const opts=values=>'<option value="">All</option>'+[...new Set(values.filter(Boolean))].map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');return `<div class="prof-subcontent-box"><div id="bwToolbar" ${issueMode?'style="display:none"':''}>${issueMode?'':renderSheetActionToolbar('books_window','Books',[],[])}</div><div class="v150-filterhead">${issueMode?'<button type="button" id="biIssue" class="po-btn-order" disabled>Issue</button>':''}<details ${issueMode?'open':''}><summary style="cursor:pointer;padding:8px 0">Search &amp; Filters</summary><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end"><div class="prof-field"><label>Serial</label><select id="bwSerial">${opts([...(state.bookSerials||[]),...rows.map(r=>r.serial)])}</select></div><div class="prof-field"><label>Book Number Search</label><input id="bwSearch" type="search" placeholder="1 10 or 13 A 18 A" style="max-width:180px"></div></div><div style="display:flex;gap:12px;flex-wrap:wrap;margin:12px 0"><strong>Book Status</strong><label><input type="checkbox" id="bwAll"> All</label>${bwStatuses.map(s=>`<label><input type="checkbox" data-bw-stock="${esc(s)}"> ${esc(s)}</label>`).join('')}</div><div style="display:flex;gap:12px;align-items:flex-start"><aside style="min-width:90px"><strong>Book Type</strong><div><label><input type="checkbox" id="bwTypeAll"> All</label></div>${types.map(t=>`<div><label><input type="checkbox" data-bw-type="${esc(t)}"> ${esc(t)}</label></div>`).join('')}</aside></div></details></div><div style="min-width:0"><label><input type="checkbox" id="bwSelectAll"> Select all visible books</label><div id="bwCount"></div><div id="bwBody"></div></div></div>`;}
    function bwBillLeafDetails(id,no){
      const lines=[...(state.bills||[]),...(state.archivedBills||[])].filter(b=>!b.isReturn&&String(b.billNo||b.originalBillNo)===String(no)).flatMap(b=>b.lines||[]).filter(l=>String(l.bookId)===String(id)&&['Collected','Partial','Lost'].includes(l.status));
      const ns=[...new Set(lines.flatMap(l=>Array.isArray(l.leaves)?l.leaves:[]).map(Number).filter(Number.isFinite))].sort((a,b)=>a-b), groups=[];
      for(const n of ns){const g=groups.at(-1);if(g&&g[1]+1===n)g[1]=n;else groups.push([n,n]);}
      const ranges=groups.map(g=>g[0]===g[1]?String(g[0]):g[0]+' — '+g[1]).join(', '),lost=lines.find(l=>l.status==='Lost');
      return `<details style="margin:2px 0"><summary style="cursor:pointer;color:#2563eb;font-weight:600">(${esc(no)})</summary><div style="padding:6px;border:1px solid #cbd5e1;border-radius:4px;white-space:normal"><strong>${esc([...new Set(lines.map(l=>l.status))].join(', '))}</strong><div>Leaf Numbers: ${esc(ranges||'Not recorded')}</div>${ns.length?`<div>Total Leaves: ${ns.length}</div>`:''}${lost?`<div>Lost Reason: ${esc(lost.lostReason||'Not recorded')}</div><div>Document: ${lost.lostDocument?esc(lost.lostDocument.name||'Attached'):'Not attached'} ${lost.lostDocument?v263DocPin(lost.lostDocument.id):''}</div>`:''}</div></details>`;
    }
    function bindBooksWindow(issueMode=false){const el=id=>document.getElementById(id), stocks=[...document.querySelectorAll('[data-bw-stock]')], types=[...document.querySelectorAll('[data-bw-type]')], selected=new Set();let owner="", visible=[],cachedRows=bwRows();const drafts=()=>state.issueDraftBooks??={};function restore(){const id=el("biName").dataset.profileId||"";if(id===owner)return;owner=id;selected.clear();const d=drafts()[id];if(d){for(const x of d.ids)if(cachedRows.some(r=>r.id===x&&["Non Collected","Partial"].includes(r.status)))selected.add(x);el("biDate").value=d.date;}else el("biDate").value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);}const leafCache=new Map();const leafText=id=>{if(!leafCache.has(id))leafCache.set(id,v131Leaves(id,false).text);return leafCache.get(id);};const headers=['Serial','Book Type','Book Number','Leaf Number','Book Status','Bill No.'];function sync(){const n=visible.filter(r=>selected.has(r.id)).length;el('bwSelectAll').checked=visible.length>0&&n===visible.length;el('bwSelectAll').indeterminate=n>0&&n<visible.length;el('bwCount').textContent=visible.length+' books · '+n+' selected';if(issueMode){if(owner){drafts()[owner]={ids:[...selected],date:el("biDate").value};saveState();}const picked=cachedRows.filter(r=>selected.has(r.id)).sort((a,b)=>a.type.localeCompare(b.type)||a.number.localeCompare(b.number,undefined,{numeric:true}));const lp=state.profiles.find(p=>String(p.id)===owner&&v243Office(p));const lb=el('biPicked').parentElement.querySelector('[data-v245-info]');if(lb)lb.remove();if(lp){const info=document.createElement('div');info.dataset.v245Info='1';info.textContent=v245LimitText(lp,'regular');el('biPicked').before(info);}el('biPicked').innerHTML=picked.map(r=>`<div>${esc(r.serial)} ${esc(r.type)} ${esc(r.number)} <button type="button" data-bi-remove="${esc(r.id)}">×</button></div>`).join('');el('biIssue').disabled=!picked.length;}}function draw(){if(issueMode)restore();const checkedTypes=types.filter(x=>x.checked).map(x=>x.dataset.bwType), chosen=checkedTypes.length?checkedTypes:types.map(x=>x.dataset.bwType);visible=bwFilter(cachedRows.filter(r=>!issueMode||['Non Collected','Partial'].includes(r.status)),el('bwSearch').value,el('bwSerial').value,chosen,(!stocks.some(x=>x.checked)?stocks:stocks.filter(x=>x.checked)).map(x=>x.dataset.bwStock)).sort((a,b)=>a.type.localeCompare(b.type)||a.number.localeCompare(b.number,undefined,{numeric:true}));el('bwBody').innerHTML=chosen.filter(t=>!el('bwSearch').value.trim()||visible.some(r=>r.type===t)).map(t=>`<section style="margin:12px 0;border:1px solid #cbd5e1;border-radius:8px;padding:8px"><strong>${esc(t)}</strong><div class="pl-table-wrap"><table class="pl-table"><thead><tr><th></th>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${visible.filter(r=>r.type===t).map(r=>`<tr><td><input type="checkbox" data-bw-id="${esc(r.id)}" ${selected.has(r.id)?'checked':''}></td><td>${esc(r.serial)}</td><td>${esc(r.type)}</td><td>${esc(r.number)}</td><td>${esc(leafText(r.id))}</td><td><span class="v198-status" data-status="${esc(r.status)}">${esc(r.status)}</span>${r.status==='Lost'?v263DocPin(r.lostDocument?.id||''):''}</td><td>${r.billNos.map(n=>bwBillLeafDetails(r.id,n)).join(' ')}</td></tr>`).join('')||'<tr><td colspan="7">No matching books</td></tr>'}</tbody></table></div></section>`).join('');sync();}for(const [all,items] of [['bwAll',stocks],['bwTypeAll',types]]){el(all).onchange=()=>{items.forEach(x=>x.checked=el(all).checked);draw();};items.forEach(x=>x.onchange=()=>{el(all).checked=items.length>0&&items.every(y=>y.checked);draw();});}el('bwSearch').oninput=draw;el('bwSerial').onchange=draw;el('bwSelectAll').onchange=()=>{const checked=el('bwSelectAll').checked;visible.forEach(r=>checked?selected.add(r.id):selected.delete(r.id));el('bwBody').querySelectorAll('[data-bw-id]').forEach(x=>x.checked=checked);sync();};el('bwBody').onchange=e=>{e.stopPropagation();if(e.target.dataset.bwId){e.target.checked?selected.add(e.target.dataset.bwId):selected.delete(e.target.dataset.bwId);sync();}};el('bwToolbar').onclick=e=>handleSheetAction(e,el('bwToolbar'),'Books',headers,visible.map(r=>[r.serial,r.type,r.number,v131Leaves(r.id,false).text,r.status,r.billNos.map(n=>'('+n+')').join(', ')]));if(issueMode){const clear=document.createElement('button');clear.type='button';clear.textContent='Delete Draft';el('biPicked').before(clear);clear.onclick=()=>{if(!owner||!confirm('Delete this profile draft?'))return;selected.clear();delete drafts()[owner];draw();};el('biDate').onchange=sync;el('biPicked').onclick=e=>{if(e.target.dataset.biRemove){selected.delete(e.target.dataset.biRemove);draw();}};el('biIssue').onclick=e=>{if(e.currentTarget!==el('biIssue')||e.target!==el('biIssue')||el('biIssue').disabled)return;e.preventDefault();e.stopPropagation();const profile=state.profiles.find(p=>String(p.id)===el('biName').dataset.profileId);if(profile&&!v243Office(profile)&&state.books.some(b=>b.status==='Issued'&&String(b.issuedTo)===String(profile.id)))return showToast('Return all Balance In Hand books before new issue.');if(profile&&v243Office(profile)&&!v244RegularAllowed(profile,selected.size))return showToast('Only returned book replacements may be issued.');const date=el('biDate').value;const picked=bwRows().filter(r=>selected.has(r.id));if(!profile||!date||!picked.length||picked.length!==selected.size||picked.some(r=>!['Non Collected','Partial'].includes(r.status))){showToast('Select a profile, date and available books.');return;}el('biIssue').disabled=true;for(const r of picked){const b=[...state.books,...state.boxes].find(x=>String(x.id)===r.id);b.preIssueStatus=r.status;b.status='Issued';b.issuedTo=profile.id;b.issuedToName=profile.name;b.issueDate=date;}state.bookIssues=state.bookIssues||[];state.bookIssues.push({id:'BI_'+Date.now(),profileId:profile.id,name:profile.name,date,books:picked});delete drafts()[String(profile.id)];state.issueBookOwner='';saveState();showToast('Books issued successfully.');renderView();};}draw();}

    function buildBookIssue(){return `<div class="prof-subcontent-box"><div style="display:flex;align-items:flex-end;gap:6px;flex-wrap:nowrap"><div class="prof-field" style="flex:0 1 135px;min-width:0;margin:0"><label>Date</label><input type="date" id="biDate" style="width:100%;min-width:0;padding:5px;font-size:12px;box-sizing:border-box"></div><div class="prof-field" id="biNameWrap" style="position:relative;flex:1;min-width:0;margin:0"><label>Name</label><input id="biName" autocomplete="off" name="cm_book_profile_only" placeholder="Search profile" style="width:100%;min-width:0;padding:5px;font-size:12px;box-sizing:border-box"><div id="biNames" style="background:white;position:absolute;z-index:10;width:100%;max-height:200px;overflow:auto"></div></div><button type="button" id="biAdd" disabled class="po-btn-order" style="flex:none;padding:6px 10px">Add</button></div><div id="biPicker" class="hidden"><div style="border:1px solid #cbd5e1;padding:10px;margin:10px 0"><strong>Selected Books</strong><div id="biPicked"></div></div>${buildBooksWindow(true)}</div></div>`;}
    function bindBookIssue(){const el=id=>document.getElementById(id);el('biDate').value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);const input=el('biName'),list=el('biNames');input.oninput=()=>{delete input.dataset.profileId;el('biAdd').disabled=true;el('biPicker').classList.add('hidden');const q=input.value.trim().toLowerCase();list.innerHTML=q?state.profiles.filter(p=>p.status!=='Archive'&&String(p.name||'').toLowerCase().includes(q)).map(p=>`<button type="button" style="display:block;width:100%;text-align:left;padding:8px" data-bi-profile="${esc(p.id)}">${v197Highlight(p.name,q)} ${esc(p.mobile||'')}</button>`).join('')||'<div class="v169empty">No Matching Profile</div>':'';};list.onmousedown=e=>e.preventDefault();list.onclick=e=>{const p=state.profiles.find(p=>String(p.id)===e.target.closest("[data-bi-profile]")?.dataset.biProfile);if(p){input.value=p.name;input.dataset.profileId=String(p.id);state.issueBookOwner=String(p.id);saveState();el('biAdd').disabled=false;list.innerHTML='';el('biAdd').click();}};el('biNameWrap').onfocusout=e=>{if(!el('biNameWrap').contains(e.relatedTarget))list.innerHTML='';};el('appRoot').addEventListener('click',e=>{if(!el('biNameWrap')?.contains(e.target))list.innerHTML='';});let opened=false;el('biAdd').onclick=()=>{if(!state.profiles.some(p=>String(p.id)===input.dataset.profileId && p.name===input.value)){showToast('Select a profile name first.');return;}el('biPicker').classList.remove('hidden');if(!opened){opened=true;el('bwToolbar').hidden=true;bindBooksWindow(true);}el('bwSearch').dispatchEvent(new Event('input'));};const prior=state.profiles.find(p=>String(p.id)===state.issueBookOwner&&p.status!=='Archive');if(prior){input.value=prior.name;input.dataset.profileId=String(prior.id);el('biAdd').disabled=false;el('biAdd').click();}}

    function buildBookTabHtml() {
      ensureProfileStore();
      const bUi = state.bookUi;
      const activeSub = bUi.activeSub || "";
      const activeObj = BOOK_SUBHEADINGS.find(s => s.key === activeSub) || null;

      const subtabsHtml = `
        <div class="prof-subtabs-bar" style="margin-top:0;">
          ${BOOK_SUBHEADINGS.map(s => `
            <button
              type="button"
              class="bk-subtab-btn ${activeSub === s.key ? "active" : ""}"
              data-bk-subtab="${esc(s.key)}"
            >${esc(s.label)}</button>
          `).join("")}
        </div>`;

      let detailHtml = "";
      if (activeObj) {
        if (activeObj.key === "press_order") {
          detailHtml = buildPressOrderSectionHtml();
        } else if (activeObj.key === "partial_generate") {
          detailHtml = buildPartialGenerate();
        } else if (activeObj.key === "books") {
          detailHtml = buildBooksWindow();
        } else if (activeObj.key === "issued_books") { detailHtml = v85ReportHtml("books"); } else if (activeObj.key === "lost_books") { detailHtml = v263LostBooksHtml(); } else if (activeObj.key === "books_issue") { detailHtml = buildBookIssue();
        } else {
          detailHtml = `
            <div class="prof-subcontent-box">
              <div class="prof-sub-toolbar">
                <span class="prof-sub-title">${esc(activeObj.label)}</span>
              </div>
              <div class="prof-muted-note">${esc(activeObj.label)} section is ready. Specify fields or actions to add here.</div>
            </div>`;
        }
      }

      return `
        <div id="bookTabPanel" class="prof-panel bk-panel">
          ${subtabsHtml}
          ${detailHtml}
        </div>`;
    }

    function bindBookTabEvents() {
      ensureProfileStore();
      const bUi = state.bookUi;
      document.querySelectorAll("[data-bk-subtab]").forEach(btn => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-bk-subtab") || "";
          bUi.activeSub = bUi.activeSub === key ? "" : key;
          bUi.mainSub = bUi.activeSub || "press_order";
          saveState();
          renderView();
        });
      });

      if (bUi.activeSub === "press_order") {
        bindPressOrderEvents();
      } else if (bUi.activeSub === "partial_generate") { bindPartialGenerate(); pg177CreateControls(); } else if (bUi.activeSub === "books") { bindBooksWindow(); } else if (bUi.activeSub === "books_issue") { bindBookIssue(); } else if(bUi.activeSub==="issued_books"){v85BindReport("books");} else if(bUi.activeSub==="lost_books"){v263BindLostBooks();}
    }

    function billItemRanges(it){const m=String(it.leafRange).match(/^(\d+)-(\d+)$/);return m?[{start:+m[1],end:+m[2]}]:[];}
    function billRanges(b){const ranges=b.leafRanges||b.partialLeafRanges;if(ranges?.length)return ranges;const code=b.bookNo||b.boxNo;const item=(state.pressOrders||[]).flatMap(o=>o.items||[]).find(i=>i.displayCode===code);const m=String(item?.leafRange||'').match(/^(\d+)-(\d+)$/);return m?[{start:+m[1],end:+m[2]}]:[];}
    function billParse(s,allowed){const out=new Set();for(const part of s.split(',')){const m=part.trim().match(/^(\d+)(?:\s+(\d+))?$/);if(!m)return null;const a=+m[1],z=+(m[2]||m[1]);if(z<a||z-a>allowed.length)return null;for(let n=a;n<=z;n++){if(!allowed.includes(n))return null;out.add(n);}}return [...out].sort((a,b)=>a-b);}
    function v101Type(b){return b.billType||"Field";}
function v101Banks(){const last=(state.handovers||[]).at(-1), settled=Array.isArray(last?.settledBillIds)?new Set(last.settledBillIds.map(String)):null;return ["Field","Non Field"].map(t=>(state.bills||[]).filter(b=>v101Type(b)===t&&!(state.v182SettledBills||[]).includes(String(b.id))&&(!last||(settled?!settled.has(String(b.id)):Number(String(b.id).split("_").pop())>last.stamp))).reduce((a,b)=>a+(Number(b.summary?.bank)||0),0)+(Number(state.archiveBankAdjust?.[t==="Field"?0:1])||0));}
document.addEventListener('click',e=>{if(e.target.dataset.qrSave){const p=state.profiles.find(x=>String(x.id)===e.target.dataset.qrSave);if(p){p.qrDetails=document.getElementById('qr108').value;saveState();showToast('QR saved');}}if(e.target.dataset.qrCopy){const input=document.getElementById('qr108');input.select();try{document.execCommand('copy');}catch(_){showToast('Select and copy QR text');}}});
function v108List(root,arch,ret,q,from,to,kind){root.innerHTML='';const list=arch?(state.archivedBills||[]).filter(b=>!!b.isReturn===ret&&(ret||v101Type(b)===kind)):(state.bookReturns||[]);for(const b of list){const name=b.profileName||state.profiles.find(p=>String(p.id)===String(b.profileId))?.name||'',date=arch?b.archiveDate:b.date,d=date.includes('/')?date.split('/').reverse().join('-'):date;if(!name.toLowerCase().includes(q.toLowerCase())||(from&&d<from)||(to&&d>to))continue;const box=document.createElement('details');box.className='card';box.innerHTML=`<summary>${esc(name)} — ${esc(date)}</summary><p>${esc(b.archiveMode||'Non Collected Return')} ${esc(b.archiveNote||'')}</p>`+bxTable(['Serial','Type','Book','Status','Amount'],(b.lines||[]).map(l=>[l.serial,l.type,l.number,l.status,l.amount??'']))+(b.summary?bxTable(['Details','Amount'],Object.entries(b.summary)):'');if(!arch)box.append(v108ArchiveForm(b,true,()=>v108List(root,arch,ret,q,from,to,kind)));root.append(box);}}
function v112StockOK(b){const stamp=x=>Number(String(x.id).split('_').pop());const rows=bwRows();return (b.lines||[]).every(l=>{const r=rows.find(x=>String(x.id)===String(l.bookId));const book=[...state.books,...state.boxes].find(x=>String(x.id)===String(l.bookId));return r&&book&&!book.issuedTo&&['Non Collected','Partial','Collected'].includes(r.status)&&!(state.bookIssues||[]).some(i=>stamp(i)>stamp(b)&&i.books?.some(x=>String(x.id)===String(l.bookId)));});}
function v108Archive(b,mode,note,isReturn){
 if(!String(note||'').trim()){showToast('Note is required.');return false;} note=note.trim();
 if((mode==='Complete'||isReturn)&&!v112StockOK(b)){showToast('Complete Archive Not Allowed: returned book missing from stock or subsequently issued.');return false;}
 const p=state.profiles.find(x=>String(x.id)===String(b.profileId)), source=isReturn?state.bookReturns:state.bills;
 if(!source?.includes(b))return false;
 const restore=mode==='Complete'||isReturn, changes=[];
 if(restore){for(const l of b.lines||[]){const book=[...state.books,...state.boxes].find(x=>String(x.id)===String(l.bookId));let before=l.before;if(!before){const issue=(state.bookIssues||[]).filter(i=>String(i.profileId)===String(b.profileId)&&i.books?.some(r=>String(r.id)===String(l.bookId))&&Number(String(i.id).split('_').pop())<=Number(String(b.id).split('_').pop())).at(-1);if(!issue){showToast('Original issue record not found.');return false;}const prior=issue.books.find(r=>String(r.id)===String(l.bookId));before=JSON.parse(JSON.stringify(prior.b||book));before.status='Issued';before.issuedTo=b.profileId;before.issuedToName=b.profileName;before.issueDate=issue.date;if(!prior.b){before.collectedLeaves=(book.collectedLeaves||[]).filter(x=>!(l.leaves||[]).includes(x));before.remainingLeaves=[...new Set([...(book.remainingLeaves||[]),...(l.leaves||[])])].sort((a,b)=>a-b);}}changes.push([book,before]);}}
 if(!isReturn){const n=x=>Number(x)||0, ledger=p?.subData?.partner_ledger, entries=ledger?.entries||[];if(!p){showToast('Profile missing.');return false;}if(v101Type(b)==='Field'){const idx=entries.findIndex(e=>e.billId===b.id||e.id==='PL_'+b.id);const prev=b.ledgerBefore||entries[idx-1]||{advance:b.summary?.advance,balance:b.summary?.balance};const after=idx>=0?entries[idx]:{advance:n(b.summary?.advance)-n(b.summary?.advancePaid),balance:Math.max(0,n(b.summary?.balance)-n(b.summary?.balancePaid)+Math.max(0,n(b.summary?.net)-n(b.summary?.bank)-n(b.summary?.received)))};const da=n(after.advance)-n(prev.advance),db=n(after.balance)-n(prev.balance);if(idx<0&&!b.ledgerBefore){showToast('Matching ledger entry not found.');return false;}const base=JSON.parse(JSON.stringify(ledger||{entries:[]}));base.entries=(base.entries||[]).filter((e,i)=>i!==idx).map((e,i)=>i>=idx?{...e,advance:String(n(e.advance)-da),balance:String(n(e.balance)-db)}:e);base.advance=String(n(ledger?.advance)-da);base.balance=String(n(ledger?.balance)-db);p.subData.partner_ledger=base;if(state.profileUi.draftsByProfile?.[p.id])state.profileUi.draftsByProfile[p.id].partner_ledger=JSON.parse(JSON.stringify(base));}state.inHandCash=n(state.inHandCash)-n(b.handCash);state.inHandVoucher=n(state.inHandVoucher)-n(b.handVoucher);const last=(state.handovers||[]).at(-1);if(last&&(last.settledBillIds?.includes(String(b.id))||last.stamp>Number(String(b.id).split('_').pop()))){state.archiveBankAdjust=state.archiveBankAdjust||[0,0];state.archiveBankAdjust[v101Type(b)==='Field'?0:1]-=n(b.summary?.bank);}}

 for(const [book,before] of changes){Object.keys(book).forEach(k=>delete book[k]);Object.assign(book,before);}
 (state.archivedBills??=[]).push({...b,originalBillNo:b.billNo,billNo:undefined,archiveMode:mode,archiveNote:note,archiveDate:todayFormatted(),isReturn});source.splice(source.indexOf(b),1);saveState();return true;
}
function v108ArchiveForm(b,isReturn,done){const host=document.createElement('div');host.className='card';host.innerHTML='<strong>Archive</strong><select><option>Complete</option>'+(!isReturn?'<option>Summary Only</option>':'')+'</select><label>Note (Required) *</label><textarea required placeholder="Enter archive reason"></textarea><button>Done</button>';if(!v112StockOK(b)){host.querySelector('option').disabled=true;if(!isReturn)host.querySelector('select').value='Summary Only';else host.querySelector('button').disabled=true;const msg=document.createElement('p');msg.textContent='Complete Archive Not Allowed: returned book missing from stock or subsequently issued.';msg.style.color='red';host.append(msg);}host.querySelector('textarea').oninput=e=>e.target.setCustomValidity('');host.querySelector('button').onclick=()=>{const note=host.querySelector('textarea');if(!note.value.trim()){note.setCustomValidity('Note is required');note.reportValidity();note.focus();return;}if(confirm('Confirm archive and reverse related records?')&&v108Archive(b,host.querySelector('select').value,host.querySelector('textarea').value,isReturn))done();};return host;}
    function buildBillTab(){return `<div class="card"><div class="prof-subtabs-bar" style="margin:0 0 14px"><button type="button" class="prof-subtab-btn" style="font-size:13px;padding:8px 14px" id="blCreate">Create Bill</button><button type="button" class="prof-subtab-btn" style="font-size:13px;padding:8px 14px" id="blHistory">History</button><button class="prof-subtab-btn" id="blArchive">Archive</button><button class="prof-subtab-btn" id="blSearch">Search</button></div><div id="blHistoryBody" hidden></div><div id="blCreateBody" hidden><div class="v105-switch v105-bill"><button type="button" id="blField"><span>Field</span><small>Field Executive</small></button><button type="button" id="blNonField"><span>Non Field</span><small>Other Departments</small></button></div><div style="font-size:30px;font-weight:800;color:#1e3a8a;margin:16px 0 4px;font-variant-numeric:tabular-nums"><span id="blNumber"></span></div><div style="display:flex;gap:8px;align-items:end;margin:12px 0;flex-wrap:wrap"><div class="prof-field"><label>Date</label><input type="date" id="blDate"></div><div class="prof-field" id="blWrap" style="position:relative;flex:1"><label>Name</label><input id="blName" placeholder="Search profile" autocomplete="off" name="cm_bill_profile_only"><div id="blNames" style="position:absolute;background:white;z-index:20;width:100%;max-height:200px;overflow:auto"></div></div><button id="blAdd" class="po-btn-order" disabled>Add</button></div><div id="blBody"></div></div></div>`;}
    let v203Stash=null;window.addEventListener("pagehide",()=>v203Stash?.());
    function bindBillTab(){const el=id=>document.getElementById(id),name=el('blName'),list=el('blNames'),body=el('blBody');el("blSearch").onclick=()=>{el("blCreateBody").hidden=true;el("blHistoryBody").hidden=false;v116BillSearch(el("blHistoryBody"),openBill);};let profile=null,rows=[],specials=[],bank=0,cash=null,handCash="",handVoucher="",bankNote="",bankChecks=[],bookChecks=[],bankVerified=false,bookVerified=false,opened=null,kind="Field",zero=[false,false]; const non=()=>kind==="Non Field"; const eligible=p=>{const d=String(p?.subData?.work?.department||"").trim().replace(/\s+/g," ").toLowerCase();return (p.status!=='Archive'||[...state.books,...state.boxes].some(b=>String(b.issuedTo)===String(p.id)&&b.status==='Issued'))&&!!d&&(non()?d!=="field executive":d==="field executive");}; const invalidDepartment=()=>showToast("Error: Invalid Department for this Bill Type"); function choose(t){if(opened){renderView();document.getElementById("blCreate")?.click();document.getElementById(t==="Field"?"blField":"blNonField")?.click();return;}stash();loaded=false;draftId=null;kind=t;el("blField").classList.toggle("active",!non());el("blNonField").classList.toggle("active",non());name.value="";name.oninput();} el("blField").onclick=()=>choose("Field");el("blNonField").onclick=()=>choose("Non Field");el("blField").classList.add("active"); el("blNumber").textContent=String(Math.max(0,...(state.bills||[]).map(b=>Number(b.billNo)||0))+1).padStart(4,"0");el('blDate').value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);name.oninput=()=>{stash();loaded=false;draftId=null;attempted=false;profile=null;rows=[];specials=[];zero=[false,false];body.innerHTML='';el('blAdd').disabled=true;const q=name.value.trim().toLowerCase();list.innerHTML=q?state.profiles.filter(p=>eligible(p)&&String(p.name).toLowerCase().includes(q)).map(p=>`<button type="button" style="display:block;width:100%;text-align:left" data-bl-profile="${esc(p.id)}">${v197Highlight(p.name,q)}</button>`).join('')||'<div class="v169empty">No Matching Profile</div>':'';};name.onkeydown=e=>{const opts=Array.from(list.querySelectorAll('button[data-bl-profile]'));if(e.key==='Escape'){list.innerHTML='';return;}if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!opts.length)return;e.preventDefault();let i=opts.findIndex(b=>b.dataset.keyboardActive==='1');i=i<0?(e.key==='ArrowDown'?0:opts.length-1):(i+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;opts.forEach((b,j)=>{b.dataset.keyboardActive=j===i?'1':'0';b.style.background=j===i?'#dbeafe':'';b.style.color=j===i?'#1e3a8a':'';});opts[i].scrollIntoView({block:'nearest'});return;}if(e.key==='Enter'){e.preventDefault();const chosen=opts.find(b=>b.dataset.keyboardActive==='1')||(opts.length===1?opts[0]:null);if(chosen)chosen.click();if(profile&&!el('blAdd').disabled)el('blAdd').click();else if(state.profiles.some(p=>String(p.name).trim().toLowerCase()===name.value.trim().toLowerCase()&&!eligible(p)))invalidDepartment();}};list.onmousedown=e=>e.preventDefault();list.onclick=e=>{profile=state.profiles.find(p=>String(p.id)===e.target.closest("[data-bl-profile]")?.dataset.blProfile);if(profile&&!eligible(profile)){profile=null;el('blAdd').disabled=true;invalidDepartment();return;}if(profile){name.value=profile.name;list.innerHTML='';el('blAdd').disabled=false;}};el('blWrap').onfocusout=e=>{if(!el('blWrap').contains(e.relatedTarget))list.innerHTML='';};el('appRoot').onclick=e=>{if(!el('blWrap')?.contains(e.target))list.innerHTML='';};
    let v258AutoDebt=false,v258ManualZero=[false,false];
    let extension=0; let draftId=null,attempted=false,loaded=false;state.v149Pending??=[];v203Stash=stash;for(const ev of ["input","change","click"])el("blCreateBody").addEventListener(ev,()=>{if(loaded&&!opened)stash();});
    function v149Number(i){return String(Math.max(0,...(state.bills||[]).map(b=>Number(b.billNo)||0))+1+i).padStart(4,'0');}
    function stash(){if(opened||!profile||!loaded||!el("blDate"))return;const d={id:draftId||('D_'+Date.now()),profileId:profile.id,kind,extension,date:el('blDate').value,rows:rows.map(({b,...r})=>r),specials,bank,cash,handCash,handVoucher,bankNote,bankChecks,bookChecks,bankVerified,bookVerified,zero,autoDebt:v258AutoDebt,manualZero:v258ManualZero};draftId=d.id;const copy=JSON.parse(JSON.stringify(d));const i=state.v149Pending.findIndex(x=>x.id===d.id);if(i<0)state.v149Pending.push(copy);else state.v149Pending[i]=copy;saveState();}
    function reset(){extension=0;loaded=false;attempted=false;opened=null;draftId=null;profile=null;rows=[];specials=[];bank=0;cash=null;handCash=handVoucher=bankNote='';bankChecks=[];bookChecks=[];bankVerified=bookVerified=false;zero=[false,false];v258AutoDebt=false;v258ManualZero=[false,false];name.disabled=false;el('blDate').disabled=false;name.value='';name.oninput();el('blDate').value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);el('blNumber').textContent=v149Number(0);}
    function restore(d){reset();loaded=true;draftId=d.id;extension=d.extension||0;kind=d.kind;el('blField').classList.toggle('active',!non());el('blNonField').classList.toggle('active',non());profile=state.profiles.find(p=>String(p.id)===String(d.profileId));if(!profile)return showToast('Profile unavailable');name.value=profile.name;el('blDate').value=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);bankVerified=bookVerified=false;el('blAdd').disabled=false;({specials,bank,cash,handCash,handVoucher,bankNote,bankChecks,bookChecks,bankVerified,bookVerified,zero}=JSON.parse(JSON.stringify(d)));v258AutoDebt=!!d.autoDebt;v258ManualZero=Array.isArray(d.manualZero)?[...d.manualZero]:[...zero];bankNote=String(bankNote||'');bankVerified=bookVerified=false;bankChecks=[];bookChecks=[];rows=d.rows.map(r=>({...r,b:[...state.books,...state.boxes].find(b=>String(b.id)===String(r.id))})).filter(r=>r.b&&r.b.status==='Issued'&&String(r.b.issuedTo)===String(profile.id));el('blNumber').textContent=v149Number(0);if(rows.length)draw();}
    const tools149=document.createElement('div');tools149.className='v150-tools';tools149.innerHTML='<button type="button" id="v149Pending">Pending</button><button type="button" class="po-btn-order" id="v149New">New</button>';el('blNumber').parentElement.before(tools149);el('v149New').onclick=()=>{stash();reset();};el('v149Pending').onclick=()=>{stash();const dlg=document.createElement('dialog');dlg.style.cssText='max-width:90vw;border:1px solid #cbd5e1;border-radius:12px;padding:16px';dlg.className='v150-pending';dlg.innerHTML='<h3>Pending Bills</h3><div></div><button type="button">Close</button>';const out=dlg.querySelector('div');state.v149Pending.forEach((d,i)=>{const row=document.createElement('div'),b=document.createElement('button'),c=document.createElement('button');row.className='v150-pendingrow';b.textContent='Pending — '+(state.profiles.find(p=>String(p.id)===String(d.profileId))?.name||'Unknown');b.onclick=()=>{dlg.close();restore(d)};c.textContent='Cancel';c.onclick=()=>{if(confirm('Cancel pending bill?')){state.v149Pending=state.v149Pending.filter(x=>x.id!==d.id);saveState();if(draftId===d.id)reset();dlg.close();}};row.append(b,c);out.append(row);});if(!out.children.length)out.textContent='No pending bills';dlg.lastElementChild.onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal();};el('blNumber').textContent=v149Number(0);
    function v149Temp(){const b=document.createElement('button');b.type='button';b.textContent='TEMP';b.className=el('blSave').className+' v150-temp';b.style.marginRight='8px';el('blSave').before(b);b.onclick=()=>{if(rows.some(r=>r.status!=='Non Collected'&&!(+r.amount>0)))return showToast('Enter Amount for every Collected, Partial or Lost book');const d=document.createElement('dialog');d.style.cssText='max-width:90vw;border:1px solid #cbd5e1;border-radius:12px';const rr=fields.filter(([l,k])=>!non()||['total','net','bank'].includes(k)).map(([l,k])=>[l,summary()[k]??0]);const title='TEMPORARY BILL — '+profile.name+' — '+el('blDate').value;d.innerHTML='<h3>'+esc(title)+'</h3><table class="pl-table">'+rr.map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join('')+'</table>'+renderSheetActionToolbar('temp149')+'<button type="button" id="tempClose149">Close</button>';const bar=d.querySelector('[data-export-key]');if(bar)bar.onclick=e=>handleSheetAction(e,bar,title,['Details','Amount'],rr,sheetBase(title));d.querySelector('#tempClose149').onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();};}
    const money=n=>String(Math.round(Number(n)||0));
    const pct=v=>Number(String(v??'').replace('%','').trim())||0;
    const salary=()=>profile?.subData?.salary||{};
    const groupsAvail=()=>v253AvailableGroups(profile);
    const salKeys={G1:{commission:'generalCommissionOne',allowance:'generalAllowanceOne'},G2:{commission:'generalCommissionTwo',allowance:'generalAllowanceTwo'}};
    const salVal=(g,k)=>{const d=salary(),p=salKeys[g],o=salKeys[g==='G1'?'G2':'G1'];return String(d[p[k]]??'').trim()||(groupsAvail().length===1?String(d[o[k]]??'').trim():'');};
    const enabled=g=>groupsAvail().includes(g)&&salVal(g,'commission')!=='';
    function overdue(r){return non()?0:v236Days(r.b?.issueDate,el("blDate").value,r.group,extension);}
    function settlement(){const d=salary();const gross=g=>rows.filter(r=>r.group===g).reduce((a,r)=>a+(Number(r.amount)||0),0);const custom=specials.map(x=>{const collection=Number(x.amount)||0,commission=Math.round(collection*pct(x.percent)/100);return {...x,collection,commission,net:collection-commission};});const general=['G1','G2'].map((group,i)=>{const active=enabled(group),commissionPercent=pct(salVal(group,'commission')),allowancePercent=zero[i]?0:pct(salVal(group,'allowance')),collection=gross(group)-custom.filter(x=>x.group===group).reduce((a,x)=>a+x.collection,0),commission=Math.round(collection*commissionPercent/100),net=collection-commission,late=rows.filter(r=>r.group===group&&overdue(r)>0).reduce((a,r)=>a+(Number(r.amount)||0),0),allowance=Math.round(Math.max(0,net-late*(1-commissionPercent/100))*allowancePercent/100);return {group,active,collection,commissionPercent,commission,net,allowancePercent,allowance,final:net-allowance};});return {general,custom};}
    function settlementHtml(){if(non())return summaryHtml();return `<div class="card" style="margin-top:12px"><strong>Commission & Allowance</strong><div><label>G1 Allowance <select data-zero="0"><option value="allocated" ${!zero[0]?"selected":""}>Allocated Allowance</option><option value="zero" ${zero[0]?"selected":""}>Zero</option></select></label> <label>G2 Allowance <select data-zero="1"><option value="allocated" ${!zero[1]?"selected":""}>Allocated Allowance</option><option value="zero" ${zero[1]?"selected":""}>Zero</option></select></label></div><div class="pl-table-wrap"><table class="pl-table"><thead><tr><th>Details</th><th>General 1</th><th>General 2</th></tr></thead><tbody>${[['Allocated Commission','commissionPercent'],['Collection','collection'],['Commission Amount','commission'],['Net After Commission','net'],['Allocated Allowance','allowancePercent'],['Allowance','allowance'],['Net After Allowance','final']].map(([label,key])=>`<tr><td>${label}</td>${[0,1].map(i=>`<td id="blSet${i}${key}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>${specials.map((x,i)=>`<div class="card" style="margin-top:8px"><strong>${esc(x.name)}</strong><div class="pl-table-wrap"><table class="pl-table"><thead><tr><th>General</th><th>Allocated Commission</th><th>Collection</th><th>Commission Amount</th><th>Net After Commission</th></tr></thead><tbody><tr><td><select data-bl-special-group="${i}">${groupsAvail().map(g=>`<option ${x.group===g?'selected':''}>${g}</option>`).join('')}</select></td><td>${esc(x.percent)}%</td><td><input type="number" min="0" step="1" data-bl-special="${i}" value="${esc(x.amount)}" placeholder="Amount"></td><td id="blSpecialCommission${i}"></td><td id="blSpecialNet${i}"></td></tr></tbody></table></div></div>`).join('')}<div id="blSetWarning" style="color:#b91c1c"></div></div>${summaryHtml()}`;}
    function totals(){body.querySelectorAll('[data-v236-late]').forEach(n=>{const d=overdue(rows[+n.dataset.v236Late]);n.textContent=d>0?'Overdue '+d+' Days':'';});const sum=g=>rows.filter(r=>!g||r.group===g).reduce((s,r)=>s+(Number(r.amount)||0),0);for(const g of ['G1','G2','Total'])el('bl'+g).textContent=money(sum(g==='Total'?null:g));const x=settlement();x.general.forEach((r,i)=>Object.keys(r).forEach(k=>{const node=el('blSet'+i+k);if(node)node.textContent=r.active?(k.endsWith('Percent')?String(r[k])+'%':money(r[k])):'';}));x.custom.forEach((r,i)=>{el('blSpecialCommission'+i).textContent=r.amount===''?'':money(r.commission);el('blSpecialNet'+i).textContent=r.amount===''?'':money(r.net);});const bad=x.general.some(r=>r.collection<0||!r.active&&r.collection!==0)||x.custom.some(r=>r.collection<0||!Number.isFinite(r.collection)||r.collection>0&&!enabled(r.group));if(el('blSetWarning'))el('blSetWarning').textContent=attempted&&rows.some(r=>r.status!=='Non Collected'&&(!Number.isFinite(+r.amount)||+r.amount<=0))?'Enter Amount: every Collected, Partial or Lost book requires a positive amount.':bad?'Check allocated groups and special collection amounts.':'';el('blSave').disabled=(rows.length>0&&rows.every(r=>r.status==='Non Collected'))||(!non()&&bad)||!!el('blReturnTick')?.checked;const rp=el('blReturnPanel');if(rp){rp.hidden=!rows.length||rows.some(r=>r.status!=='Non Collected'||Number(r.amount)!==0);if(rp.hidden){el('blReturnTick').checked=false;el('blReturnConfirm').disabled=true;}}body.querySelectorAll('input[data-bl-amount]').forEach(n=>{const bad=attempted&&!(Number.isFinite(+n.value)&&+n.value>0);n.style.borderColor=bad?'#dc2626':'';n.setAttribute('aria-invalid',String(bad));});refreshSummary();}
    function draw(){rows.forEach(r=>{if(r.status==='Non Collected')r.amount='0';});body.innerHTML=rows.length?`${non()?'':`<details ${extension?'open':''}><summary>Extend ${extension?'+'+extension+' Days':''}</summary><label>Extension Days <input id="v236Extend" type="number" min="0" step="1" value="${extension}"></label></details>`}<div class="pl-table-wrap"><table class="pl-table"><thead><tr><th>Exclude</th><th>Book</th><th>Leaves</th><th>Collected</th><th>Amount</th>${non()?'':'<th>Group</th>'}</tr></thead><tbody>${rows.map((r,i)=>`${i===0||rows[i-1].type!==r.type?`<tr><th colspan="6">${esc(r.type)}</th></tr>`:''}<tr><td><input type="checkbox" data-bl-exclude="${i}"></td><td>${esc(r.serial)} ${esc(r.number)}</td><td>${esc(r.ranges.map(x=>x.start+'–'+x.end).join(', '))||'—'}</td><td><label><input type="checkbox" data-bl-col="${i}" ${r.status==='Collected'?'checked':''}> Collected</label>${r.status!=='Collected'?`<select data-bl-status="${i}"><option ${r.status==='Non Collected'?'selected':''}>Non Collected</option><option ${r.status==='Partial'?'selected':''}>Partial</option><option ${r.status==='Lost'?'selected':''}>Lost</option></select>`:''}${r.status==='Lost'?`<div class="v263-lost-edit"><textarea data-bl-lost-reason="${i}" maxlength="1000" placeholder="Lost reason / note">${esc(r.lostReason||'')}</textarea><button type="button" class="v263-pin-btn" data-bl-lost-pin="${i}">${r.lostDocument?'📎 '+esc(r.lostDocument.name||'Permission Document'):'📎 Attach Permission Document'}</button>${r.lostDocument?`<button type="button" class="v263-pin-btn" data-v263-doc="${esc(r.lostDocument.id||'')}">View Document</button>`:''}</div>`:''}</td><td>${r.status==='Non Collected'?'—':`<input style="width:90px" type="number" min="1" step="1" required placeholder="Enter Amount" data-bl-amount="${i}" value="${esc(r.amount)}"><small style="display:block;color:#b91c1c" data-v236-late="${i}"></small>`}</td>${non()?'':`<td><select data-bl-group="${i}">${groupsAvail().map(g=>`<option ${r.group===g?'selected':''}>${g}</option>`).join('')}</select></td>`}</tr>${r.status==='Partial'?`<tr><td colspan="6"><div style="display:flex;flex-wrap:wrap;gap:5px">${r.allowed.map(n=>`<span style="padding:3px;background:${r.picked.includes(n)?'#bbf7d0':'#f1f5f9'}">${n}</span>`).join('')||'Leaf numbers unavailable'}</div><input data-bl-leaves="${i}" placeholder="101 125, 130" value="${esc(r.text)}"><button data-bl-done="${i}">${r.done?'Done ✓':'Done'}</button></td></tr>`:''}`).join('')}</tbody></table></div><div style="text-align:right;padding:12px"><span ${non()?'hidden':''}>G1: <span id="blG1"></span> · G2: <span id="blG2"></span><br></span><strong>Total: ₹<span id="blTotal"></span></strong></div><div id="blReturnPanel" hidden><label><input type="checkbox" id="blReturnTick"> Return Non Collected Books</label> <button type="button" id="blReturnConfirm" disabled>Confirm Return</button></div>${settlementHtml()}<label class="v224note">Bill Note<textarea id="v224Note" placeholder="Reason / note"></textarea></label>`:'No issued books.';if(rows.length){if(el("v236Extend"))el("v236Extend").oninput=e=>{extension=Math.max(0,Math.floor(+e.target.value||0));totals();stash();};el("blDate").onchange=()=>{totals();stash();};totals();el('blSave').onclick=save;bindSummary();v149Temp();el('blReturnTick').onchange=()=>{el('blReturnConfirm').disabled=!el('blReturnTick').checked;totals();};el('blReturnConfirm').onclick=()=>{if(!eligible(profile)){invalidDepartment();return;}if(!profile||!el('blDate').value||!el('blReturnTick').checked||rows.some(r=>r.status!=='Non Collected'||Number(r.amount)!==0||r.b.status!=='Issued'||String(r.b.issuedTo)!==String(profile.id)))return;if(!confirm('Confirm return of selected books without collection?'))return;const lines=rows.map(r=>{const before=JSON.parse(JSON.stringify(r.b));r.b.status=(r.b.collectedLeaves||[]).length||r.b.partialLeafRanges?.length?'Partial':'Non Collected';if(r.status==='Lost'){r.b.status='Lost';r.b.lostLeaves=[...r.allowed];r.b.remainingLeaves=[];}if(r.b.partialLeafRanges?.length&&r.status!=='Lost'){const all=billRanges(r.b).flatMap(x=>Array.from({length:x.end-x.start+1},(_,i)=>+x.start+i));const done=new Set(r.b.collectedLeaves||[]);r.b.status=all.length&&all.every(n=>done.has(n))?'Collected':'Partial';r.b.remainingLeaves=all.filter(n=>!done.has(n));}if(r.status==='Non Collected'&&r.b.preIssueStatus==='Partial')r.b.status='Partial';delete r.b.preIssueStatus;delete r.b.issuedTo;delete r.b.issuedToName;return {before,bookId:r.id,type:r.type,serial:r.serial,number:r.number,status:r.status,stockStatus:r.b.status};});(state.bookReturns??=[]).push({id:'BR_'+Date.now(),date:el('blDate').value,profileId:profile.id,profileName:profile.name,lines});state.v149Pending=(state.v149Pending||[]).filter(d=>d.id!==draftId);draftId=null;loaded=false;saveState();showToast('Books returned successfully.');el('blAdd').click();};}}
    el('blAdd').onclick=()=>{if(!profile||!eligible(profile)||name.value!==profile.name){invalidDepartment();return;}const pending=state.v149Pending.find(d=>String(d.profileId)===String(profile.id)&&d.kind===kind);if(pending){restore(pending);return;}extension=0;loaded=true;attempted=false;zero=[false,false];bank=0;cash=null;handCash="";handVoucher="";bankNote="";bankChecks=[];bookChecks=[];bankVerified=false;bookVerified=false;specials=(non()?[]:(salary().customCommissionPlans||[])).filter(x=>String(x.name||'').trim()).map(x=>({name:x.name,percent:x.percent,amount:'',group:groupsAvail().length===1?groupsAvail()[0]:v253PlanGroup(x,salary())})).filter(x=>groupsAvail().includes(x.group));rows=bwRows().filter(r=>r.status==='Issued').map(r=>({...r,b:[...state.books,...state.boxes].find(b=>String(b.id)===r.id)})).filter(r=>String(r.b.issuedTo)===String(profile.id)).sort((a,b)=>a.type.localeCompare(b.type)||a.number.localeCompare(b.number,undefined,{numeric:true})).map(r=>{const ranges=billRanges(r.b),allowed=[...new Set(ranges.flatMap(x=>Array.from({length:Math.max(0,x.end-x.start+1)},(_,i)=>x.start+i)))].filter(n=>!(r.b.collectedLeaves||[]).includes(n));return {...r,ranges,allowed,status:'Collected',amount:'',group:groupsAvail()[0]||'G1',text:'',picked:[],done:false};});draw();};
    body.onkeydown=e=>{if(e.key!=='Enter'||e.isComposing)return;const order=['blSummarybank','blSummaryreceived','blHandVoucher'];const idx=order.indexOf(e.target.id);if(idx>=0){e.preventDefault();const next=el(order[idx+1]||'blSave');if(next){next.focus();if(next.tagName==='INPUT'){try{next.select();}catch(_){}}}return;}if(e.target.dataset.blAmount===undefined)return;e.preventDefault();const inputs=Array.from(body.querySelectorAll('input[data-bl-amount]:not(:disabled)'));const next=inputs[inputs.indexOf(e.target)+1];if(next){next.focus();next.select();}};body.oninput=e=>{const d=e.target.dataset;if(d.blSpecial!==undefined){specials[+d.blSpecial].amount=e.target.value===''?'':String(Math.round(Number(e.target.value)));totals();}if(d.blAmount!==undefined){rows[+d.blAmount].amount=e.target.value===''?'':String(Math.round(Number(e.target.value)));totals();}if(d.blLostReason!==undefined){rows[+d.blLostReason].lostReason=e.target.value;}if(d.blLeaves!==undefined){const r=rows[+d.blLeaves];r.text=e.target.value;r.done=false;}};body.onchange=e=>{const d=e.target.dataset;if(d.zero!==undefined){zero[+d.zero]=e.target.value==='zero';totals();return;}if(d.blSpecialGroup!==undefined){const sp=specials[+d.blSpecialGroup],ng=e.target.value,plans=salary().customCommissionPlans||[];const match=plans.find(p=>String(p.name||'').trim().toLowerCase()===String(sp.name||'').trim().toLowerCase()&&(groupsAvail().length===1?groupsAvail()[0]:v253PlanGroup(p,salary()))===ng);if(!match){showToast('No '+ng+' commission configured for '+sp.name+'.');e.target.value=sp.group;return;}sp.group=ng;sp.percent=match.percent;draw();}else if(d.blExclude!==undefined){if(e.target.isConnected){rows.splice(+d.blExclude,1);draw();}}else if(d.blCol!==undefined){rows[+d.blCol].status=e.target.checked?'Collected':'Non Collected';draw();}else if(d.blStatus!==undefined){rows[+d.blStatus].status=e.target.value;draw();}else if(d.blGroup!==undefined){rows[+d.blGroup].group=e.target.value;totals();}};body.onclick=e=>{if(e.target.dataset.blExclude!==undefined){const i=+e.target.dataset.blExclude;rows.splice(i,1);draw();return;}const i=e.target.dataset.blDone;if(i!==undefined){const r=rows[+i],p=billParse(r.text,r.allowed);if(!p?.length){showToast('Enter valid leaf numbers.');return;}r.picked=p;r.done=true;draw();}const lp=e.target.closest('[data-bl-lost-pin]');if(lp){const i=+lp.dataset.blLostPin;v263AttachLostDocument(rows[i]).then(doc=>{if(doc)draw();});}};
    function save(){
      const note=(el('v224Note')?.value||'').trim();
      if(!non()&&!v258AutoDebt&&zero.some((z,i)=>z&&pct(salVal(i?'G2':'G1','allowance'))>0)&&!note)return showToast('Bill Note is required when allowance is zero.');
      attempted=true;totals();
      if(rows.length&&rows.every(r=>r.status==='Non Collected'))return showToast('Use Confirm Return for books without collection.');
      if(rows.some(r=>r.status!=='Non Collected'&&(String(r.amount??'').trim()===''||!Number.isFinite(+r.amount)||+r.amount<=0)))return showToast('Enter Amount: every Collected, Partial or Lost book requires a positive amount.');
      if(!eligible(profile))return invalidDepartment();
      if(!non()&&(!v230Periods(profile).length||rows.some(r=>!v230Periods(profile).includes(r.group==='G2'?2:1))||specials.some(x=>!groupsAvail().includes(x.group))))return showToast('Select matching G1 / G2 periods in Profile before paying.');
      if(el('blSave').disabled)return;
      if(!non()){
        const seen=new Set();for(const x of specials){if(!(Number(x.amount)>0))continue;const key=String(x.name||'').trim().toLowerCase()+'|'+x.group;if(seen.has(key))return showToast('Duplicate special commission in '+x.group+': '+x.name);seen.add(key);}
      }
      const receipt=summary(),hc=Number(handCash),hv=Number(handVoucher);
      if(!Number.isFinite(hc)||!Number.isFinite(hv)||hc<0||hv<0||receipt.received<0||Math.abs(hc+hv-receipt.received)>0.005)return showToast('Cash and voucher must match Cash Received.');
      const commissionSettlement=non()?null:settlement();
      if(!profile||!el('blDate').value||!rows.length||rows.some(r=>r.b.status!=='Issued'||String(r.b.issuedTo)!==String(profile.id)||r.status==='Partial'&&!r.done||r.amount===''||!Number.isFinite(+r.amount)||+r.amount<0))return showToast('Complete amounts and partial leaf selection.');
      const lines=rows.map(r=>{
        const before=JSON.parse(JSON.stringify(r.b)),prior=r.b.collectedLeaves||[],picked=['Collected','Lost'].includes(r.status)?r.allowed:r.status==='Partial'?r.picked:[];
        if(state.books.includes(r.b)){
          r.b.collectedLeaves=[...new Set([...prior,...picked])].sort((a,b)=>a-b);
          r.b.status=r.status==='Non Collected'&&(prior.length||r.b.partialLeafRanges?.length)?'Partial':r.status==='Partial'&&r.allowed.length>0&&picked.length===r.allowed.length?'Collected':r.status;
          r.b.remainingLeaves=r.status==='Collected'?[]:r.allowed.filter(n=>!picked.includes(n));
        }else{
          r.b.collectedLeaves=[...new Set([...prior,...picked])];
          r.b.status=r.status==='Non Collected'&&(prior.length||r.b.partialLeafRanges?.length)?'Partial':r.status==='Partial'&&picked.length===r.allowed.length?'Collected':r.status;
        }
        if(r.b.partialLeafRanges?.length&&r.status!=='Lost'){
          const all=billRanges(r.b).flatMap(x=>Array.from({length:x.end-x.start+1},(_,i)=>+x.start+i)),done=new Set(r.b.collectedLeaves||[]);
          r.b.status=all.length&&all.every(n=>done.has(n))?'Collected':'Partial';r.b.remainingLeaves=all.filter(n=>!done.has(n));
        }
        if(r.status==='Non Collected'&&r.b.preIssueStatus==='Partial')r.b.status='Partial';
        delete r.b.preIssueStatus;delete r.b.issuedTo;delete r.b.issuedToName;
        return {before,bookId:r.id,serial:r.serial,type:r.type,number:r.number,status:r.status,stockStatus:r.b.status,leaves:picked,amount:+r.amount,group:r.group,lostReason:r.status==='Lost'?String(r.lostReason||'').trim().slice(0,1000):'',lostDocument:r.status==='Lost'?(r.lostDocument||null):null};
      });
      state.bills??=[];
      const date=el('blDate').value.split('-').reverse().join('/');
      const bill={id:'BL_'+Date.now(),billType:kind,billNo:v149Number(0),date,summary:receipt,handCash:hc,handVoucher:hv,bankChecks:[...bankChecks],bookChecks:[...bookChecks],bankVerified,bookVerified,bankNote:String(bankNote||'').trim(),profileId:profile.id,profileName:profile.name,lines,commissionSettlement,totalAmount:lines.reduce((s,r)=>s+r.amount,0),g1:lines.filter(r=>r.group==='G1').reduce((s,r)=>s+r.amount,0),g2:lines.filter(r=>r.group==='G2').reduce((s,r)=>s+r.amount,0),newDebt:receipt.newDebt||0,autoDeducted:receipt.autoDeducted||0,deductTotal:receipt.deductTotal||0,deductionReason:receipt.deductionReason||''};
      bill.currentDebt=non()?0:receipt.balancePaid;
      bill.note=note;bill.extension=non()?0:extension;bill.period=profile.period||null;bill.periods=v230Periods(profile);
      if(!non())bill.categoryFacts={department:'Field Executive',allocated:[pct(salVal('G1','allowance')),pct(salVal('G2','allowance'))],zero:[...zero],remaining:[...state.books,...state.boxes].filter(b=>b.status==='Issued'&&String(b.issuedTo)===String(profile.id)).length,remainingBookIds:state.books.filter(b=>b.status==='Issued'&&String(b.issuedTo)===String(profile.id)).map(b=>b.id),remainingBooks:state.books.filter(b=>b.status==='Issued'&&String(b.issuedTo)===String(profile.id)).map(b=>b.number??b.bookNo??b.serial??b.id)};
      bill.ledgerBefore=JSON.parse(JSON.stringify(profile.subData?.partner_ledger||{entries:[]}));
      if(!non()){
        const ledger=profile.subData.partner_ledger||{entries:[]};ledger.entries??=[];ledger.date=date;
        ledger.advance=String(receipt.closingAdvance);ledger.balance=String(receipt.closingBalance);
        ledger.entries.push({id:'PL_'+bill.id,date,advance:ledger.advance,balance:ledger.balance,billId:bill.id});
        profile.subData.partner_ledger=ledger;
        if(state.profileUi.draftsByProfile?.[profile.id])state.profileUi.draftsByProfile[profile.id].partner_ledger=JSON.parse(JSON.stringify(ledger));
        state.inHandCash=(Number(state.inHandCash)||0)+hc;state.inHandVoucher=(Number(state.inHandVoucher)||0)+hv;
      }
      state.bills.push(bill);state.v149Pending=(state.v149Pending||[]).filter(d=>d.id!==draftId);draftId=null;loaded=false;saveState();showToast('Bill paid.');openBill(bill);
    }
    function summary(){
      if(non()){const total=rows.reduce((a,r)=>a+(Number(r.amount)||0),0);return {total,net:total,bank,commission:0,allowance:0,received:0,advance:0,balance:0,advancePaid:0,balancePaid:0,newDebt:0,autoDeducted:0,deductTotal:0,deductionReason:''};}
      const x=settlement(),total=rows.reduce((a,r)=>a+(Number(r.amount)||0),0);
      const commission=[...x.general,...x.custom].reduce((a,r)=>a+r.commission,0),allowance=x.general.reduce((a,r)=>a+r.allowance,0),net=total-commission-allowance;
      let baseNet=net;
      if(v258AutoDebt){const applied=zero;zero=[...v258ManualZero];const original=settlement();zero=applied;baseNet=total-[...original.general,...original.custom].reduce((a,r)=>a+r.commission,0)-original.general.reduce((a,r)=>a+r.allowance,0);}
      const ledger=profile?.subData?.partner_ledger||{},last=ledger.entries?.at(-1)||ledger;
      const overdueDeduction=x.general.reduce((sum,g)=>sum+(rows.some(r=>r.group===g.group&&overdue(r)>0)?Math.max(0,Math.round(g.net*g.allowancePercent/100)-g.allowance):0),0);
      return {total,commission,allowance,net,bank,...v258BillMath({net,baseNet,bank,advance:parseNumericAmount(last.advance),balance:parseNumericAmount(last.balance??last.advanceBalance),cash,deductedAllowance:Math.max(0,net-baseNet),overdueDeduction})};
    }
    function v258SyncAuto(){
      if(non()||!profile||cash===null){if(v258AutoDebt)zero=[...v258ManualZero];v258AutoDebt=false;v258ManualZero=[...zero];return;}
      if(v258AutoDebt)zero=[...v258ManualZero];
      const x=settlement(),total=rows.reduce((s,r)=>s+(Number(r.amount)||0),0),net=total-[...x.general,...x.custom].reduce((s,r)=>s+r.commission,0)-x.general.reduce((s,r)=>s+r.allowance,0);
      const ledger=profile.subData?.partner_ledger||{},last=ledger.entries?.at(-1)||ledger,advance=Math.max(0,parseNumericAmount(last.advance)-parseNumericAmount(last.balance??last.advanceBalance));
      const shortage=Number(cash)<Math.max(0,net-bank-advance)-0.005;
      if(shortage){if(!v258AutoDebt)v258ManualZero=[...zero];zero=[true,true];v258AutoDebt=true;}
      else v258AutoDebt=false;
      body.querySelectorAll('[data-zero]').forEach((n,i)=>n.value=zero[i]?'zero':'allocated');
    }
    const v258OriginalTotals=totals;
    totals=function(){v258SyncAuto();return v258OriginalTotals();};
    body.addEventListener('change',e=>{if(e.target.dataset.zero!==undefined)v258ManualZero[+e.target.dataset.zero]=e.target.value==='zero';},true);
    const fields=[['Total','total'],['Commission','commission'],['Allowance','allowance'],['Net Amount','net'],['Bank','bank'],['Advance Due','advance'],['Balance Due','balance'],['Cash Receipt','received'],['Advance Paid','advancePaid'],['Balance Paid','balancePaid']];
    function summaryHtml(){if(non())return `<div class="card"><strong>Bill Summary</strong><table class="pl-table"><tr><td>Total Amount</td><td id="blSummarytotal"></td></tr><tr><td>Net Amount</td><td id="blSummarynet"></td></tr><tr><td>Bank</td><td><input type="number" min="0" id="blSummarybank"></td></tr></table><label><input type="checkbox" id="blBankCheck" ${bankVerified?"checked":""}> Bank Records Verified</label><input id="blBankNote" class="v252bill-note" placeholder="Note (optional)" value="${esc(bankNote)}" maxlength="500"><div id="blBankTimes"></div><label><input type="checkbox" id="blBookCheck" ${bookVerified?"disabled":""} ${bookVerified?"checked":""}> Book Records Verified</label><div id="blBookTimes"></div><button id="blSave">Paid</button></div>`;return `<div class="card" style="margin-top:12px"><strong>Bill Summary</strong><div style="display:flex;flex-wrap:wrap;gap:16px"><div style="flex:1;min-width:180px"><label><input type="checkbox" id="blBankCheck" ${bankVerified?'checked':''}> Bank Records Verified</label><input id="blBankNote" class="v252bill-note" placeholder="Note (optional)" value="${esc(bankNote)}" maxlength="500"><div id="blBankTimes"></div><label><input type="checkbox" id="blBookCheck" ${bookVerified?"disabled":""} ${bookVerified?'checked':''}> Book Records Verified</label><div id="blBookTimes"></div></div><table class="pl-table" style="flex:1;min-width:220px">${fields.map(([label,k])=>`<tr><td>${label}</td><td>${k==='bank'||k==='received'?`<input type="number" step="1" min="0" id="blSummary${k}" style="width:110px">`:`<span id="blSummary${k}"></span>`}</td></tr>`).join('')}</table></div></div><div class="card"><strong>Cash Receipt — Internal</strong><div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;margin-top:8px"><div class="prof-field" style="min-width:0"><label>In Hand Cash</label><input id="blHandCash" readonly tabindex="-1" style="width:100%;box-sizing:border-box" enterkeyhint="next" type="number" min="0" step="1" value="${esc(handCash)}"></div><div class="prof-field" style="min-width:0"><label>In Hand Voucher</label><input id="blHandVoucher" style="width:100%;box-sizing:border-box" enterkeyhint="done" type="number" min="0" step="1" value="${esc(handVoucher)}"></div></div><button id="blSave" class="po-btn-order">Paid</button></div>`;}
    function refreshSummary(){const x=summary();handCash=String(x.received-(Number(handVoucher)||0));if(el("blHandCash"))el("blHandCash").value=money(handCash);if(el("blHandDiff"))el("blHandDiff").textContent="Difference: "+money(x.received-(Number(handCash)||0)-(Number(handVoucher)||0));fields.forEach(([_,k])=>{const n=el('blSummary'+k);if(!n)return;const value=k==='balancePaid'&&x.deductionReason==='Debt'?`${money(x.newDebt)} + ${money(x.autoDeducted)} (${money(x.deductTotal)}) — Debt`:k==='balancePaid'&&x.deductionReason==='Overdue'?`${money(x.balancePaid)} — Overdue`:money(x[k]);if(n.tagName==='INPUT'){if(document.activeElement!==n)n.value=money(x[k]);}else n.textContent=value;});for(const [id,a] of [['blBankTimes',bankChecks.slice(-1)],['blBookTimes',[]]])if(el(id))el(id).innerHTML=a.map(t=>`<div>✓ ${esc(new Date(t).toLocaleString('en-IN'))}</div>`).join('')+(id==='blBankTimes'&&bankVerified&&bankNote?`<div class="v252bill-note-text">${esc(bankNote)}</div>`:'');}
    function bindSummary(){if(el('blBankNote'))el('blBankNote').oninput=e=>{bankNote=e.target.value;refreshSummary();};if(el("blHandVoucher"))el("blHandVoucher").oninput=e=>{handVoucher=e.target.value===''?'':String(Math.round(Number(e.target.value)||0));refreshSummary();};el('blSummarybank').oninput=e=>{bank=Math.round(Number(e.target.value)||0);cash=null;totals();};if(el('blSummaryreceived'))el('blSummaryreceived').oninput=e=>{cash=e.target.value===''?null:Math.round(Number(e.target.value)||0);totals();};for(const [id,a,k] of [['blBankCheck',bankChecks,'bank'],['blBookCheck',bookChecks,'book']])el(id).onchange=e=>{if(k==='bank'){if(e.target.checked){if(!a.length)a.push(new Date().toISOString());bankVerified=true;}else{a.length=0;bankVerified=false;}}else{bookVerified=true;e.target.checked=true;e.target.disabled=true;}refreshSummary();};}
    function billRows(b){const x=b.summary||{},debt=x.deductionReason==='Debt'?`${money(x.newDebt)} + ${money(x.autoDeducted)} (${money(x.deductTotal)}) — Debt`:null;return [['Bill No',b.billNo],['Date',b.date],['Name',b.profileName],['Bill Note',b.note||''],...fields.filter(([l,k])=>v101Type(b)==="Field"||["total","net","bank"].includes(k)).map(([l,k])=>[l,k==='balancePaid'&&debt?debt:k==='balancePaid'&&x.deductionReason==='Overdue'?money(x.balancePaid)+' — Overdue':x[k]??(k==='total'?b.totalAmount:'')])];}
    function actions(id,title,headers,rr){const root=el(id);root.innerHTML=renderSheetActionToolbar(id);const base=sheetBase(title+'_'+(id==='billExport'?rr[0]?.[1]||'bill':'history'));root.onclick=e=>handleSheetAction(e,root,title,headers,rr,base);}
    function openBill(b){setTimeout(()=>v252Letter(body,b),0);stash();loaded=false;el('blCreate').classList.add('active');el('blHistory').classList.remove('active');opened=b;kind=v101Type(b);el("blField").classList.toggle("active",!non());el("blNonField").classList.toggle("active",non());el('blHistoryBody').hidden=true;el('blCreateBody').hidden=false;el('blNumber').textContent=b.billNo;name.value=b.profileName;name.disabled=true;el('blDate').value=b.date.split('/').reverse().join('-');el('blDate').disabled=true;el('blAdd').disabled=true;body.innerHTML=`<div class="card"><h1 style="font-size:28px;text-align:center;margin:8px 0 18px">CM Memorial Centre Madavoor</h1><div style="display:flex;justify-content:space-between"><h2>Bill No. ${esc(b.billNo)}</h2><span>${esc(b.date)}</span></div><h3>${esc(b.profileName)} — ${esc(v101Type(b))}</h3><div class="pl-table-wrap"><table class="pl-table"><tr><th>Type</th><th>Book</th><th>Status</th><th>Leaves</th><th>Amount</th></tr>${(b.lines||[]).map(l=>`<tr><td>${esc(l.type)}</td><td>${esc(l.serial)} ${esc(l.number)}</td><td>${esc(l.status)}${l.status==='Lost'?v263DocPin(l.lostDocument?.id||''):''}</td><td>${esc((l.leaves||[]).join(", "))}</td><td>${esc(l.amount)}</td></tr>`).join("")}</table></div>${v263LostHistoryHtml(b)}${b.commissionSettlement?`<div class="card"><strong>Commission & Allowance</strong><table class="pl-table"><tr><th>Plan</th><th>Collection</th><th>Commission</th><th>Allowance</th><th>Net</th></tr>${[...(b.commissionSettlement.general||[]),...(b.commissionSettlement.custom||[])].map(x=>`<tr><td>${esc(x.name||x.group)}</td><td>${esc(x.collection)}</td><td>${esc(x.commission)}</td><td>${esc(x.allowance??0)}</td><td>${esc(x.final??x.net)}</td></tr>`).join("")}</table></div>`:""}<table class="pl-table">${billRows(b).slice(3).map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>${['bank','book'].map(k=>`<div><label><input type="checkbox" id="old${k}" ${k==='bank'||(k==='book'&&b.bookVerified)?'disabled':''} ${b[k+'Verified']?'checked':''}> ${k==='bank'?'Bank':'Book'} Records Verified</label><div>${(k==='bank'?(b.bankChecks||[]).slice(-1):[]).map(t=>`<div>✓ ${esc(new Date(t).toLocaleString('en-IN'))}</div>`).join('')}${k==='bank'&&b.bankNote?`<div class="v252bill-note-text">${esc(b.bankNote)}</div>`:''}</div></div>`).join('')}<p>Paid</p><div id="billExport"></div></div>`;for(const k of ['bank','book'])el('old'+k).onchange=e=>{if(k==='bank'&&b!==(state.bills||[]).filter(x=>String(x.profileId)===String(b.profileId)).at(-1)){openBill(b);return;}b[k+'Verified']=k==='book'?true:e.target.checked;if(k==='bank'&&e.target.checked)(b.bankChecks??=[]).push(new Date().toISOString());saveState();if(k==='book'){e.target.checked=true;e.target.disabled=true;}else{e.target.closest('label').nextElementSibling.textContent=(b.bankChecks||[]).length?'✓ '+new Date(b.bankChecks.at(-1)).toLocaleString('en-IN'):'';}};actions('billExport','CM Memorial Centre Madavoor',['Details','Amount / Value'],billRows(b));body.append(v108ArchiveForm(b,false,()=>{renderView();document.getElementById('blArchive')?.click();}));}
    el('blCreate').onclick=()=>{if(opened){renderView();document.getElementById('blCreate')?.click();return;}el('blCreate').classList.add('active');el('blHistory').classList.remove('active');el('blHistoryBody').hidden=true;el('blCreateBody').hidden=false;};el('blHistory').onclick=()=>{el('blHistory').classList.add('active');el('blCreate').classList.remove('active');el('blCreateBody').hidden=true;el('blHistoryBody').hidden=false;const today=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);el('blHistoryBody').innerHTML=`<div class="card"><select id="blHistType"><option>Field</option><option>Non Field</option><option>Non Collected</option></select><input id="blHistNo" placeholder="Bill Number"><input id="blHistName" placeholder="Profile Name"><label>From Date <input type="date" id="blFrom" value="${today}"></label><label>To Date <input type="date" id="blTo" value="${today}"></label><div id="historyExport"></div><div id="historyRows"></div></div>`;function drawHistory(){if(el('blHistType').value==='Non Collected'){v108List(el('historyRows'),false,true,el('blHistName').value,el('blFrom').value,el('blTo').value);return;}const rr=[...(state.bills||[]),...(state.archivedBills||[]).filter(b=>!b.isReturn)].filter(b=>{const d=b.date.split('/').reverse().join('-');return v101Type(b)===el('blHistType').value&&(!el('blHistNo').value||Number(b.billNo||b.originalBillNo)===Number(el('blHistNo').value))&&String(b.profileName).toLowerCase().includes(el('blHistName').value.toLowerCase())&&(!el('blFrom').value||d>=el('blFrom').value)&&(!el('blTo').value||d<=el('blTo').value);}).slice().reverse();el('historyRows').innerHTML=rr.map(b=>`<div class="card"><button data-history-id="${esc(b.id)}">Bill ${esc(b.billNo||b.originalBillNo||"—")} — ${esc(b.date)} — ${esc(b.profileName)}</button>${b.archiveMode?`<div style="color:#b91c1c;font-weight:bold">ARCHIVED<br>${esc(b.archiveMode)}</div>`:""}<table class="pl-table">${fields.map(([l,k])=>`<tr><td>${l}</td><td>${esc(b.summary?.[k]??(k==='total'?b.totalAmount:''))}</td></tr>`).join('')}</table></div>`).join('')||'No bills';actions('historyExport','CM Memorial Center Mudavoor — Bill History',['Bill No','Date','Name',...fields.map(f=>f[0])],rr.map(b=>[b.billNo,b.date,b.profileName,...fields.map(f=>b.summary?.[f[1]]??'')]));};el('blHistType').onchange=drawHistory;for(const id of ['blHistNo','blHistName'])el(id).oninput=()=>{el('blFrom').value='';el('blTo').value='';drawHistory();};el('blFrom').onchange=drawHistory;el('blTo').onchange=drawHistory;el('historyRows').onclick=e=>{const b=[...(state.bills||[]),...(state.archivedBills||[])].find(b=>b.id===e.target.dataset.historyId);if(b?.archiveMode){const target=el("historyRows");target.innerHTML="";v108List(target,true,false,b.profileName,b.archiveDate.split("/").reverse().join("-"),b.archiveDate.split("/").reverse().join("-"),v101Type(b));}else if(b)openBill(b);};drawHistory();};el("blArchive").onclick=()=>{el("blCreateBody").hidden=true;el("blHistoryBody").hidden=false;el("blHistoryBody").innerHTML=`<select id="a108Type"><option>Field</option><option>Non Field</option><option>Non Collected</option></select><input id="a108Name" placeholder="Profile Name"><input id="a108From" type="date"><input id="a108To" type="date"><div id="a108Rows"></div>`;const draw=()=>v108List(el("a108Rows"),true,el("a108Type").value==="Non Collected",el("a108Name").value,el("a108From").value,el("a108To").value,el("a108Type").value);for(const id of ["a108Type","a108Name","a108From","a108To"])el(id).oninput=draw;draw();};}


    function buildSearchTab(){return `<div class="card"><div class="prof-subtabs-bar">${['Locations','Book Number','Leaf Number'].map((x,i)=>`<button type="button" class="prof-subtab-btn" data-search-mode="${i}">${x}</button>`).join('')}</div><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><div class="prof-field" style="margin:6px 0;width:180px;max-width:100%"><label id="cmSearchLabel">Location</label><input id="cmSearchQuery" autocomplete="off" placeholder="Enter location" list="cmSearchLocations"><datalist id="cmSearchLocations"></datalist></div><div id="cmSearchResults" aria-live="polite" style="margin:4px 0;font-size:13px;flex:1;min-width:150px"></div></div><div id="cmLocationStructure" style="display:flex;flex-direction:column;gap:4px;margin-top:6px"></div></div>`;}
    let cmSearchSelectedMode=0;
    function bindSearchTab(){const el=id=>document.getElementById(id), input=el('cmSearchQuery'), buttons=[...document.querySelectorAll('[data-search-mode]')];let mode=cmSearchSelectedMode;const fields=['workCountry','workState','workDistrict','workLocalBodyType','workLocalBody','workPinNumber','workWardOrDivision','workArea'];const values=(p,k)=>String(p.subData?.work?.[k]||'').split(',').map(x=>x.trim()).filter(Boolean);const locations=p=>fields.flatMap(k=>values(p,k));const structure=el('cmLocationStructure');const labels=['Country','State','District','Local Type','Local Body','PIN Number','Ward / Division','Area'];structure.innerHTML=fields.map((k,i)=>`<div class="prof-field" style="display:grid;grid-template-columns:minmax(90px,150px) minmax(0,1fr);gap:4px 8px;align-items:center;width:100%;margin:0"><label style="grid-column:1">${labels[i]}</label><input style="grid-column:1;width:100%;min-height:30px;padding:4px 7px" data-location-field="${k}" list="cmLoc${i}" placeholder="${labels[i]}"><datalist id="cmLoc${i}">${[...new Set((state.profiles||[]).flatMap(p=>values(p,k)))].sort().map(x=>`<option value="${esc(x)}"></option>`).join('')}</datalist><div style="grid-column:2;grid-row:1 / span 2;font-size:13px;overflow-wrap:anywhere" data-location-results="${k}" aria-live="polite"></div></div>`).join('');const filters=[...structure.querySelectorAll('input')];filters.forEach(f=>f.oninput=()=>draw());const norm=x=>String(x||'').trim().toLowerCase().replace(/\s+/g,' ');const bookNorm=x=>norm(x).replace(/\s+/g,'').replace(/^0+(?=\d)/,'');const locNorm=x=>norm(x).replace(/\bcalicut\b/g,'kozhikode').replace(/കോഴിക്കോട്/g,'kozhikode');el('cmSearchLocations').innerHTML=[...new Set((state.profiles||[]).flatMap(locations))].sort().map(x=>`<option value="${esc(x)}"></option>`).join('');function draw(){const q=input.value.trim();for(const f of filters){const k=f.dataset.locationField,out=structure.querySelector(`[data-location-results="${k}"]`),v=f.value.trim()||q;if(!out)continue;const hits=mode===0&&v?(state.profiles||[]).flatMap(p=>values(p,k).filter(x=>locNorm(x).includes(locNorm(v))).map(x=>({name:p.name,location:x}))):[];out.innerHTML=hits.map(h=>`<div style="padding:2px 0">${esc(h.location)} — <strong>${esc(h.name)}</strong></div>`).join('')||(mode===0&&f.value.trim()?'<small>No matching profiles</small>':'');}if(mode===0){el('cmSearchResults').innerHTML='';return;}if(!q){el('cmSearchResults').innerHTML='';return;}let rows=[],headers;if(mode===0){}else{headers=['Profile Name','Book Type','Serial','Book Number','Leaf Range','Status'];for(const r of bwRows()){const b=[...(state.books||[]),...(state.boxes||[])].find(x=>String(x.id)===r.id);if(!b||r.status!=='Issued')continue;const ranges=billRanges(b);const hit=mode===1?[r.number,r.code].some(x=>bookNorm(x)===bookNorm(q)):/^\d+$/.test(q)&&ranges.some(x=>+q>=Number(x.start)&&+q<=Number(x.end));if(!hit)continue;const p=(state.profiles||[]).find(x=>String(x.id)===String(b.issuedTo));rows.push([p?.name||b.issuedToName||'Unknown profile',r.type,r.serial,r.number,ranges.map(x=>`${x.start}–${x.end}`).join(', '),r.status]);}}el('cmSearchResults').innerHTML=rows.length?rows.map(r=>`<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:4px 0;border-bottom:1px solid #ddd"><strong>${esc(r[0])}</strong><span>${esc(r[1])} · ${esc(r[2])} · Book ${esc(r[3])} · Leaves ${esc(r[4])} · ${esc(r[5])}</span></div>`).join(''):'<small>No matching issued books</small>';}function select(i){mode=i;cmSearchSelectedMode=i;structure.style.display=i===0?'flex':'none';filters.forEach(f=>f.value='');buttons.forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(i===j));});el('cmSearchLabel').textContent=['Location','Book Number','Leaf Number'][i];input.placeholder='Enter '+el('cmSearchLabel').textContent.toLowerCase();input.value='';input.removeAttribute('list');draw();}buttons.forEach((b,i)=>b.onclick=()=>select(i));input.oninput=draw;select(cmSearchSelectedMode);}
function bxStore(){return state.boxManagement??={types:[],stock:{},hold:{},customers:[],moves:[],sheets:[]};}
function bxBucket(obj,t){return obj[t]??={Fresh:0,Used:0,Damaged:0};}
function bxTotal(b){return Object.values(b||{}).reduce((s,n)=>s+Number(n||0),0);}
function bxTable(h,r){r=v160Rows(h,r);return `<div class="pl-table-wrap"><table class="pl-table"><thead><tr>${h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${r.map(a=>`<tr>${a.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
function bxOverview(){const b=bxStore();return b.types.length?b.types.map(t=>{const a=b.stock[t]||{};return `<div class="ov-type-block"><div class="ov-type-name">${esc(t)} <span style="float:right">Total: ${bxTotal(a)}</span></div><div class="ov-mini-grid-3">${['Fresh','Used','Damaged'].map(k=>`<div class="ov-cell"><div class="ov-cell-lbl">${k}</div><div class="ov-cell-val">${Number(a[k])||0}</div></div>`).join('')}</div></div>`;}).join(''):'<div>No Box Types created yet.</div>'; }
function bxProfile(id){const b=bxStore(),h=b.hold[id]||{};return bxTable(['Box Type','Fresh','Used','Damaged','Total'],b.types.map(t=>[t,...['Fresh','Used','Damaged'].map(k=>h[t]?.[k]||0),bxTotal(h[t])]));}
function buildBoxManagement(){return `<div class="prof-subcontent-box"><div class="prof-subtabs-bar">${[['Purchase Box',0],['Boxes',5],['Profile Issue',1],['Box Return',2],['Customers',3],['Issued Box',6],['Collection Tracking',7]].map(([x,i])=>`<button class="bk-subtab-btn" data-bxtab="${i}">${x}</button>`).join('')}</div><div id="bxBody"></div></div>`;}
function bindBoxManagement(){const b=bxStore(),root=document.getElementById('bxBody'),$=id=>document.getElementById(id),reasons=['Fresh','Used','Damaged'],today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);let tab=-1,pid='',customer=null;const profile=()=>state.profiles.find(p=>String(p.id)===pid),hold=()=>b.hold[pid]??={},date=()=>`<label>Date <input id="bxDate" type="date" value="${today()}"></label>`,field=(id,label,type='text')=>`<label>${label}<input id="${id}" type="${type}"></label>`,pick=()=>`<label>Profile Name<input id="bxName" autocomplete="off" name="cm_box_profile_only" value="${esc(profile()?.name||'')}"></label><div id="bxNames"></div>`,button=(id,label)=>`<button id="${id}" type="button">${label}</button>`,fail=m=>showToast(m),save=(m)=>{saveState();showToast(m);draw();if(state.overviewRibbonOpen){const card=$('cardBox');if(card){card.querySelector('.ov-big-num').textContent=b.types.reduce((s,t)=>s+bxTotal(b.stock[t]),0);const d=card.querySelector('.ov-details');if(d)d.innerHTML=bxOverview();}}};
function bindPick(cb){const input=$('bxName'),list=$('bxNames');if(!input)return;let opts=[],idx=-1;input.oninput=()=>{pid='';idx=-1;opts=state.profiles.filter(p=>(tab!==1||p.status!=='Archive')&&(tab!==2||bxTotal(b.hold[p.id])>0||Object.values(b.hold[p.id]||{}).some(x=>bxTotal(x)>0))&&input.value.trim()&&String(p.name).toLowerCase().includes(input.value.trim().toLowerCase()));list.innerHTML=opts.map((p,i)=>`<button data-bxp="${i}" style="display:block;width:100%;text-align:left">${v197Highlight(p.name,input.value)}</button>`).join('')||(input.value.trim()?'<div class="v169empty">No Matching Profile</div>':'');};const choose=i=>{if(!opts[i])return;pid=String(opts[i].id);input.value=opts[i].name;list.innerHTML='';cb();};list.onmousedown=e=>e.preventDefault();list.onclick=e=>{if(e.target.dataset.bxp!==undefined)choose(+e.target.dataset.bxp)};input.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!opts.length)return;e.preventDefault();idx=(idx+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;[...list.children].forEach((x,i)=>x.style.background=i===idx?'#dbeafe':'');}if(e.key==='Enter'&&list.children.length&&(idx>=0||opts.length===1)){e.preventDefault();choose(idx<0?0:idx)}};input.onblur=()=>setTimeout(()=>list.innerHTML='',150);}
function grid(source,ret=false){return `<div class="pl-table-wrap"><table class="pl-table"><tr><th>Box Type</th><th>Available</th>${(ret?reasons:['Fresh','Used']).map(k=>`<th>${k}</th>`).join('')}</tr>${b.types.map((t,i)=>`<tr><td>${esc(t)}</td><td>${bxTotal(source[t])}</td>${(ret?reasons:['Fresh','Used']).map(k=>`<td><input type="number" min="0" step="1" data-bxqty="${i}" data-reason="${k}" placeholder="0" style="width:75px"></td>`).join('')}</tr>`).join('')}</table></div>`;}
function transfer(source,dest,ret=false){let changes=[];for(const el of root.querySelectorAll('[data-bxqty]')){let n=Number(el.value||0),t=b.types[+el.dataset.bxqty],k=el.dataset.reason;if(!Number.isInteger(n)||n<0)return fail('Invalid count');if(n)changes.push({t,k,n});}if(!changes.length)return fail('Enter count');for(const t of b.types){let a=changes.filter(x=>x.t===t);if(ret?a.reduce((s,x)=>s+x.n,0)>bxTotal(source[t]):a.some(x=>x.n>(source[t]?.[x.k]||0)))return fail('Insufficient stock: '+t);}if(tab===1&&!ret&&v247Office(pid)){const db=v247DB(),cfg=(db.serialConfig??={});let start=cfg[pid];if(!start){const raw=prompt('Starting serial for this profile (e.g. O1-1)');const m=raw?.trim().toUpperCase().match(/^([A-Z0-9]+)-(\d+)$/);if(!m)return fail('Enter valid starting serial');if(Object.entries(cfg).some(([key,v])=>key!==String(pid)&&v.prefix===m[1]))return fail('Prefix belongs to another profile');start={prefix:m[1],next:Number(m[2])};}let next=start.next;const records=[];for(const {t,k,n} of changes)for(let i=0;i<n;i++){const no=start.prefix+'-'+next++;if(db.serials.some(x=>x.no===no))return fail('Duplicate '+no);records.push({uid:v94Id(),no,pid,cid:'',t,k});}if(!confirm('Issue serials '+records[0].no+' to '+records.at(-1).no+'?'))return;db.serials.push(...records);cfg[pid]={prefix:start.prefix,next};}for(const change of changes){const {t,k,n}=change;let s=bxBucket(source,t),d=bxBucket(dest,t);if(ret){let left=n;change.from={};for(const r of reasons){let take=Math.min(left,s[r]);s[r]-=take;left-=take;change.from[r]=take;}}else s[k]-=n;d[k]+=n;}b.moves.push({date:$('bxDate')?.value||today(),profileId:pid,customerId:customer?.id||'',action:ret?'Return':'Issue',changes});if(tab===1&&!ret){delete (state.issueDraftBoxes??={})[pid];state.issueBoxOwner='';pid='';}save('Saved');}
function exports(id,title,h,rows){const x=$(id);x.innerHTML=renderSheetActionToolbar(id);x.onclick=e=>handleSheetAction(e,x,title,h,rows,sheetBase(title));}
let purchaseTab='', purchaseExpanded=false, purchaseFrom='', purchaseTo='';
function purchase(){
 b.orders??=[]; b.vendors??=[];
 root.innerHTML=`<div class="prof-subtabs-bar"><button id="bxPO" class="po-subtab-btn ${purchaseTab==='order'?'active':''}">Purchase Order Box</button><button id="bxPS" class="po-subtab-btn ${purchaseTab==='status'?'active':''}">Status</button></div><div id="bxPurchaseBody"></div>`;
 $('bxPO').onclick=()=>{purchaseTab='order';purchase()};$('bxPS').onclick=()=>{purchaseTab='status';purchase()};const body=$('bxPurchaseBody');
 if(!purchaseTab)return;
 const money=n=>Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
 if(purchaseTab==='status'){
 const filtered=!!(purchaseFrom||purchaseTo), inRange=d=>!!d&&(!purchaseFrom||d>=purchaseFrom)&&(!purchaseTo||d<=purchaseTo);
 const allOrders=[...b.orders].sort((a,z)=>String(z.date).localeCompare(String(a.date))||String(z.createdAt||'').localeCompare(String(a.createdAt||'')));
 const orders=filtered?allOrders.filter(o=>inRange(o.date)||inRange(o.receivedDate)):purchaseExpanded?allOrders:allOrders.slice(0,1);
 const rows=orders.flatMap(o=>['Order','Receive'].flatMap((act,k)=>{const d=k?o.receivedDate:o.date;if(filtered&&!inRange(d))return [];if(!d)return [[act,'','','','','','']];return [[act,d,o.vendor,o.items.map(i=>i.type).join(' / '),o.items.map(i=>i.count).join(' / '),o.items.map(i=>money(i.count*i.rate)).join(' / '),money(o.items.reduce((s,i)=>s+i.count*i.rate,0))]];}));
 body.innerHTML=`<div class="bx-filter"><label>From Date<input id="bxFrom" type="date" value="${purchaseFrom}"></label><label>To Date<input id="bxTo" type="date" value="${purchaseTo}"></label><button id="bxReset" type="button">Clear</button><button id="bxExpand" type="button" aria-expanded="${purchaseExpanded}">${purchaseExpanded?'Collapse':'Expand all'}</button></div><div id="bxExport"></div><div class="pl-table-wrap"><table class="pl-table"><thead><tr>${['Action','Date','Vendor','Box Type','Count','Amount'].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${orders.map((o,j)=>['Order','Receive'].map((act,k)=>{if(filtered&&!inRange(k?o.receivedDate:o.date))return '';let visible=!k||o.receivedDate;return `<tr><td>${k?`<button class="po-btn-receive" data-bxreceive="${j}" ${o.receivedDate?'disabled':''}>Receive</button>`:`<button class="po-btn-order" disabled>Order</button>${o.receivedDate?'':` <button class="po-status-delete-icon" data-bxdelete="${j}" title="Delete order">🗑</button>`}`}</td><td>${esc(k?o.receivedDate||'':o.date)}</td><td>${visible?esc(o.vendor):''}</td><td>${visible?o.items.map(i=>`<div>${esc(i.type)}</div>`).join(''):''}</td><td>${visible?o.items.map(i=>`<div>${i.count}</div>`).join(''):''}</td><td style="text-align:right">${visible?o.items.map(i=>`<div>${money(i.count*i.rate)}</div>`).join('')+`<strong style="display:inline-block;border:1px solid #94a3b8;border-radius:999px;padding:3px 9px">${money(o.items.reduce((s,i)=>s+i.count*i.rate,0))}</strong>`:''}</td></tr>`}).join('')).join('')}</tbody></table></div>`;
 $('bxFrom').onchange=()=>{purchaseFrom=$('bxFrom').value;purchase();};$('bxTo').onchange=()=>{purchaseTo=$('bxTo').value;purchase();};$('bxReset').onclick=()=>{purchaseFrom=purchaseTo='';purchase();};$('bxExpand').onclick=()=>{purchaseExpanded=!purchaseExpanded;purchase();};
 if(!orders.length)body.querySelector('tbody').innerHTML='<tr><td colspan="6">No matching purchase records.</td></tr>';
 exports('bxExport','Purchase Box Status',['Action','Date','Vendor','Type','Count','Amount','Total'],rows);
 body.querySelectorAll('[data-bxreceive]').forEach(el=>el.onclick=()=>{let o=orders[+el.dataset.bxreceive];if(o.receivedDate)return;o.receivedDate=today();o.receivedAt=new Date().toISOString();for(const i of o.items){bxBucket(b.stock,i.type).Fresh+=i.count;b.moves.push({action:'Purchase',date:o.receivedDate,vendor:o.vendor,...i,orderId:o.id});}save('Boxes received');});
 body.querySelectorAll('[data-bxdelete]').forEach(el=>el.onclick=()=>{let o=orders[+el.dataset.bxdelete];if(!o||o.receivedDate)return;if(confirm('Delete this pending purchase order?')){b.orders=b.orders.filter(x=>x.id!==o.id);save('Order deleted');}});return;
 }
 const selected=new Map();let vendors=[...new Set([...b.vendors,...b.moves.map(m=>m.vendor),...b.orders.map(o=>o.vendor)].filter(Boolean))];
 body.innerHTML=`<div class="po-form-grid"><div class="prof-field"><label>Date</label><input id="bxDate" type="date" value="${today()}"></div><div class="prof-field po-pop-wrap"><label>Vendor Name</label><input id="bxVendor" autocomplete="off" enterkeyhint="next"><div id="bxVendorList" style="position:absolute;z-index:20;background:white;width:100%;box-shadow:0 2px 8px #0002"></div></div><div class="prof-field"><label>Box Type</label><button id="bxTypeToggle" type="button" class="po-subtab-btn">Click to view / create type...</button><div id="bxTypes" hidden><div id="bxTypeList"></div><input id="bxNew" placeholder="New Box Type"><button id="bxCreateType" type="button" class="po-btn-order">Create Type</button></div></div><div class="prof-field"><label>Box Count</label><div id="bxCounts"></div></div><div class="prof-field"><label>Amount per Box</label><div id="bxRates"></div></div><div class="prof-field"><label>Total</label><div id="bxTotals"></div></div></div><div class="po-action-row"><button id="bxOrder" class="po-btn-order">Order</button><button id="bxClear" class="po-btn-delete">Delete</button></div>`;
 const v=$('bxVendor'),list=$('bxVendorList');list.className='v140vendors';v140Vendor(v,list,()=>[...vendors,...b.vendors],n=>{b.vendors.push(n);saveState();},'bxTypeToggle');
 function totals(){let sum=0;$('bxTotals').innerHTML=[...selected].map(([t,i])=>{let n=(+i.count||0)*(+i.rate||0);sum+=n;return `<div>${esc(t)}: ${money(n)}</div>`}).join('')+`<strong>Grand Total: ${money(sum)}</strong>`;}
 function fields(){for(const [id,key] of [['bxCounts','count'],['bxRates','rate']]){$(id).innerHTML=[...selected].map(([t,i],j)=>`<label style="display:block">${esc(t)}<input data-pkey="${key}" data-pindex="${j}" type="number" min="${key==='count'?1:0}" step="${key==='count'?1:0.01}" value="${esc(i[key])}" enterkeyhint="next"></label>`).join('');$(id).oninput=e=>{let i=[...selected.values()][+e.target.dataset.pindex];if(i){i[key]=e.target.value;totals();}};}totals();}
 function types(){ $('bxTypeList').innerHTML='<label class="bx-type-choice"><input type="checkbox" data-bx-all> <span>All</span></label>'+b.types.map((t,i)=>`<label class="bx-type-choice"><input type="checkbox" data-bxtype="${i}" ${selected.has(t)?'checked':''}><span>${esc(t)}</span></label>`).join('');$('bxTypeList').onchange=e=>{const a=e.target;if(a.hasAttribute('data-bx-all')){for(const t of b.types){if(a.checked){if(!selected.has(t))selected.set(t,{count:'',rate:''});}else selected.delete(t);} $('bxTypeList').querySelectorAll('[data-bxtype]').forEach(x=>x.checked=a.checked);}else{let t=b.types[+a.dataset.bxtype];if(!t)return;if(a.checked){if(!selected.has(t))selected.set(t,{count:'',rate:''});}else selected.delete(t);} $('bxTypeList').querySelector('[data-bx-all]').checked=b.types.length>0&&b.types.every(t=>selected.has(t));fields();};$('bxTypeList').querySelector('[data-bx-all]').checked=b.types.length>0&&b.types.every(t=>selected.has(t));}
 $('bxTypeToggle').onclick=()=>{$('bxTypes').hidden=!$('bxTypes').hidden;if(!$('bxTypes').hidden)$('bxNew').focus()};$('bxCreateType').onclick=()=>{let t=$('bxNew').value.trim();if(!t||v138Archived('Box Type',t)||b.types.some(x=>x.toLowerCase()===t.toLowerCase()))return fail('Enter unique type');b.types.push(t);bxBucket(b.stock,t);selected.set(t,{count:'',rate:''});$('bxNew').value='';saveState();types();fields();$('bxNew').focus();$('bxNew').scrollIntoView({block:'center'});};types();fields();
 body.onkeydown=e=>{if(e.key!=='Enter'||e.target===v||e.target.tagName==='BUTTON')return;e.preventDefault();if(e.target.id==='bxNew'){ $('bxCreateType').click();return;}const inputs=[...body.querySelectorAll('input:not([type=checkbox]),button')].filter(x=>!x.closest('[hidden]')&&x.id!=='bxClear'&&x.id!=='bxCreateType');let next=inputs[inputs.indexOf(e.target)+1];next?.focus();};
 $('bxClear').onclick=()=>purchase();$('bxOrder').onclick=()=>{let vendor=v.value.trim(),date=$('bxDate').value,items=[...selected].map(([type,i])=>({type,count:+i.count,rate:+i.rate,raw:i.rate}));if(!vendor||!date||!items.length||items.some(i=>!Number.isInteger(i.count)||i.count<=0||!Number.isFinite(i.rate)||i.rate<0||i.raw===''))return fail('Complete all purchase fields');b.orders.push({id:'BPO'+Date.now(),date,vendor,createdAt:new Date().toISOString(),items:items.map(({raw,...i})=>i)});if(!b.vendors.includes(vendor))b.vendors.push(vendor);save('Order saved. Receive from Status.');};
}
function draw(){document.querySelectorAll('[data-bxtab]').forEach(x=>x.classList.toggle('active',+x.dataset.bxtab===tab));if(tab<0){root.innerHTML='';return;}if(tab===0){purchase();}
else if(tab===1){root.innerHTML=`<section class="bx-issue-panel"><div class="bx-issue-heading">Profile Issue</div><div class="bx-issue-form"><div class="bx-issue-date">${date()}</div><div class="bx-issue-name">${pick()}</div>${button('bxAddIssue','Add')}</div><div id="bxGrid"></div></section>`;const add=$('bxAddIssue');pid=String(state.issueBoxOwner||'');$('bxName').value=profile()?.name||'';add.disabled=!profile();bindPick(()=>{add.disabled=false;$('bxGrid').innerHTML='';add.click();});$('bxName').addEventListener('input',()=>{add.disabled=true;$('bxGrid').innerHTML='';});add.onclick=()=>{if(!profile())return fail('Select profile');state.issueBoxOwner=pid;const g=$('bxGrid');g.innerHTML=`<h4>Available Boxes — ${esc(profile().name)}</h4><div class="pl-table-wrap"><table class="pl-table"><thead><tr><th>Box Type</th><th>Available</th>${reasons.map(k=>`<th>${k}</th>`).join('')}</tr></thead><tbody>${b.types.map((t,i)=>`<tr><td>${esc(t)}</td><td>${bxTotal(b.stock[t])}</td>${reasons.map(k=>`<td><small>Available: ${Number(b.stock[t]?.[k]||0)}</small><input aria-label="${esc(t+' '+k+' issue count')}" type="number" min="0" max="${Number(b.stock[t]?.[k]||0)}" step="1" data-bxqty="${i}" data-reason="${k}" placeholder="Count" style="width:80px;display:block"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div style="display:flex;justify-content:flex-end;margin-top:12px"><button type="button" id="bxIssueConfirm" style="background:#155e75;color:white;padding:9px 22px;border-radius:6px">Issue</button></div>`;const drafts=state.issueDraftBoxes??={};const d=drafts[pid];const inputs=[...g.querySelectorAll('[data-bxqty]')];const key=x=>JSON.stringify([b.types[+x.dataset.bxqty],x.dataset.reason]);$('bxDate').value=d?.date||today();for(const x of inputs)x.value=d?.values?.[key(x)]??'';const stash=()=>{drafts[pid]={date:$('bxDate').value,values:Object.fromEntries(inputs.map(x=>[key(x),x.value]))};saveState();};g.oninput=stash;$('bxDate').onchange=stash;const clear=document.createElement('button');clear.type='button';clear.textContent='Delete Draft';g.append(clear);clear.onclick=()=>{if(confirm('Delete this profile draft?')){delete drafts[pid];inputs.forEach(x=>x.value='');saveState();}};saveState();$('bxIssueConfirm').onclick=()=>{if(!profile())return fail('Select profile');customer=null;transfer(b.stock,hold());};};if(profile())add.click();}
else if(tab===2){root.innerHTML=`<section class="bx-issue-panel bx-return-panel"><div class="bx-issue-heading">Box Return</div><div class="bx-issue-form"><div class="bx-issue-date">${date()}</div><div class="bx-issue-name">${pick()}</div>${button('bxSubmit','Return')}</div><div id="bxGrid">${pid?grid(hold(),true):''}</div></section>`;bindPick(()=>{$('bxGrid').innerHTML=grid(hold(),true)});$('bxSubmit').onclick=()=>{if(!profile())return fail('Select profile');customer=null;transfer(hold(),b.stock,true);};}
else if(tab===5){const statuses=[...reasons,'Issued'];root.innerHTML=`<div class="card"><h3>Boxes</h3><h4>Box Type</h4><div style="display:flex;flex-wrap:wrap;gap:12px"><label><input type="checkbox" id="bxAllTypes" checked> All</label>${b.types.map((t,i)=>`<label style="display:inline-flex;align-items:center;gap:4px"><input type="checkbox" data-stock-type="${i}" checked>${esc(t)}</label>`).join('')}</div><h4>Status</h4><div style="display:flex;flex-wrap:wrap;gap:12px"><label><input type="checkbox" id="bxAllStatuses" checked> All</label>${statuses.map(k=>`<label style="display:inline-flex;align-items:center;gap:4px"><input type="checkbox" data-stock-status="${k}" checked>${k}</label>`).join('')}</div>${button('bxStockSearch','Search')}<div id="bxStockExport"></div><div id="bxStockTotal" class="bx-screen-total" style="margin:12px 0"></div><div id="bxStockResult"></div></div>`;for(const [id,sel] of [['bxAllTypes','[data-stock-type]'],['bxAllStatuses','[data-stock-status]']]){const all=$(id),items=[...root.querySelectorAll(sel)];all.onchange=()=>items.forEach(x=>x.checked=all.checked);items.forEach(x=>x.onchange=()=>all.checked=items.every(y=>y.checked));}$('bxStockSearch').onclick=()=>{const ts=[...root.querySelectorAll('[data-stock-type]:checked')].map(x=>b.types[+x.dataset.stockType]),ks=[...root.querySelectorAll('[data-stock-status]:checked')].map(x=>x.dataset.stockStatus);if(!ts.length||!ks.length)return fail('Select box type and status');const h=['Box Type',...ks,'Total'];const rows=ts.map(t=>{const counts=ks.map(k=>k==='Issued'?[...Object.values(b.hold),...b.customers.map(c=>c.stock)].reduce((n,o)=>n+bxTotal(o?.[t]),0):Number(b.stock[t]?.[k]||0));return [t,...counts,counts.reduce((n,x)=>n+x,0)];});rows.push(['Total',...h.slice(1).map((_,i)=>rows.reduce((n,r)=>n+r[i+1],0))]);$('bxStockTotal').innerHTML=bxTable(h,[rows[rows.length-1]]);$('bxStockResult').innerHTML=bxTable(h,rows);exports('bxStockExport','Boxes Stock Report',h,rows);};}
else if(tab===6){root.innerHTML=v85ReportHtml('box');v85BindReport('box');}
else if(tab===7){root.innerHTML=`<section class="bx-issue-panel"><h3>Collection Tracking</h3>${pick()}<div id="v85Tracking" hidden></div></section>`;bindPick(()=>{const x=$('v85Tracking');x.hidden=false;v97Tracking(x,pid);});$('bxName').addEventListener('input',()=>{$('v85Tracking').hidden=true;});}
else if(tab===3){root.innerHTML=`<section class="bx-issue-panel"><h3>Customers</h3>${pick()}<button id="v97AllProfiles">All</button><div id="v97Customers"></div></section>`;bindPick(()=>v97Customers($('v97Customers'),pid));$('v97AllProfiles').onclick=()=>v97Customers($('v97Customers'),null);}

else{root.innerHTML="";}}
document.querySelectorAll('[data-bxtab]').forEach(x=>x.onclick=()=>{tab=+x.dataset.bxtab;purchaseTab='';customer=null;draw()});draw();}


function v85ReportHtml(kind){return `<section class="bx-issue-panel"><h3>Issued ${kind==='box'?'Box':'Books'}</h3><div class="bx-filter"><label>Profile Name<input id="v85Name" autocomplete="off" name="cm_issued_profile_only" list="v85Names" placeholder="Search Profile Name"><datalist id="v85Names">${state.profiles.filter(p=>kind==='box'?bxStore().types.some(t=>bxTotal(bxStore().hold[p.id]?.[t])>0):v85BookGroups(p.id).length>0).map(p=>`<option value="${esc(p.name)}"></option>`).join('')}</datalist></label><button id="v85Search">Search</button><button id="v85Clear">Clear</button></div><div id="v85Report"></div></section>`;}
function v85BookGroups(id){const ids=new Set([...(state.books||[]),...(state.boxes||[])].filter(b=>String(b.issuedTo)===String(id)&&String(b.status).toLowerCase()==='issued').map(b=>String(b.id)));const g=new Map();for(const r of bwRows().filter(r=>ids.has(r.id)&&r.status==='Issued')){const k=JSON.stringify([r.type,r.serial]);if(!g.has(k))g.set(k,[r.type,r.serial,[]]);g.get(k)[2].push(r.number);}return [...g.values()].sort((a,b)=>a[0].localeCompare(b[0])||a[1].localeCompare(b[1]));}
function v85Table(h,rows){return `<div class="pl-table-wrap"><table class="pl-table"><thead><tr>${h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>`<td style="border-bottom:1px solid #cbd5e1">${i===r.length-1&&typeof v==='number'?`<span style="display:inline-flex;border:1px solid #94a3b8;border-radius:999px;padding:3px 9px">${v}</span>`:(bwStatuses.includes(String(v))?`<span class="v198-status" data-status="${esc(v)}">${esc(v)}</span>`:esc(String(v??'')))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
function v92IssuedType(x,book){const m=String(x).match(book?/^(.*)\s+\((\d+)\)$/:/^(.*) – (\d+)$/);return m?esc(m[1])+' <span class="v92-type-count">'+esc(m[2])+'</span>':esc(x);}
function v85RenderReport(root,title,h,rows){root.innerHTML=renderSheetActionToolbar('v85_report')+((h[1]==='Box Type & Count'||h[1]==='Book Type / Serial / Numbers (Count)')?`<div class="pl-table-wrap"><table class="pl-table v86-issued"><thead><tr>${h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(([name,parts,total])=>`<tr><td>${esc(name)}</td><td>${parts.split(' | ').filter(Boolean).map(x=>`<span class="${h[1].startsWith('Book Type /')?'v87-book-type':'v86-type'}">${v92IssuedType(x,h[1].startsWith('Book Type /'))}</span>`).join(' ')||'—'}</td><td><span class="v86-count">${total}</span></td></tr>`).join('')}</tbody></table></div>`:v85Table(h,rows));bindSheetActionEvents('v85_report',title,h,rows);}
function v87BookParts(id){const groups=v85BookGroups(id),types=new Map();for(const [t,serial,nums] of groups){if(!types.has(t))types.set(t,[]);types.get(t).push([serial,nums]);}return [...types].map(([t,gs])=>t+': '+gs.map(([serial,nums])=>(serial?serial+' — ':'')+nums.join(', ')).join('; ')+' ('+gs.reduce((n,g)=>n+g[1].length,0)+')');}
function v85BindReport(kind){const $=id=>document.getElementById(id);function draw(){const q=$('v85Name').value.trim().toLowerCase(),eligible=state.profiles.filter(p=>kind==='box'?bxStore().types.some(t=>bxTotal(bxStore().hold[p.id]?.[t])>0):v85BookGroups(p.id).length>0),exact=eligible.filter(p=>String(p.name).trim().toLowerCase()===q),ps=(q?(exact.length?exact:eligible.filter(p=>String(p.name).toLowerCase().includes(q))):eligible).slice().sort((a,b)=>a.name.localeCompare(b.name));const type=$('v85Type');if(type)$('v85TypeWrap').hidden=!!q;const sums={},rows=[];for(const p of ps){let parts=[],n=0;if(kind==='box'){const b=bxStore();for(const t of b.types){const c=bxTotal(b.hold[p.id]?.[t]);if(c){parts.push(t+' – '+c);n+=c;sums[t]=(sums[t]||0)+c;}}}else{parts=v87BookParts(p.id);n=v85BookGroups(p.id).reduce((n,g)=>n+g[2].length,0);}if(n>0)rows.push([p.name,parts.join(' | '),n]);}v85RenderReport($('v85Report'),'Issued '+(kind==='box'?'Box':'Books')+(q?' — '+rows.map(r=>r[0]).join(', '):''),['Profile Name',kind==='box'?'Box Type & Count':'Book Type / Serial / Numbers (Count)','Total'],rows);}$('v85Search').onclick=draw;$('v85Name').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();draw();}};$('v85Name').onchange=draw;$('v85Clear').onclick=()=>{$('v85Name').value='';if($('v85Type'))$('v85Type').value='';draw();};if($('v85Type'))$('v85Type').onchange=draw;draw();}
function v85ProfileHtml(id,kind){return `<div data-v85-profile="1" data-id="${esc(String(id))}" data-kind="${kind}"><div class="prof-subtabs-bar">${(kind==='box'?['Issued Box','Customer & Collection','History']:['Issued Books','History']).map((t,i)=>`<button type="button" class="bk-subtab-btn" data-v85tab="${i}">${t}</button>`).join('')}</div><div data-v85-body="1"></div></div>`;}
function v85BindProfile(){for(const root of document.querySelectorAll('[data-v85-profile]')){const id=root.dataset.id,kind=root.dataset.kind,p=state.profiles.find(p=>String(p.id)===id),body=root.querySelector('[data-v85-body]');root.querySelectorAll('[data-v85tab]').forEach(btn=>btn.onclick=()=>{root.querySelectorAll('[data-v85tab]').forEach(x=>x.classList.toggle('active',x===btn));const i=+btn.dataset.v85tab;if(i===(kind==='box'?3:1)){body.innerHTML=profileMovementHtml(id,kind);bindMovementPanel(body);}else if(i===0){let h,rows;if(kind==='box'){const b=bxStore();h=['Profile Name','Box Type & Count','Total'];const parts=b.types.map(t=>[t,bxTotal(b.hold[id]?.[t])]).filter(x=>x[1]>0);rows=[[p.name,parts.map(([t,n])=>t+' – '+n).join(' | '),parts.reduce((n,x)=>n+x[1],0)]];}else{h=['Profile Name','Book Type / Serial / Numbers (Count)','Total'];rows=[[p.name,v87BookParts(id).join(' | '),v85BookGroups(id).reduce((n,g)=>n+g[2].length,0)]];}v85RenderReport(body,p.name+' — Issued '+(kind==='box'?'Box':'Books'),h,rows);}else if(i===1){v97Customers(body,id);}else{v97Tracking(body,id);}});}
function v85Customers(root,id,fullAllowed,importAllowed){v97Customers(root,id);}
}
function v93ProfileCustomers(root,id){v97Customers(root,id);}
function v85Import(root,id){v240CustomerWork(root,id);}


function v90Cash(){
 const root=document.getElementById('v90Cash'), day=todayFormatted(), n=x=>Number(x)||0, entries=[];
 const today=day.split('/').reverse().join('-');
 root.innerHTML=`<h3>Cash Book</h3><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:end"><label>From Date <input type="date" id="v91From" value="${today}"></label><label>To Date <input type="date" id="v91To" value="${today}"></label><button id="v91Search">Search</button></div><div id="v91Report"></div>`;
 for(const b of state.bills||[]) if(v101Type(b)!=="Non Field") entries.push({date:b.date,name:(b.profileName||'—')+' — Bill '+(b.billNo||''),c:n(b.handCash),v:n(b.handVoucher)});
 for(const p of state.payments||[]) {const sign=p.direction==='pay'?-1:1;const stamp=Number(String(p.id).split('_').pop());const hist=[...(state.paymentsProfileSheet||[]),...(state.paymentsPeopleHistory||[])].filter(h=>h.date===p.date&&Math.abs(Number(String(h.id).split('_').pop())-stamp)<100).sort((a,b)=>Math.abs(Number(a.id.split('_').pop())-stamp)-Math.abs(Number(b.id.split('_').pop())-stamp));entries.push({date:p.date,name:(p.name||hist[0]?.name||'Payment — name unavailable')+(p.mixedVoucher?' — Voucher':(p.direction==='pay'?' — Balance':' — Advance')),c:p.signedCash??sign*n(p.cashAmount),v:p.signedVoucher??sign*n(p.voucherAmount)});}

 for(const h of state.handovers||[]) entries.push({date:h.date,name:h.to+' (H) — Closed',c:-n(h.cash),v:-n(h.voucher)});
 for(const v of state.vouchers||[]) entries.push({date:v.date,name:'Voucher — '+(v.description||''),c:-n(v.amount),v:n(v.amount)});
 const ms=e=>parseAnyDateMs(e.date); entries.sort((a,b)=>(ms(a)||0)-(ms(b)||0));
 function draw(){const from=document.getElementById('v91From').value,to=document.getElementById('v91To').value, report=document.getElementById('v91Report');if(!from||!to||from>to){report.textContent='Select a valid date range.';return;}
 const f=parseAnyDateMs(from),t=parseAnyDateMs(to), after=entries.filter(e=>ms(e)!==null&&ms(e)>=f), selected=after.filter(e=>ms(e)<=t);
 const oc=n(state.inHandCash)-after.reduce((a,e)=>a+e.c,0),ov=n(state.inHandVoucher)-after.reduce((a,e)=>a+e.v,0);
 const fmt=x=>money(x), headers=['Sl. No.','Date','Particulars','Income C','Income V','Income Total','Expense C','Expense V','Expense Total'];
 let ic=oc,iv=ov,ec=0,ev=0;const rows=[['1',from,'Opening Balance',fmt(oc),fmt(ov),fmt(oc+ov),'','','']];
 selected.forEach((e,i)=>{const c=Math.max(0,e.c),v=Math.max(0,e.v),x=Math.max(0,-e.c),y=Math.max(0,-e.v);ic+=c;iv+=v;ec+=x;ev+=y;rows.push([String(i+2),e.date,e.name,c?fmt(c):'',v?fmt(v):'',c+v?fmt(c+v):'',x?fmt(x):'',y?fmt(y):'',x+y?fmt(x+y):'']);});
 rows.push(['','','Total',fmt(ic),fmt(iv),fmt(ic+iv),fmt(ec),fmt(ev),fmt(ec+ev)],['','','Closing Balance',fmt(ic-ec),fmt(iv-ev),fmt(ic+iv-ec-ev),'','','']);
 report.innerHTML=renderSheetActionToolbar('v91_cash')+`<p>Cash Book — ${esc(from)} to ${esc(to)}</p><div class="pl-table-wrap"><table class="pl-table"><thead><tr><th rowspan="2">Sl. No.</th><th rowspan="2">Date</th><th rowspan="2">Particulars</th><th colspan="3" style="color:#15803d">Income</th><th colspan="3" style="color:#b91c1c">Expense</th></tr><tr>${['C','V','Total','C','V','Total'].map((h,i)=>`<th style="color:${['#1d4ed8','#7e22ce','#15803d'][i%3]}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr style="${r[2]==='Opening Balance'?'background:#dbeafe':String(r[2]).includes('(H)')?'background:#f3e8ff;color:#6b21a8':''}">${r.map((v,i)=>`<td style="${i>=3?'text-align:right;color:'+['#1d4ed8','#7e22ce','#15803d'][(i-3)%3]:''}">${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><small>C = Cash; V = Voucher. Opening balance reconstructed from recorded movements; historical voucher adjustments may affect accuracy.</small>`;
 bindSheetActionEvents('v91_cash','Cash Book — '+from+' to '+to,headers,rows);
 } document.getElementById('v91Search').onclick=draw;document.getElementById('v91From').onchange=draw;document.getElementById('v91To').onchange=draw;draw();
}


function v100Hand(){
 const root=document.getElementById('v100Hand'), n=x=>Number(x)||0, hs=state.handovers||(state.handovers=[]), c=n(state.inHandCash),v=n(state.inHandVoucher), last=hs.at(-1), [bank,bankTwo]=v101Banks();
 root.innerHTML=`<h3>Handover</h3><div class="v105-switch"><button type="button" id="hForm" class="active">Handover</button><button type="button" id="hStatus">Status</button></div><div id="hBody"></div>`;
 const $=id=>document.getElementById(id);function form(){ $('hBody').innerHTML=`<div class="bx-issue-panel"><p>Date: ${esc(todayFormatted())}</p><label>Handover By <input id="hBy"></label><label>Handover To <input id="hTo"></label><div class="pl-table-wrap"><table class="pl-table"><tr><th>Bank One (Field)</th><th>Bank Two (Non Field)</th></tr><tr><td>${money(bank)}</td><td>${money(bankTwo)}</td></tr><tr><th>In Hand Cash</th><th>In Hand Voucher</th></tr><tr><td>${money(c)}</td><td>${money(v)}</td></tr><tr><th>Pay Cash</th><th>Pay Voucher</th></tr><tr><td><input id="hCash" type="number" min="0" value="${Math.max(0,c)}"></td><td><input id="hVoucher" type="number" min="0" value="${Math.max(0,v)}"></td></tr><tr><th>Outstanding (current)</th><th>Cash / Voucher</th></tr><tr><td>Advance / Shortfall</td><td>${money(Math.max(0,-c))} / ${money(Math.max(0,-v))}</td></tr><tr><td>Balance</td><td>${money(Math.max(0,c))} / ${money(Math.max(0,v))}</td></tr><tr><th>After proposed handover</th><th>Cash / Voucher</th></tr><tr><td>Advance</td><td id="hAdvance" style="color:#b91c1c;font-weight:700"></td></tr><tr><td>Balance</td><td id="hBalance" style="color:#15803d;font-weight:700"></td></tr></table></div><p style="font-size:12px;color:#526779">Bank amounts are shown for information only and are not part of handover cash or voucher totals.</p><div style="text-align:right"><button id="hDone" type="button" style="background:#17365d;color:white;border:0;border-radius:8px;padding:12px 26px;font-weight:700;box-shadow:0 2px 6px #17365d33">✓ Done</button></div></div>`;function calc(){const x=c-n($('hCash').value),y=v-n($('hVoucher').value);$('hAdvance').textContent=money(Math.max(0,-x))+' / '+money(Math.max(0,-y));$('hBalance').textContent=money(Math.max(0,x))+' / '+money(Math.max(0,y));} $('hCash').oninput=$('hVoucher').oninput=calc;calc();$('hDone').onclick=()=>{const by=$('hBy').value.trim(),to=$('hTo').value.trim(),cash=Number($('hCash').value),voucher=Number($('hVoucher').value);if(!by||!to||!Number.isFinite(cash)||!Number.isFinite(voucher)||cash<0||voucher<0)return showToast('Enter names and valid amounts');if(n(state.inHandCash)!==c||n(state.inHandVoucher)!==v){showToast('Balances changed. Review the updated handover.');v100Hand();return;}if(!confirm('Confirm handover?'))return;hs.push({date:todayFormatted(),stamp:Date.now(),settledBillIds:(state.bills||[]).map(b=>String(b.id)),by,to,cash,voucher,bank,bankTwo,balanceCash:c-cash,balanceVoucher:v-voucher});state.inHandCash=c-cash;state.inHandVoucher=v-voucher;state.archiveBankAdjust=[0,0];saveState();renderView();showToast("Handover Completed");};}
 function status(){const headers=['Date','Handover By','Handover To','Bank One (Field)','Bank Two (Non Field)','Cash Paid','Voucher Paid','Cash Advance','Cash Balance','Voucher Advance','Voucher Balance'],rows=hs.map(h=>[h.date,h.by,h.to,money(h.bank),money(h.bankTwo||0),money(h.cash),money(h.voucher),money(Math.max(0,-n(h.balanceCash))),money(Math.max(0,n(h.balanceCash))),money(Math.max(0,-n(h.balanceVoucher))),money(Math.max(0,n(h.balanceVoucher)))]);$('hBody').innerHTML=renderSheetActionToolbar('v100hand')+(rows.length?rows.map(r=>'<section class="v105-history"><strong>'+esc(r[0])+'</strong>'+bxTable(['Particulars','Details'],headers.map((h,i)=>[h,r[i]]))+'</section>').join(''):'<p>No handover records.</p>');bindSheetActionEvents('v100hand','Handover Status',headers,rows);}
 $('hForm').onclick=()=>{$('hForm').classList.add('active');$('hStatus').classList.remove('active');form()};$('hStatus').onclick=()=>{$('hStatus').classList.add('active');$('hForm').classList.remove('active');status()};form();
}


function v113Band(n){return n>100000?'C1':n>80000?'C2':n>60000?'C3':n>40000?'C4':n>35000?'C5':'UN';}
function v113Date(d){d=String(d||'');return /^\d{4}-\d{2}-\d{2}$/.test(d)?d:/^\d{2}\/\d{2}\/\d{4}$/.test(d)?d.split('/').reverse().join('-'):'';}
function v113Classify(b){const f=b.categoryFacts;if(!f)return null;const total=Number(b.totalAmount)||0, target=v113Band(total), reasons=[], groups={G1:0,G2:0};for(const g of ['G1','G2']){const lines=(b.lines||[]).filter(l=>l.group===g);if(!lines.length)continue;const limit=g==='G1'?40:70;let valid=true;for(const l of lines){const d=v113Date(l.before?.issueDate), end=v113Date(b.date),days=(Date.parse(end)-Date.parse(d))/86400000;if(!Number.isFinite(days)||days<0){reasons.push(g+' Book '+l.number+': issue date unavailable or invalid');valid=false;}else if(days>limit){reasons.push(g+' Book '+l.number+': '+days+' days (above '+limit+')');valid=false;}}if(valid)groups[g]=lines.reduce((a,l)=>a+(Number(l.amount)||0),0);}
const eligible=groups.G1+groups.G2;const allowance=['G1','G2'].some((g,i)=>Number(f.allocated?.[i])>0&&f.zero?.[i]&&(b.lines||[]).some(l=>l.group===g));if(allowance)reasons.push('Allocated Allowance Not Received');if(Number(f.remaining)>0)reasons.push('Full Books Not Returned — '+f.remaining+' Balance in Hand');if(Number(b.currentDebt)>0)reasons.push('Current bill debt');const fail=reasons.length>0||eligible<total;return {total,eligible,result:[{category:target+(fail?'X':''),reason:reasons.join('; ')||(fail?'Eligible amount below category threshold':'Eligible')}]};}
function v113Category(){const root=document.getElementById('v113Category'),today=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10),cats=['C1','C1 X','C2','C2 X','C3','C3 X','C4','C4 X','C5','C5 X','Uncategorized'];root.innerHTML=`<div class="cat-heading"><small>FIELD COLLECTIONS / ACCOUNTS</small><h3>Category Management</h3><p>Field bill classification and exception register</p></div><div class="cat-filters"><label>Profile name<input id="c113Name" placeholder="Search Profile Name"></label><div class="bx-filter"><label>From Date<input id="c113From" type="date" value="${today}"></label><label>To Date<input id="c113To" type="date" value="${today}"></label><button id="c113All">All Dates</button></div></div><div class="cat-grid">${cats.map(c=>`<button data-c113="${c}" class="cat-choice ${c.endsWith(' X')?'cat-exception':''}">${c==='Uncategorized'?c:'Category '+c}</button>`).join('')}<button data-c113="All">All Categories</button></div><div id="c113Report"></div>`;let selected='All';const $=id=>document.getElementById(id);function draw(){root.querySelectorAll('[data-c113]').forEach(btn=>{btn.classList.toggle('cat-selected',btn.dataset.c113===selected);btn.setAttribute('aria-pressed',String(btn.dataset.c113===selected));});const q=$('c113Name').value.toLowerCase(),from=$('c113From').value,to=$('c113To').value;const rows=[];for(const b of state.bills||[]){if(v101Type(b)!=='Field'||!String(b.profileName).toLowerCase().includes(q))continue;const d=v113Date(b.date);if((from&&d<from)||(to&&d>to))continue;const r=v113Classify(b);if(!r)continue;for(const x of r.result)if(selected==='All'||selected===x.category)rows.push([b.date,b.profileName,b.billNo,r.total,r.eligible,x.category,x.reason]);}rows.sort((a,b)=>v113Date(b[0]).localeCompare(v113Date(a[0])));if(selected==='Uncategorized'){const u=rows.map(r=>[r[0],r[1],r[3]]);if(u.length)u.push(['','Grand Total',u.reduce((sum,r)=>sum+Number(r[2]||0),0)]);v85RenderReport($('c113Report'),'Category — Uncategorized',['Date','Profile Name','Total Amount'],u);}else{const showReason=selected==='All'||selected.endsWith(' X');v85RenderReport($('c113Report'),'Category — '+selected,['Date','Profile Name','Bill No','Total Amount','Eligible Amount','Category',...(showReason?['Reason']:[])],rows.map(r=>showReason?r.map((v,i)=>i===6&&!r[5].endsWith(' X')?'':v):r.slice(0,6)));}}$('c113All').onclick=()=>{$('c113From').value='';$('c113To').value='';selected='All';draw();};for(const id of ['c113Name','c113From','c113To'])$(id).oninput=draw;root.querySelectorAll('[data-c113]').forEach(b=>b.onclick=()=>{selected=b.dataset.c113;draw();});draw();}

    function renderOtherTab(name) {
      const topBoxesHtml = v209Overview ? buildOverviewBoxesHtml() : "";
      const bodyHtml = name === "Profile"
        ? buildProfileTabHtml()
        : name === "Book"
          ? buildBookTabHtml()
        : name === "Box" ? buildBoxManagement()
        : name === "Resources" ? `<div class="card" id="v220Stock"></div>`
        : name === "Search" ? buildSearchTab()
        : name === "Bill" ? buildBillTab()
        : name === "People"
          ? buildPeopleTabHtml()
          : name === "Payments"
            ? buildPaymentsTabHtml()
            : name === "Voucher"
              ? buildVoucherTabHtml()
              : name === "Cash Book" ? `<div class="card"><h3>Cash Book</h3><div id="v90Cash"></div></div>`
              : name === "Day Book"
                ? buildCashBookTabHtml()
                : name === "Reports" ? `<div class="card" id="v104Reports"></div>`
                : name === "Handover" ? `<div class="card" id="v100Hand"></div>`
                : name === "Category" ? `<div class="card" id="v113Category"></div>`
                : name === "Status"
                  ? buildStatusTabHtml()
                  : name === "Special Note"
                    ? buildSpecialNoteTabHtml()
            : `<div class="card">
                <strong style="font-size:15px;">${esc(name)}</strong>
                <p class="header-sub" style="margin-top:6px;">CM Memorial Centre Madavoor — ${esc(name)} ready.</p>
              </div>`;
      document.getElementById("appRoot").innerHTML = `${topBoxesHtml}${bodyHtml}`;
      bindOverviewBoxEvents();
      queueMicrotask(()=>{if(typeof v153Live === "function") v153Live();});
      if (name === "Profile") bindProfileTabEvents();
      if (name === "Book") bindBookTabEvents();
      if (name === "Bill") bindBillTab();
      if (name === "Search") bindSearchTab();
      if (name === "Resources") v220Draw();
      if (name === "Box") bindBoxManagement();
      if (name === "People") bindPeopleTabEvents();
      if (name === "Payments") bindPaymentsTabEvents();
      if (name === "Voucher") bindVoucherTabEvents();
      if (name === "Day Book") bindCashBookTabEvents();
      if (name === "Cash Book") v90Cash();
      if (name === "Handover") v100Hand();
      if (name === "Reports") v104Reports();
      if (name === "Category") v113Category();
      if (name === "Status") bindStatusTabEvents();
      if (name === "Special Note") bindSpecialNoteTabEvents();
    }


function v146Report(i,f,body){
  const cats=['All','C1','C1X','C2','C2X','C3','C3X','C4','C4X','C5','C5X','UN','UNX'];
 f.innerHTML=`<label>DEPT<select id="r146Dept">${v146DeptOptions('All')}</select></label><label>Category<select id="r146Cat">${cats.map(c=>`<option>${c}</option>`).join('')}</select></label><label>Search Profile<input id="r146Name"></label>${i>=22?'<label>From Date<input type="date" id="r146From"></label><label>To Date<input type="date" id="r146To"></label>':''}<button id="r146Go">Search</button>`;
 const $=id=>document.getElementById(id);function draw(){const d=$('r146Dept').value,c=$('r146Cat').value,q=$('r146Name').value.trim().toLowerCase(),from=$('r146From')?.value,to=$('r146To')?.value;const ok=date=>{const x=v113Date(date);return (!from||x>=from)&&(!to||x<=to)};const ps=state.profiles.filter(p=>v146Matches(p,d)&&String(p.name).toLowerCase().includes(q)&&(c==='All'||(state.bills||[]).some(b=>String(b.profileId)===String(p.id)&&v101Type(b)==='Field'&&v113Classify(b)?.result.some(r=>r.category===c))));let rows=[],h=[];for(const p of ps){if(i===20){h=['Profile Name','Department','Books','Total'];const n=v85BookGroups(p.id).reduce((a,g)=>a+g[2].length,0);if(n)rows.push([p.name,v146Dept(p),v87BookParts(p.id).join(' | '),n]);}else if(i===21){h=['Profile Name','Department','Box Type & Count','Total'];const b=bxStore(),parts=b.types.map(t=>[t,bxTotal(b.hold[p.id]?.[t])]).filter(x=>x[1]);if(parts.length)rows.push([p.name,v146Dept(p),parts.map(x=>x.join(' – ')).join(' | '),parts.reduce((a,x)=>a+x[1],0)]);}else if(i===22){h=['Date','Profile Name','Department','Collection'];for(const b of state.bills||[])if(String(b.profileId)===String(p.id)&&ok(b.date))rows.push([b.date,p.name,v146Dept(p),Number(b.summary?.total)||0]);}else{h=['Date','Profile Name','Department','Customer','Collection'];for(const r of v94Rows(p.id))if(ok(r.date))rows.push([r.date,p.name,v146Dept(p),r.name,Number(r.amount)||0]);}}
 if(!h.length)h=i===20?['Profile Name','Department','Books','Total']:i===21?['Profile Name','Department','Box Type & Count','Total']:i===22?['Date','Profile Name','Department','Collection']:['Date','Profile Name','Department','Customer','Collection'];if(rows.length){const total=rows.reduce((a,r)=>a+Number(r.at(-1)||0),0);rows.push(['Grand Total',...Array(h.length-2).fill(''),total]);}v85RenderReport(body,['Issued Books','Issued Box','Book Collection','Box Collection'][i-20]+' — '+d+' / '+c,h,rows);}
 $('r146Go').onclick=draw;for(const id of ['r146Dept','r146Cat','r146Name','r146From','r146To'])if($(id))$(id).onchange=draw;draw();}
function v104Reports(){
 const root=document.getElementById('v104Reports'), types=['Profile with Mobile','People with Mobile','Books with Type','Box with Type','Books with Type and Stock','Boxes with Type and Stock','Profile Advance & Balance','People Advance & Balance','Active Profile','Archive Profile','Reactive Profile','Handover Report','Books with Serial, Type & Number','Archive Bill','Day Book','Books','Trash','Partial Book Report','Profile with Mobile and Photo','Profile with Address and Photo','Department / Category — Issued Books','Department / Category — Issued Box','Department / Category — Book Collection','Department / Category — Box Collection'];
 root.innerHTML=`<h3>Reports</h3><div class="bx-issue-panel v105-report"><label>Select Report Type <select id="r104Type"><option value="">Select Report Type</option><option value="all153">All Report</option><option value="address158">Profile with Full Address</option><option value="proof213">Profile with Full Address &amp; Proof</option><option value="profile158">Profile</option><option value="people158">People</option>${[0,18,19,6,8,9,10,1,7,2,3,4,5,11,12,13,14,15,16,17].map(i=>`<option value="${i}">${esc(types[i])}</option>`).join('')}</select></label><div id="r104Filters" class="bx-filter"></div></div><div id="r104Body"></div>`;
 const $=id=>document.getElementById(id), f=$('r104Filters'), body=$('r104Body');
 const people=()=>getPeopleDirectoryList(), profiles=()=>state.profiles||[]; const opts=values=>'<option value="">All</option>'+[...new Set(values.filter(Boolean))].sort().map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');
 function directory(i){return i===1||i===7?people():profiles().filter(p=>i<8||(i===10?!!p.reactivatedTo:(p.status||'Active')===['Active','Archive'][i-8]));}
 function draw(){const val=$('r104Type').value;if(val===''){body.innerHTML='';return;}const i=+val,title=types[i];let h=[],rows=[];
 if(i>=15){v116Report(i,f,body);return;}if(i===13||i===14){const from=$('r108From').value,to=$('r108To').value;const selected=id=>$(id).checked;const dateOk=d=>{d=d.includes('/')?d.split('/').reverse().join('-'):d;return (!from||d>=from)&&(!to||d<=to);};if(i===13){h=['Date','Name','Type','Archive Mode','Note'];rows=(state.archivedBills||[]).filter(b=>!b.isReturn&&dateOk(b.archiveDate)&&selected(v101Type(b)==='Field'?'r108A':'r108B')&&selected(b.archiveMode==='Complete'?'r108C':'r108D')).map(b=>[b.archiveDate,b.profileName,v101Type(b),b.archiveMode,b.archiveNote]);}else{const keys=[['Income','total','r108A'],['Commission','commission','r108B'],['Allowance','allowance','r108C']].filter(x=>selected(x[2]));h=['Date','Name',...keys.map(x=>x[0])];rows=(state.bills||[]).filter(b=>dateOk(b.date)).map(b=>[b.date,b.profileName,...keys.map(x=>b.summary?.[x[1]]||0)]);}}else if(i===12){const serial=$('r105Serial').value,type=$('r105BookType').value;const rr=bwRows().filter(r=>(!serial||r.serial===serial)&&(!type||r.type===type));h=['Serial','Type','Book Number','Leaves','Status','Bill No.','Bill Leaf History'];rows=rr.map(r=>[r.serial,r.type,r.number,v131Leaves(r.id,false).text,r.status,r.billNos.map(n=>'('+n+')').join(', '),r.billNos.map(n=>{const t=document.createElement('div');t.innerHTML=bwBillLeafDetails(r.id,n);return t.textContent;}).join(' | ')]);rows.push(['Grand Total','','',rr.length,'','','']);}
 else if(i===11){let from=$('r104From').value,to=$('r104To').value;const today=v94Date();if(!from&&!to)from=to=today;else {from=from||to;to=to||from;}if(from>to){body.textContent='Select a valid date range.';return;}h=['Date','Handover By','Handover To','Bank One (Field)','Bank Two (Non Field)','In Hand Cash','In Hand Voucher','Cash Paid','Voucher Paid','Cash Advance','Cash Balance','Voucher Advance','Voucher Balance'];rows=filterByDateRange(state.handovers||[],from,to).map(x=>[x.date,x.by,x.to,money(x.bank||0),money(x.bankTwo||0),money((+x.cash||0)+(+x.balanceCash||0)),money((+x.voucher||0)+(+x.balanceVoucher||0)),money(x.cash||0),money(x.voucher||0),money(Math.max(0,-(+x.balanceCash||0))),money(Math.max(0,+x.balanceCash||0)),money(Math.max(0,-(+x.balanceVoucher||0))),money(Math.max(0,+x.balanceVoucher||0))]);}
 else if(i>=2&&i<=5){const book=i===2||i===4, stock=i>=4, b=bxStore(), br=bwRows(), names=[...new Set(book?[...(state.bookTypes||[]),...br.map(r=>r.type)]:b.types)].filter(Boolean).sort();h=['Sl. No.','Type',...(stock?['Stock']:[])];rows=names.map((t,j)=>[j+1,t,...(stock?[book?br.filter(r=>r.type===t&&!['Issued','Lost'].includes(r.status)).length:bxTotal(b.stock[t])]:[])]);if(stock)rows.push(['','Total',rows.reduce((a,r)=>a+r[2],0)]);}
 else {const q=($('r104Name')?.value||'').trim().toLowerCase(), all=directory(i), exact=all.filter(p=>String(p.name).toLowerCase()===q), ps=q?(exact.length?exact:all.filter(p=>String(p.name).toLowerCase().includes(q))):all;h=i===6||i===7?['Sl. No.','Name','Advance','Balance']:i>=8?['Sl. No.','Name','Status',...(i===8?[]:[i===9?'Archive Date':'Archive Date'])]:['Sl. No.','Name','Mobile Number'];rows=ps.map((p,j)=>{if(i===6||i===7){const l=i===7?getLatestPersonEntry(p):p.subData?.partner_ledger||{},last=l.entries?.at(-1)||{};return [j+1,p.name,money(l.advance??last.advance??0),money(l.balance??last.balance??0)];}if(i>=8)return [j+1,p.name,p.status||'Active',...(i===8?[]:[p.subData?.personal?.['archiveDate']||'—'])];return [j+1,p.name,p.mobile||'—'];});}
 body.innerHTML=`<h3>${esc(title)}</h3><p>CM Memorial Centre Madavoor</p>`+renderSheetActionToolbar('r104')+(i===12?v85Table(h,rows):bxTable(h,rows))+(rows.length?'':'<p>No records found.</p>');const bar=body.querySelector('[data-export-key]');bar.querySelector('.sheet-action-group').insertAdjacentHTML('beforeend','<button type="button" class="sheet-act-btn" data-export-action="download">Convert</button>');bindSheetActionEvents('r104',title,h,rows);
 }
 $('r104Type').onchange=()=>{const v=$('r104Type').value,i=+v;if(v==='proof213'){v118PhotoReport(213,f,body);return;}if(v==='address158'){v118PhotoReport(19,f,body);return;}if(v.endsWith('158')){v158Report(v,f,body);return;}if(v==='all153'){v153Report(f,body);return;}if(v!==''&&i>=20){v146Report(i,f,body);return;}if(v!==''&&i>=18){v118PhotoReport(i,f,body);return;}if(v!==''&&i>=15){f.innerHTML='';v116Report(i,f,body);return;}f.innerHTML=v===''?'':i>=13?`<label>From Date<input type="date" id="r108From"></label><label>To Date<input type="date" id="r108To"></label>${(i===13?['Field','Non Field','Complete','Summary Only']:['Income','Commission','Allowance']).map((x,j)=>`<label><input type="checkbox" checked id="r108${'ABCD'[j]}">${x}</label>`).join('')}<button id="r104Search">Search</button>`:i===12?`<label>Book Serial<select id="r105Serial">${opts([...(state.bookSerials||[]),...bwRows().map(r=>r.serial)])}</select></label><label>Book Type<select id="r105BookType">${opts([...(state.bookTypes||[]),...bwRows().map(r=>r.type)])}</select></label><button id="r104Search">Search</button>`:i===11?'<label>From Date<input id="r104From" type="date"></label><label>To Date<input id="r104To" type="date"></label><button id="r104Search">Search</button>':i>=2&&i<=5?'':`<button id="r104All">All</button><label>Search Name<input id="r104Name" list="r104Names" placeholder="Search Name"><datalist id="r104Names">${directory(i).map(p=>`<option value="${esc(p.name)}"></option>`).join('')}</datalist></label><button id="r104Search">Search</button>`;if($('r104Search'))$('r104Search').onclick=draw;if($('r104All'))$('r104All').onclick=()=>{$('r104Name').value='';draw();};if($('r104Name')){$('r104Name').onchange=draw;$('r104Name').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();draw();}};}draw();};
}

    function renderView() {
      if(typeof v203Stash === "function") {v203Stash();v203Stash=null;}
      const allowed = allowedTabs();
      if (allowed && !allowed.includes(state.activeTab)) {
        document.getElementById("appRoot").innerHTML = `<div class="card"><h3>Access restricted</h3><p>Your role can open: ${allowed.map(name=>esc(name)).join(', ')}.</p></div>`;
        return;
      }
      if(v164Group){document.getElementById("appRoot").innerHTML=v209Overview?buildOverviewBoxesHtml():"";bindOverviewBoxEvents();return;}
      switch (state.activeTab) {
        case "Overview": renderOverview(); break;
        default: renderOtherTab(state.activeTab); break;
      }
    }


    // Consistent keyboard navigation for saved-name searches.
    const nameSearchRules={profSearchInput:['.prof-dropdown [data-select-profile]'],piReferredByInput:['[data-pick-referrer-id]'],peopleSearchInp:['[data-pick-person-key]','peopleSearchArrowBtn'],biName:['#biNames [data-bi-profile]','biAdd']};
    const customNameFields={paySbNameInp:'people',stsSearchInp:'profiles'};
    function nameChoices(input){return Array.from(document.querySelectorAll(nameSearchRules[input.id]?.[0]||'#cmNameChoices button'));}
    function closeCustomNames(){document.getElementById('cmNameChoices')?.remove();}
    function showCustomNames(input){closeCustomNames();const q=input.value.trim().toLowerCase();if(!q)return;const matches=(state[customNameFields[input.id]]||[]).filter(p=>String(p.name||'').toLowerCase().includes(q));if(!matches.length)return;const panel=document.createElement('div');panel.id='cmNameChoices';panel.style.cssText='position:absolute;z-index:1000;background:white;border:1px solid #cbd5e1;max-height:200px;overflow:auto;left:0;right:0';input.parentElement.style.position='relative';input.after(panel);matches.forEach(p=>{const b=document.createElement('button');b.type='button';b.innerHTML=v197Highlight(p.name,q);b.style.cssText='display:block;width:100%;text-align:left;padding:8px;color:#1e293b';b.onmousedown=e=>e.preventDefault();b.onclick=()=>{input.value=p.name;if(input.id==='paySbNameInp')state.paymentUi&&(state.paymentUi.sbName=p.name);input.dispatchEvent(new Event('input',{bubbles:true}));closeCustomNames();};panel.append(b);});}
    document.addEventListener('input',e=>{const id=e.target.id;if(customNameFields[id]){const input=document.getElementById(id);if(input)showCustomNames(input);}});
    document.addEventListener('keydown',e=>{const input=e.target,rule=nameSearchRules[input.id];if(!rule&&!customNameFields[input.id])return;let opts=nameChoices(input);if(e.key==='Escape'){closeCustomNames();opts.forEach(b=>b.parentElement.style.display='none');return;}if(!opts.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();let i=opts.findIndex(b=>b.dataset.cmKeyActive==='1');i=i<0?(e.key==='ArrowDown'?0:opts.length-1):(i+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length;opts.forEach((b,j)=>{b.dataset.cmKeyActive=j===i?'1':'0';b.style.background=j===i?'#dbeafe':'';b.style.color=j===i?'#1e3a8a':'';});opts[i].scrollIntoView({block:'nearest'});}else if(e.key==='Enter'){const b=opts.find(b=>b.dataset.cmKeyActive==='1')||(opts.length===1?opts[0]:null);if(!b)return;e.preventDefault();b.click();if(rule?.[1])document.getElementById(rule[1])?.click();else if(input.id==='payEntryProfileInp'||input.id==='payEntryPeopleNameInp'){document.getElementById(input.id==='payEntryProfileInp'?'payCashAmountInp':'payEntryPeopleMobInp')?.focus();}}});
    document.addEventListener('click',e=>{if(!e.target.closest('#cmNameChoices')&&!customNameFields[e.target.id])closeCustomNames();for(const [id,rule] of Object.entries(nameSearchRules)){if(e.target.id===id||e.target.closest(rule[0]))continue;const opts=document.querySelectorAll(rule[0]);opts.forEach(b=>{if(id==='biName')b.remove();else b.parentElement.style.display='none';});}});


    // Global data-entry keyboard navigation, after existing autocomplete handlers.
    document.addEventListener('keydown', function(e){
      if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
      const a=e.target, key=e.key;
      if(!['Enter','ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(key))return;
      const selector='input:not([type=hidden]):not([type=button]):not([type=submit]):not([type=reset]):not([type=file]):not([type=radio]),select,textarea,[contenteditable=true]';
      if(!a.matches?.(selector))return;
      if(a.matches('textarea,[contenteditable=true]')&&key==='Enter')return;
      if(a.matches('select,input[type=date],input[type=time],input[type=month],input[type=week],input[type=range]')&&key!=='Enter')return;
      if(a.matches('input[type=checkbox]')&&key==='Enter')return;
      const root=a.closest('dialog,[role=dialog],.modal')||document.getElementById('appRoot')||document.body;
      const fields=[...root.querySelectorAll(selector)].filter(x=>!x.disabled&&!x.readOnly&&x.tabIndex>=0&&x.getClientRects().length&&getComputedStyle(x).visibility==='visible');
      const i=fields.indexOf(a);if(i<0)return;
      let next;
      if(key==='Enter')next=fields[i+1];
      else {
        // Left/right retain normal text editing until the caret reaches an edge.
        if(key==='ArrowLeft'||key==='ArrowRight'){
          try{if(a.selectionStart!==null&&(a.selectionStart!==a.selectionEnd||(key==='ArrowLeft'?a.selectionStart>0:a.selectionEnd<a.value.length)))return;}catch(_){}
        }
        const r=a.getBoundingClientRect(), x=r.left+r.width/2,y=r.top+r.height/2;
        const horizontal=key==='ArrowLeft'||key==='ArrowRight', sign=key==='ArrowLeft'||key==='ArrowUp'?-1:1;
        const ranked=fields.filter(b=>b!==a).map(b=>{const t=b.getBoundingClientRect(),dx=t.left+t.width/2-x,dy=t.top+t.height/2-y;const forward=(horizontal?dx:dy)*sign, cross=Math.abs(horizontal?dy:dx);return {b,forward,cross,score:forward+cross*4};}).filter(t=>t.forward>4).sort((u,v)=>u.score-v.score);
        next=ranked[0]?.b;
      }
      if(next){e.preventDefault();next.focus();if(next.matches('input:not([type=checkbox]):not([type=date])'))try{next.select();}catch(_){} }
      else if(key==='Enter')e.preventDefault();
    });

    updateClock();
    setInterval(updateClock, 1000);
  
function v94Date(){return new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)}
function v94Id(){return globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2)}
function v94Counts(c){return Object.entries(c.stock||{}).filter(([t,v])=>bxTotal(v)>0).map(([t,v])=>t+' ('+bxTotal(v)+')').join(', ')}
function v94Rows(id){return bxStore().sheets.filter(s=>String(s.profileId)===String(id)).flatMap(s=>s.rows||[]).filter(r=>r.amount!==''&&r.amount!=null).sort((a,b)=>String(b.date).localeCompare(String(a.date)))}

function v96Editor(snapshot){
 const data=JSON.stringify(snapshot).replace(/</g,'\\u003c');
 const run=function(){
 let s=JSON.parse(document.getElementById('sheet-data').textContent);const $=id=>document.getElementById(id), uid=()=>crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2), day=()=>new Date().toLocaleDateString('en-CA');
 const key='cm-sheet-v151-'+s.profileId+'-'+(s.sheetId||'legacy');try{const old=JSON.parse(localStorage.getItem(key));if(old&&old.profileId===s.profileId){for(const k of ['customers','rows','moves']){const ids=new Set(s[k].map(x=>x.id));s[k]=s[k].map(x=>old[k].find(y=>y.id===x.id)||x);s[k].push(...old[k].filter(x=>!ids.has(x.id)));} }}catch(e){}
 function save(){try{localStorage.setItem(key,JSON.stringify(s));$('save-status').textContent='Saved in this browser. Download updated sheet to keep a portable copy.'}catch(e){$('save-status').textContent='Browser storage unavailable. Download updated sheet before closing.'} $('sheet-data').textContent=JSON.stringify(s).replace(/</g,'\\u003c');}
 let selected='';const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 function draw(){ $('name').textContent=s.profileName; $('list').replaceChildren();$('customer').replaceChildren();const q=$('query').value.toLowerCase();for(const c of s.customers){const p=document.createElement('p');p.textContent=c.name+' | '+(c.mobile||'')+' | '+(c.address||'')+' | '+Object.entries(c.stock||{}).map(([t,v])=>t+' ('+Object.values(v).reduce((a,b)=>a+Number(b||0),0)+')').join(', ');const edit=document.createElement('button');edit.textContent='Edit';edit.onclick=()=>{editing=c.id;$('newname').value=c.name;$('mobile').value=c.mobile||'';$('address').value=c.address||'';$('add').textContent='Save Customer';$('newname').focus()};p.append(' ',edit);$('list').append(p);if(![c.name,c.mobile].some(v=>String(v||'').toLowerCase().includes(q)))continue;const o=document.createElement('option');o.value=c.id;o.textContent=c.name+' — '+(c.mobile||'');$('customer').append(o)}if([...$('customer').options].some(o=>o.value===selected))$('customer').value=selected;selected=$('customer').value;$('date').textContent=today();save()}
 function history(){const mode=$('period').value;$('entry').hidden=mode!=='New Collection';$('history').replaceChildren();$('dates').hidden=mode!=='Custom Date';if(mode==='New Collection')return;let from=$('from').value,to=$('to').value||today();const d=new Date();const n={'Last Month':1,'Last 3 Months':3,'Last 6 Months':6}[mode];if(n){d.setDate(1);d.setMonth(d.getMonth()-n+1);from=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-01';to=today()}if(mode==='Last Year'||mode==='Last 2 Years'){from=(d.getFullYear()-(mode==='Last 2 Years'?1:0))+'-01-01';to=d.getFullYear()+'-12-31'}if(mode==='Custom Date'&&(!from||from>to))return;const cs=$('all').checked?s.customers:s.customers.filter(c=>String(c.id)===selected);for(const c of cs){const h=document.createElement('h3');h.textContent=c.name+' — '+(c.mobile||'');$('history').append(h);let rr=s.rows.filter(r=>String(r.customerId)===String(c.id)).sort((a,b)=>b.date.localeCompare(a.date));if(mode==='Last Payment'){const p=document.createElement('p');p.textContent=rr.length?rr[0].date+' | '+rr[0].amount:'Not Collected';$('history').append(p);continue}rr=rr.filter(r=>r.date>=from&&r.date<=to);let y=+from.slice(0,4),m=+from.slice(5,7);while(y+'-'+String(m).padStart(2,'0')<=to.slice(0,7)){const k=y+'-'+String(m).padStart(2,'0'),a=rr.filter(r=>r.date.slice(0,7)===k),p=document.createElement('p');p.textContent=k+' | '+(a.length?a.reduce((v,r)=>v+Number(r.amount),0):k>today().slice(0,7)?'Future':c.date&&k<c.date.slice(0,7)?'Before registration':'Not Collected');$('history').append(p);if(++m===13){m=1;y++}}}}
 $('query').oninput=()=>{draw();history()};$('customer').onchange=()=>{selected=$('customer').value;history()};$('period').onchange=history;$('all').onchange=history;$('filter').onclick=history;
 let editing=null;$('add').onclick=()=>{const name=$('newname').value.trim(),mobile=$('mobile').value.trim();if(!name)return alert('Enter name');if(s.customers.some(c=>c.id!==editing&&c.name.trim().toLowerCase()===name.toLowerCase()&&String(c.mobile||'').replace(/\D/g,'')===mobile.replace(/\D/g,'')))return alert('Customer already exists');if(editing){const c=s.customers.find(c=>c.id===editing);Object.assign(c,{name,mobile,address:$('address').value.trim()});editing=null;$('add').textContent='Add Customer'}else{s.customers.push({id:uid(),pid:s.profileId,name,mobile,address:$('address').value.trim(),stock:{},date:today()})};$('newname').value=$('mobile').value=$('address').value='';draw()};
 $('payment').onclick=()=>{const c=s.customers.find(c=>String(c.id)===selected),amount=Number($('amount').value);if(!c||!Number.isFinite(amount)||amount<=0)return alert('Enter valid collection');s.rows.push({id:uid(),customerId:c.id,name:c.name,date:today(),amount});$('amount').value='';draw();alert('Collection saved')};
 function file(html){save();return new File([html?'<!doctype html>'+document.documentElement.outerHTML:JSON.stringify(s)],'CM-sheet-'+s.profileId+(html?'.html':'.json'),{type:html?'text/html':'application/json'})}function download(f){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}$('download').onclick=()=>download(file(true));$('return').onclick=()=>download(file(false));$('share').onclick=async()=>{const f=file(false);if(/Android|iPhone|iPad/i.test(navigator.userAgent) && navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')download(f)}}else download(f)};draw();history();
 };
 return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Editable Profile Sheet</title><style>body{font:16px Arial;background:#f3f6fa;color:#16334a;max-width:800px;margin:auto;padding:16px}section{background:white;padding:16px;margin:12px 0;border-radius:12px}input,select,button{padding:10px;margin:5px;max-width:95%;box-sizing:border-box}button{background:#155e75;color:white;border:0;border-radius:7px}p{border-bottom:1px solid #ddd;padding:8px}</style></head><body><h1 id="name"></h1><section><h2>Customers</h2><input id="newname" placeholder="Name"><input id="mobile" placeholder="Mobile"><input id="address" placeholder="Address"><button id="add">Add Customer</button><div id="list"></div></section><section><h2>Collection</h2><input id="query" placeholder="Search Customer name or mobile"><select id="customer"></select><div id="entry"><span id="date"></span><input id="amount" type="number" min="0" step="0.01" placeholder="Collection Amount"><button id="payment">Save Collection</button></div><label><input id="all" type="checkbox">All Customers (history)</label><select id="period"><option>New Collection</option><option>Last Payment</option><option>Last Month</option><option>Last 3 Months</option><option>Last 6 Months</option><option>Last Year</option><option>Last 2 Years</option><option>Custom Date</option></select><div id="dates" hidden><input id="from" type="date"><input id="to" type="date"><button id="filter">Search</button></div><div id="history"></div></section><p id="save-status" role="status"></p><button id="download">Download Updated Editable Sheet</button><button id="return">Download Return Data</button><button id="share">Share Return Data</button><script type="application/json" id="sheet-data">'+data+'<\/script><script>('+run.toString()+')()<\/script><style>input[type=checkbox],label:has(input[type=checkbox]){touch-action:manipulation}input[type=checkbox]{cursor:pointer;transition:none!important;animation:none!important}</style><style>.v220grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.v220grid section{min-width:0;padding:10px;border:1px solid #dbe5eb;border-radius:10px;background:#fff}.v220grid h4{color:#115e59;margin:0 0 12px}.v220grid input{width:100%;min-width:0;box-sizing:border-box}.v220grid form{display:grid;gap:8px;margin-bottom:12px}.v220row{padding:9px 0;border-bottom:1px solid #e2e8f0;overflow-wrap:anywhere}.v220row small{display:block;margin:4px 0}.v220row button{font-size:11px;padding:5px}@media(max-width:600px){.v220grid{grid-template-columns:1fr}}</style></body></html>';
}

function v94Sheet(root,id){v240Combined(root,id);}
function v94Customers(root,id,editable){const b=bxStore(),p=state.profiles.find(p=>String(p.id)===String(id));root.innerHTML=`<section class="bx-issue-panel">${editable?'':`<h3>${esc(p.name)}</h3>`}<div class="v95-customer-actions">${editable?'<button data-add>Add Customer</button>':''}<button data-search>Search Customer</button><button data-all>All</button><span style="flex:1"></span></div><input data-q placeholder="Search name or mobile" hidden><div data-form></div><div data-report hidden><button data-full style="float:right">Full Address</button><div data-list></div></div></section>`;const $=k=>root.querySelector('[data-'+k+']');let full=false;function draw(){const q=$('q').value.toLowerCase(),cs=b.customers.filter(c=>String(c.pid)===String(id)&&[c.name,c.mobile].some(v=>String(v||'').toLowerCase().includes(q)));$('report').hidden=false;v85RenderReport($('list'),p.name+' — Customers',full?['Name','Mobile','Full Address','Box Type & Count','Added By','Source']:['Name','Mobile','Box Type & Count','Added By','Source'],cs.map(c=>full?[c.name,c.mobile,[c.address,c.landmark].filter(Boolean).join(', '),v94Counts(c),v209Added(c),c.handoverFrom?'Handed Over Sheet':'Own Sheet']:[c.name,c.mobile,v94Counts(c),v209Added(c),c.handoverFrom?'Handed Over Sheet':'Own Sheet']))} $('all').onclick=()=>{$('q').hidden=true;$('q').value='';draw()};$('search').onclick=()=>{$('q').hidden=false;$('q').focus();draw()};$('q').oninput=draw;$('full').onclick=()=>{full=!full;draw()};if($('import'))$('import').onclick=()=>v94Import($('form'),id);if($('add'))$('add').onclick=()=>{const fields=['profileName','houseName','mobile','place','localBodyType','localBodyName','landmark','pincode','district','state','country'];const form=$('form');form.innerHTML=`<h4>Add Customer</h4>${fields.map(k=>`<label>${esc(k.replace(/([A-Z])/g,' $1').replace(/^./,x=>x.toUpperCase()))}<input data-field="${k}"></label>`).join('')}<button data-box>Add Box</button><div data-grid></div><button data-create>Add & Create</button>`;const h=b.hold[id]||{};form.querySelector('[data-box]').onclick=()=>{form.querySelector('[data-grid]').innerHTML=b.types.filter(t=>bxTotal(h[t])>0).map(t=>`<label>${esc(t)} — Available ${bxTotal(h[t])}<input type="number" min="0" step="1" data-type="${esc(t)}" placeholder="0"></label>`).join('')||'No boxes available'};form.querySelector('[data-create]').onclick=()=>{const info=Object.fromEntries([...form.querySelectorAll('[data-field]')].map(x=>[x.dataset.field,x.value.trim()]));if(!info.profileName)return showToast('Enter customer name');const qty=[...form.querySelectorAll('[data-type]')].map(x=>[x.dataset.type,Number(x.value||0)]);if(qty.some(([t,n])=>!Number.isInteger(n)||n<0||n>bxTotal(h[t])))return showToast('Invalid or insufficient box count');const c={id:v94Id(),pid:id,addedById:id,addedByName:p.name,name:info.profileName,mobile:info.mobile,address:[info.houseName,info.place,info.localBodyName,info.pincode,info.district,info.state,info.country].filter(Boolean).join(', '),landmark:info.landmark,personal:info,stock:{},date:v94Date()};const changes=[];for(const [t,n] of qty){let left=n;for(const k of ['Fresh','Used','Damaged']){const take=Math.min(left,Number(h[t]?.[k]||0));if(take){h[t][k]-=take;bxBucket(c.stock,t)[k]+=take;changes.push({t,k,n:take});left-=take}}}b.customers.push(c);if(changes.length)b.moves.push({id:v94Id(),date:v94Date(),profileId:id,customerId:c.id,action:'Issue',changes});saveState();form.innerHTML='';draw();showToast('Customer created')}}}
function v94Collection(root,id,editable){const b=bxStore(),p=state.profiles.find(p=>String(p.id)===String(id));root.innerHTML=`<section class="bx-issue-panel">${editable?'':`<h3>${esc(p.name)}</h3>`}<button data-all>All</button> <button data-search>Search Customer</button><input data-q placeholder="Search customer" hidden><div data-entry></div><label>History <select data-period><option>Last Payment</option><option>Last Month</option><option>Last 3 Months</option><option>Last 6 Months</option><option>Last Year</option><option>Custom Date</option></select></label><label>From Date<input data-from type="date"></label><label>To Date<input data-to type="date" value="${v94Date()}"></label><button data-filter>Search</button><div data-history></div></section>`;const $=k=>root.querySelector('[data-'+k+']');const cs=()=>b.customers.filter(c=>String(c.pid)===String(id)&&[c.name,c.mobile].some(v=>String(v||'').toLowerCase().includes($('q').value.toLowerCase())));function draw(){const rows=v94Rows(id);$('entry').innerHTML=cs().map(c=>{const last=rows.find(r=>String(r.customerId)===String(c.id));return `<div style="border-bottom:1px solid #ddd;padding:8px">${esc(c.name)} — ${esc(c.mobile)} — Last Collection: ${esc(last?.amount??'—')} ${esc(last?.date||'')}${editable?`<label>Collection Date<input type="date" value="${v94Date()}" data-date></label><label>Collection<input type="number" min="0" step="0.01" data-amount></label><button data-save="${esc(c.id)}">Save Collection</button>`:''}</div>`}).join('');$('entry').querySelectorAll('[data-save]').forEach(btn=>btn.onclick=()=>{const c=cs().find(c=>String(c.id)===btn.dataset.save),parent=btn.parentElement,a=parent.querySelector('[data-amount]').value,d=parent.querySelector('[data-date]').value;if(!d||a===''||!Number.isFinite(+a)||+a<=0)return showToast('Enter valid collection');b.sheets.push({profileId:id,rows:[{id:v94Id(),customerId:c.id,name:c.name,date:d,amount:+a}]});saveState();draw();showToast('Collection saved')})}function history(){let rows=v94Rows(id).filter(r=>String(r.name||'').toLowerCase().includes($('q').value.toLowerCase())||cs().some(c=>String(c.id)===String(r.customerId)));let from=$('from').value,to=$('to').value;if($('period').value==='Last Payment'&&!from){const seen=new Set();rows=rows.filter(r=>!seen.has(r.customerId)&&seen.add(r.customerId))}else{if(!from&&$('period').value!=='Custom Date'){const d=new Date(),n={'Last Month':1,'Last 3 Months':3,'Last 6 Months':6,'Last Year':12}[$('period').value];if(n){d.setMonth(d.getMonth()-n);from=d.toISOString().slice(0,10)}}rows=rows.filter(r=>(!from||r.date>=from)&&(!to||r.date<=to))}v85RenderReport($('history'),p.name+' — Collection History',['Date','Customer','Mobile','Amount'],rows.map(r=>[r.date,r.name,cs().find(c=>String(c.id)===String(r.customerId))?.mobile||'',r.amount]))} $('all').onclick=()=>{$('q').value='';$('q').hidden=true;draw()};$('search').onclick=()=>{$('q').hidden=false;$('q').focus()};$('q').oninput=draw;$('filter').onclick=history;$('from').onchange=()=>{$('period').value='Custom Date'};$('to').onchange=()=>{$('period').value='Custom Date'};draw()}
function v94Import(root,id){v240CustomerWork(root,id);}


function v97Customers(root,id){root.innerHTML=`<section class="v98-controls"><h3>${esc(id==null?"All Profiles":state.profiles.find(p=>String(p.id)===String(id))?.name||"")} — Customers</h3><div class="v98-actions"><button data-all>All</button><button data-search>Search Customer</button><button data-full>Full Address</button></div><input data-q placeholder="Search Customer name or mobile" hidden></section><div data-report></div>`;let full=false;const q=root.querySelector('[data-q]');function draw(){const h=['Profile Name','Customer Name','Mobile Number',...(full?['Full Address']:[]),'Box Type & Count','Added By','Source'];const rows=[];for(const p of state.profiles.filter(p=>id==null||String(p.id)===String(id)).sort((a,b)=>a.name.localeCompare(b.name))){const cs=bxStore().customers.filter(c=>String(c.pid)===String(p.id)&&[c.name,c.mobile].some(v=>String(v||'').toLowerCase().includes(q.value.toLowerCase()))).sort((a,b)=>a.name.localeCompare(b.name));cs.forEach((c,i)=>rows.push([i===0?p.name:'',c.name,c.mobile||'',...(full?[[c.address,c.landmark].filter(Boolean).join(', ')]:[]),v94Counts(c),v209Added(c),c.handoverFrom?'Handed Over Sheet':'Own Sheet']));}v85RenderReport(root.querySelector('[data-report]'),'Customers',h,rows)}q.oninput=draw;root.querySelector('[data-search]').onclick=()=>{q.hidden=false;q.focus()};root.querySelector('[data-all]').onclick=()=>{q.value='';q.hidden=true;draw()};root.querySelector('[data-full]').onclick=e=>{full=!full;e.target.textContent=full?'Name & Mobile':'Full Address';draw()};draw()}
function v97Tracking(root,id){const p=state.profiles.find(p=>String(p.id)===String(id));const today=v94Date();root.innerHTML=`<section class="bx-issue-panel"><h3>${esc(p.name)} — Collection Tracking</h3><div class="bx-filter v98-controls"><label>Period<select data-preset><option>Custom Date</option><option>Last Year</option><option>Last 2 Years</option></select></label><label>Collected By — From Date<input data-from type="date" value="${today.slice(0,4)}-01-01"></label><label>To Date<input data-to type="date" value="${today}"></label><div class="v98-actions"><button data-all>All Customers</button><button data-search>Search Customer</button><button data-go>Search</button></div><label data-query hidden>Customer<input data-q placeholder="Search name or mobile"></label></div><div data-report></div></section>`;const $=k=>root.querySelector('[data-'+k+']');$('search').onclick=()=>{$('query').hidden=false;$('q').focus()};function draw(){const from=$('from').value,to=$('to').value;if(!from||!to||from>to)return showToast('Select valid date range');const months=[];let y=+from.slice(0,4),m=+from.slice(5,7);while(`${y}-${String(m).padStart(2,'0')}`<=to.slice(0,7)){if(months.length>=1200)return showToast('Date range too large');months.push(`${y}-${String(m).padStart(2,'0')}`);if(++m===13){m=1;y++}}const h=['Customer Name','Mobile Number',...months.map(k=>new Date(+k.slice(0,4),+k.slice(5)-1,1).toLocaleString('en',{month:'short',year:'numeric'})),'Total','Remarks'];const entries=v94Rows(id).filter(r=>r.date>=from&&r.date<=to);const rows=bxStore().customers.filter(c=>String(c.pid)===String(id)&&[c.name,c.mobile].some(v=>String(v||'').toLowerCase().includes($('q').value.toLowerCase()))).map(c=>{const rr=entries.filter(r=>String(r.customerId)===String(c.id));const missing=[];const vals=months.map(k=>{const a=rr.filter(r=>r.date.slice(0,7)===k);if(a.length)return a.reduce((n,r)=>n+Number(r.amount),0);if(k>today.slice(0,7))return 'Future';if(c.date&&k<c.date.slice(0,7))return 'Before registration';missing.push(k);return 'Not Collected'});return [c.name,c.mobile||'',...vals,rr.reduce((n,r)=>n+Number(r.amount),0),missing.length?'Not Collected: '+missing.join(', '):'—']});v85RenderReport($('report'),p.name+' — Collection Tracking '+from+' to '+to,h,rows);$('report').querySelectorAll('td').forEach(td=>{if(td.textContent.startsWith('Not Collected'))td.style.color='#b91c1c'})}$('preset').onchange=()=>{const n=$('preset').value;if(n!=='Custom Date'){$('from').value=(+today.slice(0,4)-(n==='Last 2 Years'?1:0))+'-01-01';$('to').value=today.slice(0,4)+'-12-31';draw()}};$('go').onclick=draw;$('all').onclick=()=>{$('q').value='';draw()};$('q').oninput=draw;draw()}

let v116Unlocked=false;
function v116BillSearch(root,open){root.innerHTML='<input placeholder="Book number or Bill number" id="v116Q"><div id="v116Results"></div>';const q=root.querySelector('input'),out=root.querySelector('#v116Results');q.oninput=()=>{const v=q.value.trim().toLowerCase();out.innerHTML='';if(!v)return;for(const b of [...(state.bills||[]),...(state.archivedBills||[])]){if(![b.billNo,b.originalBillNo,...(b.lines||[]).map(l=>l.number)].some(x=>String(x||'').toLowerCase()===v))continue;const btn=document.createElement('button');btn.textContent=(b.billNo||b.originalBillNo||'')+' — '+b.date+' — '+b.profileName;btn.onclick=()=>{if(b.archiveMode){out.innerHTML=bxTable(['Type','Serial','Book','Status','Amount'],b.lines.map(l=>[l.type,l.serial,l.number,l.status,l.amount]))+bxTable(['Summary','Amount'],Object.entries(b.summary||{}));}else open(b);};out.append(btn);}};}
function v116Login(){let pass=localStorage.getItem('cm116Admin');if(!pass){const a=prompt('Create Password');if(!a)return;if(a!==prompt('Confirm Password'))return showToast('Passwords do not match');localStorage.setItem('cm116Admin',a);}else if(prompt('Enter Password')!==pass)return showToast('Incorrect password');v116Unlocked=true;v116Panel();}
function v116LegacyPanel(){const d=document.createElement('dialog');d.style.cssText='width:90%;max-width:850px;max-height:85vh;overflow:auto';document.body.append(d);d.innerHTML='<h2>Administration</h2><button data-close>Close</button> <button data-tab="Status">Status</button> <button data-tab="Books">Books</button> <button data-tab="Box">Box</button><div data-body></div>';d.onclose=()=>{v116Unlocked=false;d.remove();renderView()};d.querySelector('[data-close]').onclick=()=>d.close();const root=d.querySelector('[data-body]');state.v116Trash??=[];function draw(tab,sub='Types'){root.innerHTML=(tab==='Status'?'':'<button data-sub="Types">Types</button> <button data-sub="Items">'+(tab==='Books'?'Books':'Boxes')+'</button> <button data-sub="Trash">Trash</button>')+'<input data-q placeholder="Search name, type, serial or number"><div data-list></div>';root.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>draw(tab,b.dataset.sub));const q=root.querySelector('[data-q]'),list=root.querySelector('[data-list]');function refresh(){list.innerHTML='';const match=x=>String(x).toLowerCase().includes(q.value.toLowerCase());function row(label,action,fn){if(!match(label))return;const div=document.createElement('div');div.style.padding='8px';div.textContent=label+' ';const b=document.createElement('button');b.textContent=action;b.onclick=fn;div.append(b);list.append(div);}if(tab==='Status'){for(const p of state.profiles)row(p.name+' — '+p.status,p.status==='Archive'?'Active':'Archive',()=>{setProfileStatusAction(p.id,p.status==='Archive'?'Active':'Archive');refresh()});return;}const box=tab==='Box',store=bxStore(),types=box?store.types:state.bookTypes;const stock=()=>bwRows().filter(r=>['Non Collected','Partial','Collected'].includes(r.status));function archive(rec){if(!confirm('Archive '+rec.label+'?'))return;state.v116Trash.push({...rec,tab,date:todayFormatted()});saveState();refresh();}if(sub==='Trash'){for(const r of state.v116Trash.filter(r=>r.tab===tab))row(r.date+' — '+r.label,'Active',()=>{if(!confirm('Restore?'))return;if(r.kind==='type'){if(!types.includes(r.type))types.push(r.type);}else if(r.kind==='box'){if(!types.includes(r.type))types.push(r.type);bxBucket(store.stock,r.type)[r.condition]+=r.count;}else{if(!types.includes(r.type))types.push(r.type);(r.box?state.boxes:state.books).push(r.book);}state.v116Trash=state.v116Trash.filter(x=>x!==r);saveState();refresh()});return;}if(sub==='Types'){for(const t of [...types])row(t,'Archive',()=>{if(box?bxTotal(store.stock[t])||Object.values(store.hold).some(h=>bxTotal(h[t]))||store.customers.some(c=>bxTotal(c.stock?.[t])):bwRows().some(r=>r.type===t))return showToast('Archive stock items first; issued or lost records cannot be archived');if(!confirm('Archive type?'))return;types.splice(types.indexOf(t),1);state.v116Trash.push({tab,kind:'type',type:t,label:t,date:todayFormatted()});saveState();refresh()});}else if(box){for(const t of types)for(const k of ['Fresh','Used','Damaged'])if(store.stock[t]?.[k]>0)row(t+' — '+k+' — '+store.stock[t][k],'Archive',()=>{const n=Number(prompt('Count to archive','1'));if(!Number.isInteger(n)||n<1||n>store.stock[t][k]||!confirm('Archive stock?'))return;store.stock[t][k]-=n;state.v116Trash.push({tab,kind:'box',type:t,condition:k,count:n,label:t+' '+k+' × '+n,date:todayFormatted()});saveState();refresh()});}else for(const r of stock())row(r.type+' '+r.serial+' '+r.number+' — '+r.status,'Archive',()=>{const arr=state.books.some(b=>String(b.id)===r.id)?state.books:state.boxes;const book=arr.find(b=>String(b.id)===r.id);if(!book||!confirm('Archive book?'))return;arr.splice(arr.indexOf(book),1);state.v116Trash.push({tab,kind:'book',type:r.type,box:arr===state.boxes,book,label:r.type+' '+r.serial+' '+r.number,date:todayFormatted()});saveState();refresh()});}q.oninput=refresh;refresh();}d.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>draw(b.dataset.tab));draw('Status');d.showModal();}

function v116Report(i,f,body){
 const opts=xs=>'<option value="">All</option>'+[...new Set(xs.filter(Boolean))].sort().map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join('');
 if(i===16){f.innerHTML=`<label>Section<select id="trKind"><option>Books</option><option>Box</option></select></label><label>Records<select id="trType"><option value="type">Types</option><option value="items">Books / Boxes</option></select></label><label>From Date<input id="trFrom" type="date"></label><label>To Date<input id="trTo" type="date"></label><label>Search<input id="trQ"></label>`;const $=id=>document.getElementById(id);function draw(){const k=$('trKind').value,t=$('trType').value,q=$('trQ').value.toLowerCase();let rr=filterByDateRange((state.v116Trash||[]).filter(r=>r.tab===k&&(t==='type'?r.kind==='type':r.kind!=='type')&&String(r.label||r.type).toLowerCase().includes(q)),$('trFrom').value,$('trTo').value);const h=t==='type'?['Date','Type']:k==='Books'?['Date','Type','Serial','Book Number']:['Date','Type','Condition','Count'];let rows=rr.map(r=>t==='type'?[r.date,r.type]:k==='Books'?[r.date,r.type,r.book?.bookSerial||'',r.book?.bookNumber||r.book?.bookNo||r.book?.boxNo||'']:[r.date,r.type,r.condition,r.count]);rows.push(['Total',...Array(h.length-2).fill(''),rr.reduce((n,r)=>n+(r.kind==='box'?Number(r.count):1),0)]);v85RenderReport(body,'Trash — '+k+' — '+t,h,rows);}f.querySelectorAll('input,select').forEach(x=>x.oninput=draw);draw();return;}
 const all=bwRows();f.innerHTML=`<label>Serial<select id="brSerial">${opts(all.map(r=>r.serial))}</select></label><label>Type<select id="brType">${opts([...(state.bookTypes||[]),...all.map(r=>r.type)])}</select></label><label>Book Number<input id="brQ" placeholder="1 10 or 101"></label><label><input type="checkbox" id="brAll" ${i===15?'checked':''}>All</label>${bwStatuses.map(x=>`<label><input type="checkbox" data-br="${esc(x)}" ${i===15||x==='Partial'?'checked':''}>${esc(x)}</label>`).join('')}`;const $=id=>document.getElementById(id),checks=[...f.querySelectorAll('[data-br]')];function draw(){const rows=bwFilter(bwRows(),$('brQ').value,$('brSerial').value,$('brType').value?[$('brType').value]:[...new Set(bwRows().map(r=>r.type))],checks.filter(x=>x.checked).map(x=>x.dataset.br));const data=rows.map(r=>{const b=[...state.books,...state.boxes].find(x=>String(x.id)===r.id);return [r.serial,r.type,r.number,b?v131Leaves(r.id,false).text:'',r.status,r.billNos.map(n=>'('+n+')').join(', '),r.billNos.map(n=>{const t=document.createElement('div');t.innerHTML=bwBillLeafDetails(r.id,n);return t.textContent;}).join(' | ')];});data.push(['Total','','','',rows.length,'','']);v85RenderReport(body,i===17?'Partial Book Report':'Books Report',['Serial','Type','Book Number','Leaves','Status','Bill No.','Bill Leaf History'],data);const trs=body.querySelectorAll('tbody tr');rows.forEach((r,j)=>{const td=trs[j]?.cells[5];if(td)td.innerHTML=r.billNos.map(n=>bwBillLeafDetails(r.id,n)).join(' ');});} $('brAll').onchange=()=>{checks.forEach(x=>x.checked=$('brAll').checked);draw()};checks.forEach(x=>x.onchange=()=>{$('brAll').checked=checks.every(x=>x.checked);draw()});['brSerial','brType','brQ'].forEach(k=>$(k).oninput=draw);draw();
}

function v117Save(){
  const p=state.profiles.find(p=>p.id===state.profileUi.selectedProfileId);if(!p)return;
  const d=getDraftFor(p.id,'personal',p.subData.personal),w=getDraftFor(p.id,'work',p.subData.work);
  if(!String(d.profileName||'').trim()||!String(d.mobile||'').trim()||!String(w.department||'').trim()){showToast('Profile Name, Mobile and Department are compulsory');return;}
  const fe=v253IsFieldExec({subData:{work:w}});if(fe)w.department='FIELD EXECUTIVE';
  const salaryDraft=getDraftFor(p.id,'salary',p.subData.salary||{});
  if(fe){
    const fromDom=v253PeriodsFromDom();
    const periods=fromDom===null?v230Periods(p):fromDom;
    if(!periods.length){showToast('Select at least one Collection Period for a Field Executive.');return;}
    const groups=v253ConfiguredGroups(salaryDraft);
    if(groups.length>1&&periods.length<2){showToast('Salary Information is configured for both G1 and G2. Select both Collection Periods.');return;}
    p.periods=[...new Set(periods)].sort((a,b)=>a-b);p.period=p.periods.length===1?p.periods[0]:null;p.salaryGroups=p.periods.map(n=>'G'+n);
    salaryDraft.customCommissionPlans=(Array.isArray(salaryDraft.customCommissionPlans)?salaryDraft.customCommissionPlans:[]).map(x=>({...x,group:v253PlanGroup(x,salaryDraft)}));
  }else{p.periods=[];p.period=null;p.salaryGroups=[];}
  v117Batch=true;try{for(const k of ['personal','work','salary','partner_ledger','relief','assets']){if(['salary','relief','assets'].includes(k)&&!fe)continue;const x=getDraftFor(p.id,k,p.subData[k]||{});if(k==='personal'||k==='work'||JSON.stringify(x)!==JSON.stringify(p.subData[k]))saveSubheadingProfile(p.id,k);}saveState();}finally{v117Batch=false;}
  delete state.profileUi.draftsByProfile[p.id];state.profileUi.selectedProfileId=null;state.profileUi.searchQuery='';state.profileUi.activeSubKey='';state.profileUi.dropdownOpen=false;v117Open.clear();v119SavedMenu=true;saveState();renderView();showToast('Profile saved');
}
let v117List=null,v117Index=-1,v117Input=null;
function v117Close(){v117List?.remove();v117List=null;v117Index=-1;}
function v117Values(a){const pi=a.dataset.piField,wk=a.dataset.wkField,sa=a.dataset.salField,sp=a.dataset.salPlanProp;if(pi&&/house|place|localbodyname|landmark|pincode|district|state|country/i.test(pi))return state.profiles.map(p=>p.subData.personal?.[pi]);if(wk==='department')return ['Field Executive','Office',...state.profiles.map(p=>p.subData?.work?.department)];if(wk&&wk!=='department')return state.profiles.map(p=>p.subData.work?.[wk]);if(sa)return state.profiles.map(p=>p.subData?.salary?.[sa]);if(sp)return state.profiles.flatMap(p=>(p.subData?.salary?.customCommissionPlans||[]).map(x=>x[sp]));if(/serial/i.test(a.id))return state.bookSerials||[];if(/type/i.test(a.id)&&/^(po|pg|bx)/i.test(a.id))return /bx/i.test(a.id)?state.boxTypes||[]:state.bookTypes||[];return [];}
function v117Suggest(a){v117Close();if(!a.value.trim())return;const vals=[...new Set(v117Values(a).filter(x=>typeof x==='string'||typeof x==='number').map(String).filter(x=>x&&x.toLowerCase().includes(a.value.toLowerCase())))];if(!vals.length)return;v117Input=a;const l=document.createElement('div');v117List=l;l.style.cssText='position:absolute;z-index:999;background:white;border:1px solid #94a3b8;max-height:180px;overflow:auto;left:0;right:0';a.parentElement.style.position='relative';a.after(l);vals.forEach(v=>{const b=document.createElement('button');b.type='button';b.textContent=v;b.style.cssText='display:block;width:100%;text-align:left;color:#123;background:white;padding:7px';b.onmousedown=e=>e.preventDefault();b.onclick=()=>{a.value=v;v117Close();a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}));v117Close();};l.append(b);});}
document.addEventListener('input',e=>{if(e.target.id==='wkDepartmentInput')v156Dept(e.target,true);else if(e.target.matches('input[type=text],input[type=number]'))v117Suggest(e.target);});document.addEventListener('click',e=>{if(!v117List?.contains(e.target)&&e.target!==v117Input)v117Close();});
function v123SalaryNext(a){const keys=['generalCommissionOne','generalAllowanceOne','generalCommissionTwo','generalAllowanceTwo'];const i=keys.indexOf(a.dataset.salField);let next;if(i>=0&&i<3)next=document.querySelector(`[data-sal-field="${keys[i+1]}"]`);else if(a.dataset.salPlanProp==='name')next=document.querySelector(`[data-sal-plan-idx="${a.dataset.salPlanIdx}"][data-sal-plan-prop="percent"]`);else next=document.getElementById('salAddPlanBtn');next?.focus();}
document.addEventListener('focusin',e=>{if(e.target!==v117Input)v117Close();});
document.addEventListener('keydown',e=>{const a=e.target;if(e.key!=='Enter'||e.isComposing||!a.matches?.('[data-sal-field],[data-sal-plan-prop],#salAddPlanBtn'))return;e.preventDefault();e.stopImmediatePropagation();if(a.id==='salAddPlanBtn'){v117Close();a.click();return;}if(v117List&&v117Input===a&&v117Index>=0)v117List.children[v117Index]?.click();v117Close();v123SalaryNext(a);},true);
document.addEventListener('keydown',e=>{const a=e.target,k=e.key;if(!e.isComposing&&!e.repeat&&!e.metaKey&&!e.shiftKey&&state.activeTab==='Profile'&&((e.altKey&&!e.ctrlKey&&k.toLowerCase()==='n')||(e.ctrlKey&&!e.altKey&&k.toLowerCase()==='s'))){e.preventDefault();e.stopImmediatePropagation();k.toLowerCase()==='s'?v117Save():createNewProfile();return;}if(v117List&&a===v117Input&&['ArrowDown','ArrowUp','Enter','Escape'].includes(k)){const bs=[...v117List.children];if(k==='Enter'&&v117Index<0){if(a.id==='wkDepartmentInput')v117Index=0;else return;}e.preventDefault();e.stopImmediatePropagation();if(k==='Escape')v117Close();else if(k==='Enter'){bs[v117Index]?.click();{const fields=v121Fields(a.closest('[data-profile-section]')||document);const idx=fields.indexOf(a);if(idx>=0)fields[idx+1]?.focus();}}else{v117Index=v117Index<0?(k==='ArrowDown'?0:bs.length-1):(v117Index+(k==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach((b,i)=>{if(a.id==='wkDepartmentInput')b.classList.toggle('v157selected',i===v117Index);else b.style.background=i===v117Index?'#dbeafe':'white';});bs[v117Index]?.scrollIntoView({block:'nearest',inline:'nearest'});}return;}if(a.matches?.('[data-pi-lb-type],[data-wk-lb-type]')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter'].includes(k)){e.preventDefault();e.stopImmediatePropagation();const attr=a.hasAttribute('data-pi-lb-type')?'data-pi-lb-type':'data-wk-lb-type',bs=[...document.querySelectorAll(`[${attr}="${a.getAttribute(attr)}"]`)],i=bs.indexOf(a);if(k==='Enter'){const val=a.value;a.checked=true;a.dispatchEvent(new Event('change',{bubbles:true}));const target=attr==='data-wk-lb-type'?'[data-wk-field="workLocalBody"]':`[data-pi-field="${a.getAttribute(attr)==='personal'?'localBodyName':'fatherLocalBodyName'}"]`;requestAnimationFrame(()=>document.querySelector(target)?.focus());}else bs[(i+(['ArrowRight','ArrowDown'].includes(k)?1:-1)+bs.length)%bs.length]?.focus();return;}if(k==='Enter'&&a.matches?.('[data-sal-field="generalAllowanceTwo"],[data-sal-plan-prop="percent"],#salAddPlanBtn')){e.preventDefault();e.stopImmediatePropagation();if(a.id==='salAddPlanBtn'){a.click();[...document.querySelectorAll('[data-sal-plan-prop="name"]')].at(-1)?.focus();}else document.getElementById('salAddPlanBtn')?.focus();}},true);

function v118PhotoReport(i,f,body){
 const title=i===18?'Profile with Mobile and Photo':i===213?'Profile with Full Address & Proof':'Profile with Full Address';
 const opts=a=>'<option value="">All</option>'+[...new Set(a.filter(Boolean))].sort().map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');
 f.innerHTML=`<button type="button" id="v118All">All Profiles</button><label>Search Name<input id="v118Q"></label><label>Department<select id="v118Dept">${opts(state.profiles.map(p=>p.subData?.work?.department))}</select></label><label>Status<select id="v118Status">${opts(['Active','Archive'])}</select></label>`;
 const $=id=>document.getElementById(id);const addr=p=>{const d=p.subData?.personal||{};return ['houseName','place','landmark','localBodyName','district','state','pincode','country'].map(k=>d[k]).filter(Boolean).join(', ');};
 function draw(){const ps=state.profiles.filter(p=>String(p.name||'').toLowerCase().includes($('v118Q').value.toLowerCase())&&(!$('v118Dept').value||p.subData?.work?.department===$('v118Dept').value)&&(!$('v118Status').value||(p.status||'Active')===$('v118Status').value));
 const table=`<table class="pl-table"><thead><tr><th>Sl. No.</th><th>Photo</th><th>Profile Name</th><th>${i===18?'Mobile Number':'Full Address'}</th>${i===213?'<th>Proof Documents</th>':''}</tr></thead><tbody>${ps.map((p,j)=>`<tr><td>${j+1}</td><td>${/^data:image\/(jpeg|png|webp|gif);base64,/i.test(p.photo||'')?`<img class="v118-photo" width="58" height="58" src="${esc(p.photo)}" alt="Profile photo">`:'—'}</td><td>${esc(p.name)}</td><td>${esc(i===18?(p.mobile||p.subData?.personal?.mobile||'—'):(addr(p)||'—'))}</td>${i===213?'<td>'+v213ProofHtml(p)+'</td>':''}</tr>`).join('')}</tbody></table><p>Total Profiles: ${ps.length}</p>`;
 const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>body{font-family:Arial;padding:20px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #aaa;padding:8px;text-align:left}th{background:#e2e8f0}img{object-fit:cover}tr{break-inside:avoid}</style></head><body><h2>${title}</h2>${table}<style>input[type=checkbox],label:has(input[type=checkbox]){touch-action:manipulation}input[type=checkbox]{cursor:pointer;transition:none!important;animation:none!important}</style><style>.v220grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.v220grid section{min-width:0;padding:10px;border:1px solid #dbe5eb;border-radius:10px;background:#fff}.v220grid h4{color:#115e59;margin:0 0 12px}.v220grid input{width:100%;min-width:0;box-sizing:border-box}.v220grid form{display:grid;gap:8px;margin-bottom:12px}.v220row{padding:9px 0;border-bottom:1px solid #e2e8f0;overflow-wrap:anywhere}.v220row small{display:block;margin:4px 0}.v220row button{font-size:11px;padding:5px}@media(max-width:600px){.v220grid{grid-template-columns:1fr}}</style></body></html>`;
 body.innerHTML=`<h3>${title}</h3>${renderSheetActionToolbar('v118photo')}${table}`;
 const bar=body.querySelector('[data-export-key]');bar.querySelector('.sheet-action-group').insertAdjacentHTML('beforeend','<button type="button" data-export-action="download">Convert</button>');bar.onclick=async e=>{const action=e.target.closest('[data-export-action]')?.dataset.exportAction;if(!action)return;const format=bar.querySelector('select').value;if(action==='print'||format==='pdf'){const w=window.open('','_blank');if(!w){showToast('Allow pop-ups to print or save PDF');return;}w.document.write(html);w.document.close();await Promise.all([...w.document.images].map(im=>im.decode().catch(()=>{})));w.print();return;}const file=new File([html],sheetBase(title)+(format==='excel'?'.xls':'.doc'),{type:format==='excel'?'application/vnd.ms-excel':'application/msword'});if(action==='share'&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title});return;}catch(err){if(err.name==='AbortError')return;}}triggerDownloadBlob(file,file.name);};
 }f.querySelectorAll('input,select').forEach(x=>x.oninput=draw);$('v118All').onclick=()=>{f.querySelectorAll('input,select').forEach(x=>x.value='');draw();};draw();
}
function v121Fields(root){return [...root.querySelectorAll('input:not([type=hidden]):not([type=file]):not([type=button]):not([type=submit]):not([type=reset]),select,textarea,[contenteditable=true]')].filter(x=>!x.disabled&&!x.readOnly&&x.tabIndex>=0&&x.getClientRects().length&&getComputedStyle(x).visibility==='visible');}
function v121Focus(root){const a=v121Fields(root)[0];if(a)a.focus({preventScroll:true});}
// Focus newly opened data entry panels without interrupting typing or suggestions.
document.addEventListener('click',e=>{const b=e.target.closest('button,summary,[role=tab]');if(!b||b.id==="salAddPlanBtn"||b.hasAttribute("data-sal-remove-plan"))return;const before=new Set(v121Fields(document));const old=document.activeElement;requestAnimationFrame(()=>{const now=v121Fields(document);if(document.activeElement!==old&&now.includes(document.activeElement))return;const added=now.filter(x=>!before.has(x));if(added.length)added[0].focus({preventScroll:true});});},true);

function v122RestoreType(attr,group,value){requestAnimationFrame(()=>{const el=[...document.querySelectorAll('['+attr+']')].find(x=>x.getAttribute(attr)===group&&x.value===value);el?.focus();});}

// V126: keep the active data-entry field visible, including newly added rows.
document.addEventListener('focusin',e=>{
 const a=e.target;
 if(!a.matches?.('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea,[contenteditable=true],#salAddPlanBtn'))return;
 requestAnimationFrame(()=>{if(document.activeElement===a&&a.isConnected)a.scrollIntoView({block:'center',inline:'nearest',behavior:'auto'});});
});

// V128: context-sensitive primary action shortcut.
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.repeat||!e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.key.toLowerCase()!=='s')return;
 e.preventDefault();e.stopImmediatePropagation();
 const visible=b=>!b.disabled&&b.getClientRects().length&&getComputedStyle(b).visibility==='visible';
 const dialog=[...document.querySelectorAll('dialog[open],[role=dialog]')].filter(visible).at(-1);
 const root=dialog||document.getElementById('appRoot')||document.body;
 const buttons=[...root.querySelectorAll('button')].filter(visible);
 if(!dialog&&state.activeTab==='Profile'){const b=document.getElementById('v117Save');if(b&&visible(b)){b.click();return;}}
 if(!dialog&&state.activeTab==='Payments'){const b=document.getElementById('paySaveEntryBtn');if(b&&visible(b)){b.click();return;}}
 const label=b=>b.textContent.trim().replace(/^\+\s*/,'');
 const candidates=buttons.filter(b=>/^(save(?: profile)?|add(?: payment)?|done)$/i.test(label(b)));
 const focused=document.activeElement;
 if(candidates.includes(focused)){focused.click();return;}
 for(let scope=focused?.parentElement;scope&&root.contains(scope);scope=scope.parentElement){const local=candidates.filter(b=>scope.contains(b));if(local.length===1){local[0].click();return;}if(local.length>1)break;}
 if(candidates.length===1)candidates[0].click();else showToast('Select the required Save, Add or Done button');
},true);


function v131Leaves(id,remaining){const b=[...state.books,...state.boxes].find(x=>String(x.id)===String(id));if(!b)return {text:'',count:0};const ns=[...new Set(billRanges(b).flatMap(r=>Array.from({length:Math.max(0,r.end-r.start+1)},(_,i)=>+r.start+i)))].filter(n=>!remaining||!(b.collectedLeaves||[]).includes(n)).sort((a,b)=>a-b);const groups=[];for(const n of ns){const g=groups.at(-1);if(g&&g[1]+1===n)g[1]=n;else groups.push([n,n]);}return {count:ns.length,text:ns.length?ns[0]+' - '+ns.at(-1):''};}
const v131OldReport=v85RenderReport;v85RenderReport=function(root,title,h,rows){v131OldReport(root,title,h,rows);if(!h[1]?.startsWith('Book Type /'))return;const trs=root.querySelectorAll('tbody tr');rows.forEach((row,i)=>{const td=trs[i]?.cells[1];if(!td)return;const p=state.profiles.find(p=>p.name===row[0]);if(!p)return;td.replaceChildren();for(const [type,serial,nums] of v85BookGroups(p.id)){const line=document.createElement('div');line.append(type+': '+serial+' — ');for(const number of nums){const r=bwRows().find(r=>r.type===type&&r.serial===serial&&r.number===number&&r.status==='Issued'&&[...state.books,...state.boxes].some(b=>String(b.id)===r.id&&String(b.issuedTo)===String(p.id)));if(!r)continue;const b=document.createElement('button');b.type='button';b.textContent=number;const detail=document.createElement('div');detail.hidden=true;const l=v131Leaves(r.id,true);detail.innerHTML='<span class="v86-count">'+l.count+'</span> '+esc(l.text);b.onclick=()=>{detail.hidden=!detail.hidden;};line.append(b,detail);}td.append(line);}});};
document.addEventListener('input',e=>{const a=e.target;if(a.matches?.('[data-sal-plan-prop], [data-sal-field]'))requestAnimationFrame(()=>a.scrollIntoView({block:'center',behavior:'auto'}));});
