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
for (const item of trafficItems) {
  const row = document.createElement("div");
  row.className = "traffic-row";
  row.innerHTML = `
    <span>${item}</span>
    <select name="traffic_${trafficItems.indexOf(item)}_status" aria-label="${item}: מצב">
      <option value=""></option><option>תקין</option><option>טעות</option><option>לא תקין</option>
    </select>
    <select name="traffic_${trafficItems.indexOf(item)}_improvement" aria-label="${item}: שיפור">
      <option value=""></option><option>נדרש</option><option>לא נדרש</option>
    </select>
    <select name="traffic_${trafficItems.indexOf(item)}_issue" aria-label="${item}: תקלה">
      <option value=""></option><option>כן</option><option>לא</option>
    </select>
    <input name="traffic_${trafficItems.indexOf(item)}_notes" aria-label="${item}: הערות" placeholder="הערות">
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
  const lines = [];
  for (const [key, value] of data.entries()) {
    if (!value) continue;
    lines.push(`${key}: ${value}`);
  }
  return lines.join("\n");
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
  const status = document.getElementById("submit-status");
  const button = document.getElementById("email-button");
  button.disabled = true;
  status.textContent = "שולח את הטופס...";

  const payload = new FormData();
  payload.append("_subject", buildSubject());
  payload.append("_template", "table");
  payload.append("_captcha", "false");
  for (const [key, value] of new FormData(form).entries()) {
    if (value !== "") payload.append(key, value);
  }

  fetch("https://formsubmit.co/ajax/magnetomix@gmail.com", {
    method: "POST",
    body: payload,
    headers: { "Accept": "application/json" }
  })
    .then(async (response) => {
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) {
        throw new Error(result.message || "השליחה נכשלה.");
      }
      status.textContent = "הטופס נשלח בהצלחה למייל magnetomix@gmail.com.";
    })
    .catch((error) => {
      status.textContent = `לא ניתן לשלוח כרגע: ${error.message}`;
    })
    .finally(() => {
      button.disabled = false;
    });
});

document.getElementById("whatsapp-button").addEventListener("click", () => {
  const form = document.getElementById("review-form");
  if (!form.reportValidity()) return;
  const text = encodeURIComponent("שלום, הנה טופס הביקורת:\n\n" + formSummary());
  window.open(`https://wa.me/972505811199?text=${text}`, "_blank", "noopener");
});

document.getElementById("print-button").addEventListener("click", () => window.print());
