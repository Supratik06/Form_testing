/**
 * ==========================================================================
 * REGISTRATION FORM & TESTING SUITE - APPLICATION ENGINE
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    // --- DOM Elements Reference ---
    const form = document.getElementById("registration-form");
    const fields = {
        fullname: document.getElementById("fullname"),
        email: document.getElementById("email"),
        mobile: document.getElementById("mobile"),
        password: document.getElementById("password"),
        confirmPassword: document.getElementById("confirm-password")
    };
    
    const groupContainers = {
        fullname: document.getElementById("group-fullname"),
        email: document.getElementById("group-email"),
        mobile: document.getElementById("group-mobile"),
        password: document.getElementById("group-password"),
        confirmPassword: document.getElementById("group-confirm")
    };

    // Toggle password visibility buttons
    const btnTogglePassword = document.querySelector(".btn-toggle-password");
    
    // Clear and Submit actions
    const btnClear = document.getElementById("btn-clear");
    const btnSubmit = document.getElementById("btn-submit");

    // Password requirements elements
    const passwordChecklist = {
        length: document.querySelector('[data-requirement="length"]'),
        case: document.querySelector('[data-requirement="case"]'),
        number: document.querySelector('[data-requirement="number"]'),
        special: document.querySelector('[data-requirement="special"]')
    };
    const strengthBar = document.getElementById("strength-bar");
    const strengthText = document.getElementById("strength-text");

    // Success Modal elements
    const successModal = document.getElementById("success-modal");
    const modalPayload = document.getElementById("modal-json-payload");
    const btnCloseModal = document.getElementById("btn-close-modal");

    // Tab items
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    // Automated Test Runner elements
    const btnRunTests = document.getElementById("btn-run-tests");
    const btnClearLogs = document.getElementById("btn-clear-logs");
    const terminalLogs = document.getElementById("terminal-logs");
    const runnerStatus = document.getElementById("runner-status");
    const runnerProgress = document.getElementById("runner-progress");
    
    // Metrics
    const metricPassed = document.getElementById("metric-passed");
    const metricFailed = document.getElementById("metric-failed");
    const metricRate = document.getElementById("metric-rate");

    // Rules Engine elements
    const ruleCards = {
        fullname: document.getElementById("rule-fullname-card"),
        email: document.getElementById("rule-email-card"),
        mobile: document.getElementById("rule-mobile-card"),
        password: document.getElementById("rule-password-card")
    };
    const ruleBadges = {
        fullname: document.getElementById("rule-fullname-badge"),
        email: document.getElementById("rule-email-badge"),
        mobile: document.getElementById("rule-mobile-badge"),
        password: document.getElementById("rule-password-badge")
    };
    
    // Email regex part elements
    const regexParts = {
        local: document.querySelector('[data-part="local"]'),
        domain: document.querySelector('[data-part="domain"]'),
        tld: document.querySelector('[data-part="tld"]')
    };

    // Playground Sandbox elements
    const playgroundSelect = document.getElementById("playground-validator-select");
    const playgroundInput = document.getElementById("playground-input");
    const btnPlaygroundTest = document.getElementById("btn-playground-test");
    const playgroundStatusBadge = document.getElementById("playground-status-badge");
    const playgroundPatternCode = document.getElementById("playground-pattern-code");
    const playgroundCharCount = document.getElementById("playground-char-count");
    const playgroundTraceLog = document.getElementById("playground-trace-log");


    // --- Core Regular Expressions ---
    const REGEX_PATTERNS = {
        fullname: /^[a-zA-Z\s]{3,}$/,
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        mobile: /^[6-9]\d{9}$/,
        // Password subgroups
        passwordLower: /[a-z]/,
        passwordUpper: /[A-Z]/,
        passwordDigit: /\d/,
        passwordSpecial: /[@$!%*?&]/
    };

    // --- Tab Navigation Setup ---
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            const tabId = `tab-${btn.dataset.tab}`;
            document.getElementById(tabId).classList.add("active");
        });
    });

    // --- Password Visibility Toggle ---
    if (btnTogglePassword) {
        btnTogglePassword.addEventListener("click", () => {
            const isPassword = fields.password.type === "password";
            fields.password.type = isPassword ? "text" : "password";
            btnTogglePassword.innerHTML = isPassword ? 
                `<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>` :
                `<svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
        });
    }

    // --- Form Validators Logic ---
    
    function validateFullName() {
        const val = fields.fullname.value.trim();
        const isValid = REGEX_PATTERNS.fullname.test(val);
        
        updateFieldUI("fullname", isValid, val.length > 0);
        updateRulesEngineUI("fullname", isValid, val.length > 0);
        return isValid;
    }

    function validateEmail() {
        const val = fields.email.value.trim();
        const isValid = REGEX_PATTERNS.email.test(val);
        
        updateFieldUI("email", isValid, val.length > 0);
        updateRulesEngineUI("email", isValid, val.length > 0);
        
        // Highlight components of email parts dynamically in Rules Engine visualizer
        if (val.length > 0) {
            const hasAt = val.includes("@");
            const parts = val.split("@");
            const hasDot = hasAt && parts[1] && parts[1].includes(".");
            
            regexParts.local.className = `regex-part ${parts[0] ? 'active' : ''}`;
            regexParts.domain.className = `regex-part ${hasAt && parts[1] ? 'active' : ''}`;
            regexParts.tld.className = `regex-part ${hasDot && parts[1].split(".")[1] ? 'active' : ''}`;
        } else {
            regexParts.local.className = 'regex-part';
            regexParts.domain.className = 'regex-part';
            regexParts.tld.className = 'regex-part';
        }
        
        return isValid;
    }

    function validateMobile() {
        const val = fields.mobile.value.trim();
        const isValid = REGEX_PATTERNS.mobile.test(val);
        
        updateFieldUI("mobile", isValid, val.length > 0);
        updateRulesEngineUI("mobile", isValid, val.length > 0);
        return isValid;
    }

    function validatePassword() {
        const val = fields.password.value;
        const requirements = {
            length: val.length >= 8,
            case: REGEX_PATTERNS.passwordLower.test(val) && REGEX_PATTERNS.passwordUpper.test(val),
            number: REGEX_PATTERNS.passwordDigit.test(val),
            special: REGEX_PATTERNS.passwordSpecial.test(val)
        };

        let score = 0;
        // Update requirements checklist UI
        for (const req in requirements) {
            const met = requirements[req];
            if (met) {
                passwordChecklist[req].classList.remove("unmet");
                passwordChecklist[req].classList.add("met");
                score++;
            } else {
                passwordChecklist[req].classList.remove("met");
                passwordChecklist[req].classList.add("unmet");
            }
        }

        // Update Strength Meter bar & label
        let barColor = "";
        let levelText = "";
        let width = "0%";
        
        if (val.length > 0) {
            width = `${(score / 4) * 100}%`;
            switch(score) {
                case 1:
                    barColor = "hsl(var(--accent-rose))";
                    levelText = "Weak (Complexity missing)";
                    break;
                case 2:
                    barColor = "hsl(var(--accent-amber))";
                    levelText = "Moderate (Needs character variety)";
                    break;
                case 3:
                    barColor = "hsl(var(--accent-cyan))";
                    levelText = "Strong (Highly secure)";
                    break;
                case 4:
                    barColor = "hsl(var(--accent-emerald))";
                    levelText = "Very Strong (Excellent complexity)";
                    break;
                default:
                    barColor = "hsl(var(--accent-rose))";
                    levelText = "Extremely Weak";
                    width = "10%";
            }
        } else {
            levelText = "Password Strength";
            barColor = "transparent";
            width = "0%";
        }

        strengthBar.style.width = width;
        strengthBar.style.backgroundColor = barColor;
        strengthText.textContent = levelText;
        strengthText.style.color = val.length > 0 ? barColor : "var(--text-secondary)";

        const isValid = val.length >= 8 && score === 4;
        updateFieldUI("password", isValid, val.length > 0);
        updateRulesEngineUI("password", isValid, val.length > 0);

        // Revalidate confirm password if it contains value
        if (fields.confirmPassword.value.length > 0) {
            validateConfirmPassword();
        }

        return isValid;
    }

    function validateConfirmPassword() {
        const passwordVal = fields.password.value;
        const confirmVal = fields.confirmPassword.value;
        const isValid = confirmVal.length > 0 && passwordVal === confirmVal;
        
        updateFieldUI("confirmPassword", isValid, confirmVal.length > 0);
        return isValid;
    }

    // Helper: Update CSS classes for inline input state styling
    function updateFieldUI(fieldKey, isValid, isDirty) {
        const container = groupContainers[fieldKey];
        if (!container) return;

        if (!isDirty) {
            container.classList.remove("success", "error");
        } else if (isValid) {
            container.classList.remove("error");
            container.classList.add("success");
        } else {
            container.classList.remove("success");
            container.classList.add("error");
        }
    }

    // Helper: Rules Engine card state visualizer
    function updateRulesEngineUI(fieldKey, isValid, isDirty) {
        const card = ruleCards[fieldKey];
        const badge = ruleBadges[fieldKey];
        if (!card || !badge) return;

        if (!isDirty) {
            card.classList.remove("matching", "invalidating");
            badge.textContent = "Inactive";
            badge.style.background = "";
            badge.style.color = "";
        } else if (isValid) {
            card.classList.remove("invalidating");
            card.classList.add("matching");
            badge.textContent = "Matching";
        } else {
            card.classList.remove("matching");
            card.classList.add("invalidating");
            badge.textContent = "Invalid Format";
        }
    }

    // Attach Live Input validation listeners
    fields.fullname.addEventListener("input", validateFullName);
    fields.fullname.addEventListener("blur", validateFullName);

    fields.email.addEventListener("input", validateEmail);
    fields.email.addEventListener("blur", validateEmail);

    fields.mobile.addEventListener("input", validateMobile);
    fields.mobile.addEventListener("blur", validateMobile);

    fields.password.addEventListener("input", validatePassword);
    fields.password.addEventListener("blur", validatePassword);

    fields.confirmPassword.addEventListener("input", validateConfirmPassword);
    fields.confirmPassword.addEventListener("blur", validateConfirmPassword);


    // --- Clear & Reset Forms ---
    function resetFormState() {
        form.reset();
        
        // Remove validation classes from groups
        for (const key in groupContainers) {
            groupContainers[key].classList.remove("success", "error");
        }

        // Reset Rules Engine cards
        for (const key in ruleCards) {
            ruleCards[key].classList.remove("matching", "invalidating");
            ruleBadges[key].textContent = "Inactive";
        }

        // Reset email parts highlight
        for (const part in regexParts) {
            regexParts[part].className = 'regex-part';
        }

        // Reset Password requirements
        for (const req in passwordChecklist) {
            passwordChecklist[req].classList.remove("met", "unmet");
        }
        
        strengthBar.style.width = "0%";
        strengthBar.style.backgroundColor = "transparent";
        strengthText.textContent = "Password Strength";
        strengthText.style.color = "var(--text-secondary)";
    }

    btnClear.addEventListener("click", resetFormState);

    // --- Form Submit Trigger ---
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Run full evaluation suite
        const isNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isMobileValid = validateMobile();
        const isPasswordValid = validatePassword();
        const isConfirmValid = validateConfirmPassword();

        const allValid = isNameValid && isEmailValid && isMobileValid && isPasswordValid && isConfirmValid;

        if (allValid) {
            // Collect Form Values (excluding password for security simulation logs)
            const payload = {
                fullname: fields.fullname.value.trim(),
                email: fields.email.value.trim(),
                mobile: fields.mobile.value.trim(),
                submission_timestamp: new Date().toISOString(),
                schema_version: "1.0.0",
                security_checks: "PASSED"
            };

            modalPayload.textContent = JSON.stringify(payload, null, 4);
            successModal.classList.add("active");
            
            // Console log success
            appendTerminalLog("-------------------------------------------", "info");
            appendTerminalLog("[SUBMIT EVENT] Registration Form Payload validated successfully!", "success");
            appendTerminalLog(`Name: ${payload.fullname}`, "system");
            appendTerminalLog(`Email: ${payload.email}`, "system");
            appendTerminalLog(`Mobile: ${payload.mobile}`, "system");
            appendTerminalLog("-------------------------------------------", "info");
        } else {
            // Trigger failure log in the console runner
            appendTerminalLog("[SUBMIT FAILED] Form contains unresolved format assertions. Check red warning indicators.", "error");
            
            // Shake the entire form container slightly to emphasize failure
            const formPanel = document.getElementById("form-panel");
            formPanel.style.animation = "shake 0.4s ease-in-out";
            setTimeout(() => {
                formPanel.style.animation = "";
            }, 500);
        }
    });

    btnCloseModal.addEventListener("click", () => {
        successModal.classList.remove("active");
        resetFormState();
    });


    // --- Interactive Playground Validator Sandbox ---
    function executePlaygroundTrace() {
        const val = playgroundInput.value; // Keep trailing spaces if any
        const mode = playgroundSelect.value;
        let pattern = null;
        let isValid = false;
        let traceLines = [];

        if (val.trim() === "") {
            playgroundStatusBadge.className = "status-indicator";
            playgroundStatusBadge.textContent = "Awaiting Input";
            playgroundPatternCode.textContent = "N/A";
            playgroundCharCount.textContent = "0";
            playgroundTraceLog.className = "trace-output";
            playgroundTraceLog.textContent = "Select a rule engine and write something above to run validation trace.";
            return;
        }

        traceLines.push(`[TRACE STAMP: ${new Date().toLocaleTimeString()}]`);
        traceLines.push(`Initializing Validation Trace Analysis for input: "${val}"`);
        traceLines.push(`Selected Rule Engine: ${mode.toUpperCase()}`);

        if (mode === "fullname") {
            pattern = REGEX_PATTERNS.fullname;
            playgroundPatternCode.textContent = pattern.toString();
            isValid = pattern.test(val);

            traceLines.push(`\nEvaluating character structure against regex: ${pattern}`);
            traceLines.push(`- Step 1: Evaluating length boundary constraint (must be >= 3 characters)`);
            traceLines.push(`  ↳ Current length: ${val.length} chars... ${val.length >= 3 ? "PASSED" : "FAILED"}`);
            
            traceLines.push(`- Step 2: Scanning characters for alphabetical set and standard spaces`);
            const hasNonLetters = /[^a-zA-Z\s]/.test(val);
            traceLines.push(`  ↳ Scan analysis: ${hasNonLetters ? "DETECTED non-alphabetic elements" : "CLEAN (Only alphabetics/spaces)"}`);
            
            if (isValid) {
                traceLines.push(`\n[DECISION]: Assertion SUCCESS. Input matches full Name Constraint ruleset.`);
            } else {
                traceLines.push(`\n[DECISION]: Assertion FAILURE. Validation rules rejected the format structure.`);
            }
        } 
        else if (mode === "email") {
            pattern = REGEX_PATTERNS.email;
            playgroundPatternCode.textContent = pattern.toString();
            isValid = pattern.test(val);

            traceLines.push(`\nEvaluating format criteria against standard email schema regex:`);
            traceLines.push(`- Parsing Step 1: Checking for local address identifier separator (@)`);
            const parts = val.split("@");
            traceLines.push(`  ↳ Separation trace: ${parts.length > 1 ? "PASSED" : "FAILED (No '@' delimiter found)"}`);
            
            if (parts.length > 1) {
                traceLines.push(`  ↳ Local account part captured: "${parts[0]}"`);
                traceLines.push(`  ↳ Domain part captured: "${parts[1]}"`);
                
                traceLines.push(`- Parsing Step 2: Confirming domain has extension dot separator`);
                const domainParts = parts[1].split(".");
                traceLines.push(`  ↳ Extension trace: ${domainParts.length > 1 ? "PASSED" : "FAILED (No '.' found after domain)"}`);
                
                if (domainParts.length > 1) {
                    traceLines.push(`  ↳ Top Level Domain (TLD) captured: ".${domainParts[domainParts.length - 1]}"`);
                    traceLines.push(`  ↳ Checking TLD length threshold (>= 2 chars)`);
                    const tldOk = domainParts[domainParts.length - 1].length >= 2;
                    traceLines.push(`    ↳ TLD Length: ${domainParts[domainParts.length - 1].length} chars... ${tldOk ? "PASSED" : "FAILED"}`);
                }
            }
            
            if (isValid) {
                traceLines.push(`\n[DECISION]: Assertion SUCCESS. Input is an RFC compliant email formatting.`);
            } else {
                traceLines.push(`\n[DECISION]: Assertion FAILURE. Formatting does not match RFC email structure specifications.`);
            }
        } 
        else if (mode === "mobile") {
            pattern = REGEX_PATTERNS.mobile;
            playgroundPatternCode.textContent = pattern.toString();
            isValid = pattern.test(val);

            traceLines.push(`\nEvaluating digit constraint schema for telecom rules:`);
            traceLines.push(`- Step 1: Verifying total digit length (exactly 10 digits required)`);
            traceLines.push(`  ↳ Length evaluation: ${val.length} digits... ${val.length === 10 ? "PASSED" : "FAILED"}`);
            
            traceLines.push(`- Step 2: Verifying starter digit standard (must start with 6, 7, 8, or 9)`);
            const starter = val.charAt(0);
            const starterOk = ["6","7","8","9"].includes(starter);
            traceLines.push(`  ↳ Started digit evaluation: "${starter}"... ${starterOk ? "PASSED" : "FAILED"}`);

            traceLines.push(`- Step 3: Checking for illegal character formats (alphabets, symbols, spaces)`);
            const onlyDigits = /^\d+$/.test(val);
            traceLines.push(`  ↳ Scanning digits: ${onlyDigits ? "PASSED" : "FAILED (Found non-numerical values)"}`);

            if (isValid) {
                traceLines.push(`\n[DECISION]: Assertion SUCCESS. Valid national mobile telephone format.`);
            } else {
                traceLines.push(`\n[DECISION]: Assertion FAILURE. Mobile number string rejected by regex patterns.`);
            }
        }

        // Render Playground report indicators
        playgroundCharCount.textContent = val.length;
        playgroundStatusBadge.className = `status-indicator ${isValid ? 'pass' : 'fail'}`;
        playgroundStatusBadge.textContent = isValid ? "PASSED" : "FAILED";
        
        playgroundTraceLog.className = `trace-output ${isValid ? 'pass-trace' : 'fail-trace'}`;
        playgroundTraceLog.textContent = traceLines.join("\n");
    }

    // Attach trigger event listeners for Playground
    playgroundInput.addEventListener("input", executePlaygroundTrace);
    playgroundSelect.addEventListener("change", executePlaygroundTrace);
    btnPlaygroundTest.addEventListener("click", executePlaygroundTrace);


    // --- Automated Testing Suite Runner Module ---
    
    // Suite of 12 detailed mock test cases
    const TEST_SUITE = [
        {
            id: "TC-01",
            name: "Sanity Check - Complete Valid Payload",
            payload: { fullname: "Alex Mercer", email: "alex.mercer@gmail.com", mobile: "9876543210", password: "SecurePassword123!", confirm: "SecurePassword123!" },
            expectPass: true,
            assertions: [
                { desc: "Full Name validation regex test", run: (p) => REGEX_PATTERNS.fullname.test(p.fullname) },
                { desc: "Email format RFC criteria test", run: (p) => REGEX_PATTERNS.email.test(p.email) },
                { desc: "Mobile number 10-digit standard", run: (p) => REGEX_PATTERNS.mobile.test(p.mobile) },
                { desc: "Password length >= 8 checking", run: (p) => p.password.length >= 8 },
                { desc: "Password strength requirements checking", run: (p) => checkPassComplexity(p.password) },
                { desc: "Passwords exact confirmation matching", run: (p) => p.password === p.confirm }
            ]
        },
        {
            id: "TC-02",
            name: "Empty Name Check (Required Field)",
            payload: { fullname: "", email: "valid.email@test.com", mobile: "8888888888", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Full Name not empty", run: (p) => p.fullname.trim().length > 0 }
            ]
        },
        {
            id: "TC-03",
            name: "Name Length Boundary (< 3 characters)",
            payload: { fullname: "Ed", email: "ed@example.com", mobile: "9988776655", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Full Name length >= 3 assertion", run: (p) => p.fullname.length >= 3 }
            ]
        },
        {
            id: "TC-04",
            name: "Name Character Format (Contains Digits)",
            payload: { fullname: "Sarah Connor 101", email: "sarah@resistance.net", mobile: "9887766554", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Full Name alphabetic set only", run: (p) => REGEX_PATTERNS.fullname.test(p.fullname) }
            ]
        },
        {
            id: "TC-05",
            name: "Empty Email (Required Field)",
            payload: { fullname: "Gordon Freeman", email: "", mobile: "7777777777", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Email address not empty", run: (p) => p.email.trim().length > 0 }
            ]
        },
        {
            id: "TC-06",
            name: "Email Malformed Format (Missing @ separator)",
            payload: { fullname: "Bruce Wayne", email: "bruce.wayne.gotham.org", mobile: "9999999999", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Email has active @ separator structure", run: (p) => REGEX_PATTERNS.email.test(p.email) }
            ]
        },
        {
            id: "TC-07",
            name: "Email Malformed Format (Missing TLD)",
            payload: { fullname: "Clark Kent", email: "clark@dailyplanet.", mobile: "9000000000", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Email has active TLD extension standard", run: (p) => REGEX_PATTERNS.email.test(p.email) }
            ]
        },
        {
            id: "TC-08",
            name: "Empty Mobile Number (Required Field)",
            payload: { fullname: "Tony Stark", email: "tony@stark.corp", mobile: "", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Mobile field not empty", run: (p) => p.mobile.trim().length > 0 }
            ]
        },
        {
            id: "TC-09",
            name: "Mobile Format (Invalid Starter Digit 5)",
            payload: { fullname: "Peter Parker", email: "peter@dailybugle.com", mobile: "5123456789", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Mobile starts with 6-9 standards", run: (p) => REGEX_PATTERNS.mobile.test(p.mobile) }
            ]
        },
        {
            id: "TC-10",
            name: "Mobile Format Boundary (< 10 Digits)",
            payload: { fullname: "Barry Allen", email: "barry@star-labs.org", mobile: "987654321", password: "Password@1", confirm: "Password@1" },
            expectPass: false,
            assertions: [
                { desc: "Mobile has exactly 10 digits", run: (p) => REGEX_PATTERNS.mobile.test(p.mobile) }
            ]
        },
        {
            id: "TC-11",
            name: "Password Security Check (Weak Complexity)",
            payload: { fullname: "Selina Kyle", email: "cat@gotham.com", mobile: "9123456780", password: "abcde", confirm: "abcde" },
            expectPass: false,
            assertions: [
                { desc: "Password length >= 8 assertion", run: (p) => p.password.length >= 8 },
                { desc: "Complexity matches policy standards", run: (p) => checkPassComplexity(p.password) }
            ]
        },
        {
            id: "TC-12",
            name: "Confirm Password Check (Mismatch Values)",
            payload: { fullname: "Arthur Dent", email: "arthur@galaxy.org", mobile: "8123456789", password: "Password123!", confirm: "Password123" },
            expectPass: false,
            assertions: [
                { desc: "Passwords exact confirmation matching", run: (p) => p.password === p.confirm }
            ]
        }
    ];

    // Helper: Verify password rules for testing cases
    function checkPassComplexity(pwd) {
        const hasLower = REGEX_PATTERNS.passwordLower.test(pwd);
        const hasUpper = REGEX_PATTERNS.passwordUpper.test(pwd);
        const hasDigit = REGEX_PATTERNS.passwordDigit.test(pwd);
        const hasSpecial = REGEX_PATTERNS.passwordSpecial.test(pwd);
        return hasLower && hasUpper && hasDigit && hasSpecial;
    }

    // Append standard visual elements to simulated console terminal
    function appendTerminalLog(message, type = "system") {
        const line = document.createElement("div");
        line.className = `log-line ${type}`;
        
        if (type === "system") {
            line.textContent = message;
        } else if (type === "info") {
            line.textContent = `[INFO] ${message}`;
        } else if (type === "success") {
            line.textContent = `✔ [PASS] ${message}`;
        } else if (type === "error") {
            line.textContent = `❌ [FAIL] ${message}`;
        } else if (type === "warning") {
            line.textContent = `⚠ [WARN] ${message}`;
        }

        terminalLogs.appendChild(line);
        // Autoscroll terminal
        terminalLogs.scrollTop = terminalLogs.scrollHeight;
    }

    // Run test automation executor
    let testExecutionTimer = null;
    let isRunning = false;

    async function runTestAutomationSuite() {
        if (isRunning) return;
        isRunning = true;
        
        // Reset states
        btnRunTests.disabled = true;
        btnRunTests.classList.add("btn-secondary");
        btnRunTests.classList.remove("btn-success");
        btnRunTests.textContent = "Running Suite...";
        
        runnerStatus.textContent = "Test suite execution started...";
        runnerProgress.style.width = "0%";

        appendTerminalLog("==================================================", "info");
        appendTerminalLog("STARTING FORM SCHEMA VALIDATION AUTOMATION SUITE", "info");
        appendTerminalLog(`Executing ${TEST_SUITE.length} isolated boundary test cases...`, "info");
        appendTerminalLog("==================================================", "info");

        let passedCount = 0;
        let failedCount = 0;

        for (let i = 0; i < TEST_SUITE.length; i++) {
            const tc = TEST_SUITE[i];
            
            // Add execution step delay to visualize
            await new Promise(resolve => setTimeout(resolve, 450));
            
            appendTerminalLog(`[TEST RUN] ${tc.id}: ${tc.name}...`, "info");
            
            let allAssertionsPassed = true;
            
            // Loop test assertions
            tc.assertions.forEach(assert => {
                const assertionResult = assert.run(tc.payload);
                if (assertionResult) {
                    appendTerminalLog(`  ↳ ASSERT: ${assert.desc}... PASSED`, "success");
                } else {
                    appendTerminalLog(`  ↳ ASSERT: ${assert.desc}... FAILED`, "error");
                    allAssertionsPassed = false;
                }
            });

            const caseResultPassed = allAssertionsPassed === tc.expectPass;
            
            if (caseResultPassed) {
                passedCount++;
                appendTerminalLog(`[RESULT] ${tc.id} evaluated exactly as expected. CASE PASSED.`, "success");
            } else {
                failedCount++;
                appendTerminalLog(`[RESULT] ${tc.id} outcome deviated. Expected ${tc.expectPass ? "Success" : "Failure"}. CASE FAILED.`, "error");
            }

            // Update Progress UI
            const pct = Math.round(((i + 1) / TEST_SUITE.length) * 100);
            runnerProgress.style.width = `${pct}%`;
            runnerStatus.textContent = `Running tests: ${i + 1}/${TEST_SUITE.length} cases completed`;
            
            // Live Counter UI updates
            metricPassed.textContent = passedCount;
            metricFailed.textContent = failedCount;
            metricRate.textContent = `${Math.round((passedCount / (i + 1)) * 100)}%`;
            
            appendTerminalLog("--------------------------------------------------", "system");
        }

        // Final Report summary outputs
        await new Promise(resolve => setTimeout(resolve, 200));
        
        appendTerminalLog("==================================================", "info");
        appendTerminalLog("AUTOMATION TESTING SUITE COMPLETE", "info");
        appendTerminalLog(`Total Cases Run: ${TEST_SUITE.length}`, "system");
        appendTerminalLog(`Assertions Passed: ${passedCount}`, "success");
        appendTerminalLog(`Assertions Failed: ${failedCount}`, "error");
        appendTerminalLog(`Final Accuracy Rate: ${Math.round((passedCount / TEST_SUITE.length) * 100)}%`, passedCount === TEST_SUITE.length ? "success" : "warning");
        appendTerminalLog("==================================================", "info");

        runnerStatus.textContent = "Suite complete. All assertions reviewed.";
        
        // Reset button states
        isRunning = false;
        btnRunTests.disabled = false;
        btnRunTests.classList.remove("btn-secondary");
        btnRunTests.classList.add("btn-success");
        btnRunTests.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="run-icon"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Run All Tests`;
    }

    // Attach suite runner triggers
    btnRunTests.addEventListener("click", runTestAutomationSuite);

    btnClearLogs.addEventListener("click", () => {
        if (isRunning) return;
        terminalLogs.innerHTML = `
            <div class="log-line system">$ ./run_validation_suite.sh --verbose</div>
            <div class="log-line system">Terminal logs flushed. Ready to run new test assertions.</div>
        `;
        // Reset counter dashboard metrics back to zero
        metricPassed.textContent = "0";
        metricFailed.textContent = "0";
        metricRate.textContent = "0%";
        runnerProgress.style.width = "0%";
        runnerStatus.textContent = "Ready to run tests";
    });

});
