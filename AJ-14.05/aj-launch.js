(function () {
  "use strict";
  var fwEl = document.getElementById("firmwareValue");
  var platformEl = document.getElementById("platformValue");
  var countdownEl = document.getElementById("countdownValue");
  var statusEl = document.getElementById("statusText");
  var noticeEl = document.getElementById("noticeText");
  var startButton = document.getElementById("startButton");
  var cancelButton = document.getElementById("cancelButton");
  var timer = null;
  var seconds = 3;

  function detectFirmware() {
    var ua = navigator.userAgent || "";
    var match = /PlayStation\s+4[\/ ](\d+)\.([0-9a-f]+)/i.exec(ua);
    if (!match) return null;
    var rawMinor = match[2].slice(0, 2);
    if (!/^[0-9a-f]{1,2}$/i.test(rawMinor)) return null;
    var minor = parseInt(rawMinor, 16);
    return {
      text: match[1] + "." + ("0" + minor).slice(-2),
      major: parseInt(match[1], 10),
      minor: minor
    };
  }
  function supported(fw) {
    if (!fw || fw.major < 9) return false;
    if (fw.major < 14) return true;
    if (fw.major === 14 && fw.minor <= 2) return true;
    return fw.major === 14 && (fw.minor === 4 || fw.minor === 5);
  }
  function setStatus(title, detail) {
    countdownEl.textContent = title;
    statusEl.textContent = detail || "";
  }
  function goToEngine() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    setStatus("جاري فتح محرك التشغيل", "سيتم تسليم التحكم إلى المحرك الأصلي.");
    startButton.disabled = true;
    cancelButton.hidden = true;
    location.replace("UPSTREAM/host/index.html?aj_launch=1");
  }
  function beginCountdown() {
    if (timer !== null) return;
    seconds = 3;
    startButton.disabled = true;
    startButton.textContent = "جاري التجهيز";
    cancelButton.hidden = false;
    setStatus("يبدأ التشغيل خلال " + seconds + " ثوانٍ", "يمكنك إلغاء العد التنازلي قبل بدء المحرك.");
    timer = setInterval(function () {
      seconds -= 1;
      if (seconds <= 0) {
        goToEngine();
        return;
      }
      setStatus("يبدأ التشغيل خلال " + seconds + " ثوانٍ", "المحرك جاهز.");
    }, 1000);
  }
  function cancelCountdown() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    cancelButton.hidden = true;
    startButton.disabled = false;
    startButton.textContent = "ابدأ التشغيل";
    setStatus("تم إلغاء التشغيل", "لم يتم تشغيل أي مسار.");
  }

  var ua = navigator.userAgent || "";
  var isConsole = /PlayStation\s+4/i.test(ua);
  var fw = detectFirmware();
  platformEl.textContent = isConsole ? "متصفح PS4" : "معاينة سطح المكتب";
  fwEl.textContent = fw ? fw.text : "غير مكتشف";
  startButton.addEventListener("click", beginCountdown);
  cancelButton.addEventListener("click", cancelCountdown);

  if (!isConsole) {
    setStatus("المعاينة فقط", "التشغيل الفعلي يتطلب فتح الصفحة من متصفح PS4.");
    noticeEl.textContent = "تظهر هذه الصفحة كمعاينة على الكمبيوتر؛ لن يبدأ المحرك خارج جهاز PS4.";
    return;
  }
  if (!supported(fw)) {
    setStatus("إصدار غير مدعوم", "لم يتم تشغيل المحرك.");
    noticeEl.textContent = "المسارات المضمنة: 9.00–14.02 و14.04 و14.05 فقط. الإصدار 14.03 غير مدرج.";
    return;
  }

  startButton.disabled = false;
  if (fw.major === 14 && fw.minor === 4) {
    noticeEl.textContent = "ملاحظة التوافق: مسار 14.04 الحالي لا يدعم PS4 Pro حسب توثيق المصدر. تأكد من طراز جهازك قبل المتابعة.";
    setStatus("يتطلب تأكيد التوافق", "اضغط ابدأ التشغيل بعد التأكد من أن جهازك ليس PS4 Pro.");
    return;
  } else if (fw.major === 14 && fw.minor === 5) {
    noticeEl.textContent = "14.05 تجريبي: توجد إفادة اختبار على PS4 Slim، ولم يتم التحقق من جميع الطرازات.";
    setStatus("مسار تجريبي", "اضغط ابدأ التشغيل فقط بعد مراجعة التنبيه.");
    return;
  } else {
    noticeEl.textContent = "سيتم اختيار مسار التشغيل تلقائياً وفق إصدار النظام.";
    beginCountdown();
  }
})();