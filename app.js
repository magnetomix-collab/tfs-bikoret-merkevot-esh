"use strict";

const trafficItems = [
  "מצב תחזוקת הכלי",
  "פעולת נדרשת",
  "תאורה",
  "מטען",
  "סידור וניקיון",
  "תיקים לציוד",
  "מצלמות אבטחה",
  "ניקיון מרכז טרקטורון",
  "מיכל מים מלא",
  "מיכל דלק מלא",
  "מיכל דלק משאבת כבוי",
  "מיכל דלק מלא",
  "שלמות טרקטורון",
  "שלימות ציוד הכיבוי",
  "ניקיון שלמות ציוד הכיבוי"
];

const equipmentItems = [
  ["טרקטורון כיבוי", "1"],
  ["משאבה כיבוי", "1"],
  ["תיק ציוד ציוות (שחור)", "1"],
  ["זרנוק 1\"", "4"],
  ["מנק 1\"", "2"],
  ["מפתח גלגל הידרנט", "1"],
  ["מעבר סטורץ מ' 3 ל' 2'", "2"],
  ["מעבר סטורץ מ' 2 ל' 1'", "2"],
  ["מסכת מבדלי חמצן", "1"],
  ["מסכת בד לשדה ויער", "2"],
  ["מסכת חצי פנים", "2"],
  ["מסננים", "8"],
  ["כפפות שדה ויער", "2"],
  ["נעלי עבודה", "2"]
];

const reviewItems = [
  "מורשה נהיגה מי שמופיע במרכב והינו רשאי לנהוג ברכב מסוג טרקטורון.",
  "הכלי מיועד למענה מהיר בשטח ובכל שטחים בהתאם להסמכה.",
  "הכלי יופעל ורק במוקד להעברה לחפיזה רשות בצביאות וחבכיד.",
  "חובה לחגור חגורות בטיחות בזמן נסיעה ולהתאים למהירות לתנאים.",
  "חובה לבדוק ולרשום מצב מיכלי המים והדלק.",
  "יש לתעד תקלות ולהזמין טיפול בהתאם לנוהל התחזוקה.",
  "אין להעמיס את הכלי מעבר למשקל הקבוע.",
  "מרכז הכובד הגבוה של טרקטורון דורש זהירות בתנועה ובסיבוב.",
  "יש להשתמש במצב הנסיעה המתאים לתנאי הדרך ולתנאי השטח.",
  "מיכל מים מלא משמש להגנה ולחיכוך ראשוני במקרי הצתה.",
  "במהלך נסיעה יש לוודא את תקינות האורות והתנורות.",
  "יש לבצע הפעלה תקינה ולהיענות לפי נהלי הבטיחות.",
  "יש לוודא פעולה תקינה של המשאבה והצנרת.",
  "יש לבצע בדיקה יומית לתפעול הרכב.",
  "יש לתעד כל שגרה ולוודא מלאי מתאים ליום עבודה.",
  "יש להחזיר את טרקטורון לתחזוקה נאותה לאחר השימוש.",
  "יש לבדוק שהציוד המבצע תקין ופועל לפני יציאה.",
  "כל תקלה המשביתה את הפעולה תוצמד לדו״ח ותוכרז באופן מיידי."
];

const checklist = document.getElementById("checklist-items");
for (let i = 0; i < reviewItems.length; i++) {
  const row = document.createElement("div");
  row.className = "review-check-row";
  row.innerHTML = `
    <span class="review-check-number">${i + 1}</span>
    <span class="review-check-label">${reviewItems[i]}</span>
    <label class="review-mark"><input type="radio" name="review_${i + 1}" value="תקין"> תקין</label>
    <label class="review-mark"><input type="radio" name="review_${i + 1}" value="טיפול"> טיפול</label>
    <label class="review-mark"><input type="radio" name="review_${i + 1}" value="לא תקין"> לא תקין</label>
  `;
  checklist.append(row);
}

const trafficTable = document.querySelector(".traffic-table");
for (let i = 0; i < trafficItems.length; i++) {
  const item = trafficItems[i];
  const row = document.createElement("div");
  row.className = "traffic-row";
  row.innerHTML = `
    <span>${item}</span>
    <select name="traffic_${i}_status" aria-label="${item}: מצב">
      <option value=""></option><option>תקין</option><option>טעות</option><option>לא תקין</option>
    </select>
    <select name="traffic_${i}_improvement" aria-label="${item}: שיפור">
      <option value=""></option><option>נדרש</option><option>לא נדרש</option>
    </select>
    <select name="traffic_${i}_issue" aria-label="${item}: תקלה">
      <option value=""></option><option>כן</option><option>לא</option>
    </select>
    <input name="traffic_${i}_notes" aria-label="${item}: הערות" placeholder="הערות">
  `;
  trafficTable.append(row);
}

const equipmentTable = document.getElementById("equipment-table");
equipmentTable.innerHTML = `
  <div class="equipment-head"><span>שם הפריט</span><span>מפתח</span><span>מצאי בפועל</span></div>
`;
for (let i = 0; i < equipmentItems.length; i++) {
  const [name, count] = equipmentItems[i];
  const row = document.createElement("div");
  row.className = "equipment-row";
  row.innerHTML = `
    <span>${name}</span>
    <input name="equipment_${i}_count" value="${count}" type="number" min="0" aria-label="מפתח ${name}">
    <input name="equipment_${i}_actual" type="number" min="0" aria-label="מצאי בפועל ${name}">
  `;
  equipmentTable.append(row);
}

function formSummary() {
  const form = document.getElementById("review-form");
  const data = new FormData(form);
  const sections = {
    general: { title: "פרטים כלליים", lines: [] },
    safety: { title: "תדריך בטיחות ואחזקת הטרקטורון בישובים", lines: [] },
    shed: { title: "סככת טרקטורון כיבוי", lines: [] },
    vehicle: { title: "פרטי טרקטורון כיבוי", lines: [] },
    equipment: { title: "סטטוס ציוד נלווה", lines: [] },
    notes: { title: "דוחות והערות", lines: [] }
  };
  const baseLabels = {
    unit: "שם יחידה",
    station: "שם התחנה",
    chief: "שם מוסך מרכזי",
    manager: "מפקד תחנה",
    volunteers: "סד״כ מתנדבים ביחידה",
    crew: "מספר מתנדבים במרכב",
    district: "תחנה אזורית",
    date: "תאריך הבדיקה",
    maintenance_status: "מצב תחזוקת הכלי",
    required_action: "פעולה נדרשת",
    ppe: "ציוד מיגון אישי",
    control: "שליטה ותפעול מכשיר הקשר",
    general: "תקינות כללית",
    vehicle_number: "מספר הרכב",
    pump_name: "שם משאבה כיבוי",
    insurance_primary: "תוקף ביטוח",
    insurance_secondary: "תוקף טסט שנתי",
    tractor_service: "תאריך טיפול בטרקטורון",
    pump_service: "תאריך טיפול בכיבוי",
    pump_maintenance: "תחזוקת משאבה",
    hose_output: "תפוקת צינור ימים",
    tank_condition: "מצב מיכלים ומים",
    review_notes: "התייחסות נציגי היחידה הישובית",
    recommendations: "התייחסות מבצע הביקורת",
    summary: "סיכום כללי",
    commander: "שם מבצע הביקורת"
  };
  const generalFields = new Set(["unit", "station", "chief", "manager", "volunteers", "crew", "district", "date"]);
  const vehicleFields = new Set([
    "vehicle_number", "pump_name", "insurance_primary", "insurance_secondary",
    "tractor_service", "pump_service", "pump_maintenance", "hose_output", "tank_condition"
  ]);
  const notesFields = new Set(["review_notes", "recommendations", "summary", "commander"]);

  for (const [key, value] of data.entries()) {
    if (!value) continue;
    if (baseLabels[key]) {
      const section = generalFields.has(key) ? sections.general
        : key === "maintenance_status" || key === "required_action" ? sections.safety
          : key === "ppe" || key === "control" || key === "general" ? sections.shed
            : vehicleFields.has(key) ? sections.vehicle
              : notesFields.has(key) ? sections.notes
                : null;
      if (section) section.lines.push(`${baseLabels[key]}: ${value}`);
      continue;
    }

    const reviewMatch = /^review_(\d+)$/.exec(key);
    if (reviewMatch) {
      const index = Number(reviewMatch[1]) - 1;
      sections.safety.lines.push(`תדריך ${reviewMatch[1]} - ${reviewItems[index]}: ${value}`);
      continue;
    }

    const trafficMatch = /^traffic_(\d+)_(status|improvement|issue|notes)$/.exec(key);
    if (trafficMatch) {
      const index = Number(trafficMatch[1]);
      const fieldLabels = { status: "מצב", improvement: "שיפור", issue: "תקלה", notes: "הערות" };
      sections.shed.lines.push(`${trafficItems[index]} - ${fieldLabels[trafficMatch[2]]}: ${value}`);
      continue;
    }

    const equipmentMatch = /^equipment_(\d+)_(count|actual)$/.exec(key);
    if (equipmentMatch) {
      const index = Number(equipmentMatch[1]);
      const fieldLabel = equipmentMatch[2] === "count" ? "מפתח" : "מצאי בפועל";
      sections.equipment.lines.push(`${equipmentItems[index][0]} - ${fieldLabel}: ${value}`);
      continue;
    }
  }
  const summary = Object.values(sections)
    .filter(section => section.lines.length)
    .map(section => `${section.title}\n${section.lines.join("\n")}`)
    .join("\n\n");
  return `טופס ביקורת מרכבות האש מחוז צפון\n\n${summary}`;
}

function buildSubject() {
  const form = document.getElementById("review-form");
  const data = new FormData(form);
  const date = data.get("date") || "";
  const unit = data.get("unit") || "";
  return `טופס ביקורת מרכבות האש מחוז צפון${unit ? " - " + unit : ""}${date ? " - " + date : ""}`;
}

document.getElementById("email-button").addEventListener("click", () => {
  const form = document.getElementById("review-form");
  if (!form.reportValidity()) return;
  const subject = encodeURIComponent(buildSubject());
  const body = encodeURIComponent("שלום,\n\nמצורף טופס הביקורת:\n\n" + formSummary());
  window.location.href = `mailto:magnetomix@gmail.com?subject=${subject}&body=${body}`;
});

document.getElementById("whatsapp-button").addEventListener("click", () => {
  const form = document.getElementById("review-form");
  if (!form.reportValidity()) return;
  const text = encodeURIComponent("שלום, הנה טופס הביקורת:\n\n" + formSummary());
  window.open(`https://wa.me/972505811199?text=${text}`, "_blank", "noopener");
});

document.getElementById("print-button").addEventListener("click", () => window.print());
