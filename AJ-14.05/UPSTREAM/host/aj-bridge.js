(function () {
  "use strict";
  document.documentElement.classList.add("aj-ui");

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && el.textContent !== value) el.textContent = value;
  }
  function replaceKnown(id, pairs) {
    var el = document.getElementById(id);
    if (!el) return;
    var current = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (Object.prototype.hasOwnProperty.call(pairs, current)) {
      setText(id, pairs[current]);
    }
  }
  function localize() {
    if (document.title !== "AJ-14 | مكتب أحمد جاسم — GoldHEN") {
      document.title = "AJ-14 | مكتب أحمد جاسم — GoldHEN";
    }
    setText("appVer", "AJ HOST • 14.04 / 14.05");
    setText("run", "ابدأ تشغيل GoldHEN");
    setText("b", "تشغيل GoldHEN");
    setText("payloadHint", "GoldHEN • يتم اختيار المسار وفق إصدار النظام");
    setText("historyClear", "مسح السجل");
    setText("historyEmpty", "لا توجد عمليات تشغيل مسجلة");
    replaceKnown("sub", {
      "Press Start when ready":"المحرك جاهز، سيبدأ التشغيل تلقائياً.",
      "Caching offline files...":"جارٍ حفظ ملفات التشغيل دون اتصال...",
      "Cached offline - Press Start when ready":"اكتمل حفظ ملفات التشغيل دون اتصال."
    });
    replaceKnown("status", {
      "Preparing...":"جاري تهيئة التشغيل...",
      "Please wait...":"يرجى الانتظار...",
      "Stuck (120s+) - Refresh or Restart PS4":"توقف التنفيذ بعد 120 ثانية؛ أعد تحميل الصفحة أو تشغيل PS4.",
      "DONE":"تم التفعيل",
      "FAILED":"تعذر إكمال التشغيل"
    });
    replaceKnown("msg", {"DONE":"تم التفعيل","FAILED":"فشل التشغيل"});
    replaceKnown("successMsg", {"Jailbroken":"تم تفعيل GoldHEN بنجاح"});
    replaceKnown("failMsg", {
      "Jailbreak failed - refresh the page and try again":
        "تعذر إكمال التشغيل. راجع سجل المحاولة وأعد تشغيل الجهاز عند الحاجة."
    });
    replaceKnown("doneLabel", {"DONE":"تم بنجاح","FAILED":"فشل"});
    var titles = document.querySelectorAll(".home-title");
    for (var i = 0; i < titles.length; i++) {
      var brand = '<span class="wk">AJ</span> مكتب أحمد جاسم';
      if (titles[i].innerHTML !== brand) titles[i].innerHTML = brand;
    }
    var labels = document.querySelectorAll(".label");
    for (var j = 0; j < labels.length; j++) {
      var t = (labels[j].textContent || "").replace(/\s+/g, " ").trim();
      if (t === "Console") labels[j].textContent = "معلومات الجهاز";
      else if (t === "Payloads") labels[j].textContent = "الحمولات";
      else if (t === "Options") labels[j].textContent = "الإعدادات";
      else if (t === "Payload") labels[j].textContent = "الحمولة";
      else if (t === "Recent") labels[j].textContent = "سجل التشغيل";
    }
    var keys = document.querySelectorAll(".hi-chip .k");
    for (var k = 0; k < keys.length; k++) {
      var key = (keys[k].textContent || "").trim();
      if (key === "Model") keys[k].textContent = "الطراز";
      else if (key === "FW") keys[k].textContent = "النظام";
      else if (key === "Chain") keys[k].textContent = "المحرك";
    }
    var steps = document.querySelectorAll("#runSteps .rstep");
    for (var n = 0; n < steps.length; n++) {
      var step = steps[n].getAttribute("data-step");
      if (step === "1" && steps[n].textContent.indexOf("التحضير") < 0) steps[n].textContent = "1 • التحضير";
      else if (step === "2" && steps[n].textContent.indexOf("تشغيل") < 0) steps[n].textContent = "2 • تشغيل النظام";
      else if (step === "3" && steps[n].textContent.indexOf("اكتمل") < 0) steps[n].textContent = "3 • اكتمل";
    }
    var footer = document.getElementById("footer");
    if (footer && footer.textContent !== "AJ • مكتب أحمد جاسم") footer.textContent = "AJ • مكتب أحمد جاسم";
  }

  var closingStarted = false;
  function watchState() {
    var cls = " " + String(document.body.className || "") + " ";
    if (cls.indexOf(" done ") >= 0 && !closingStarted) {
      closingStarted = true;
      setText("msg", "تم التفعيل");
      setText("successMsg", "تم التفعيل — تتم محاولة إغلاق المتصفح");
      window.setTimeout(function () {
        try { window.close(); } catch (e) {}
      }, 1800);
    } else if (cls.indexOf(" fail ") >= 0) {
      setText("msg", "تعذر إكمال التشغيل");
    }
  }

  localize();
  watchState();
  if (window.MutationObserver) {
    var observer = new MutationObserver(function () {
      localize();
      watchState();
    });
    observer.observe(document.body, {
      subtree:true, childList:true, characterData:true,
      attributes:true, attributeFilter:["class"]
    });
  }

  if (location.search.indexOf("aj_launch=1") >= 0) {
    window.setTimeout(function () {
      var button = document.getElementById("run");
      if (button && !button.disabled) button.click();
    }, 450);
  }
})();