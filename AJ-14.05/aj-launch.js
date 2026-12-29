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
    var minor = match[2].slice(0, 2);
    if (!/^[0-9a-f]{1,2}$/i.test(minor)) return null;
    var minorNumber = parseInt(minor, 16);
    return {
      text: match[1] + "." + String(minorNumber).padStart(2, "0"),
      major: parseInt(match[1], 10),
      minor: minorNumber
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

  function stopCountdown(message) {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    cancelButton.hidden = true;
    startButton.disabled = false;
    startButton.textContent = "ابدأ التشغيل";
    if (message) setStatus("تم إلغاء التشغيل", message);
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

  var isConsole = /PlayStation\s+4/i.test(navigator.userAgent || "");
  var fw = detectFirmware();

  if (isConsole) {
    platformEl.textContent = "متصفح PS4";
  } else {
    platformEl.textContent = "معاينة سطح المكتب";
  }

  fwEl.textContent = fw ? fw.text : "غير مكتشف";
  startButton.addEventListener("click", beginCountdown);
  cancelButton.addEventListener("click", function () {
    stopCountdown("لم يتم تشغيل أي مسار.");
  });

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
    noticeEl.textContent = "ملاحظة التوافق: مسار 14.04 الحالي لا يعمل على PS4 Pro حسب توثيق المصدر.";
  } else if (fw.major === 14 && fw.minor === 5) {
    noticeEl.textContent = "14.05 تجريبي: توجد إفادة اختبار على PS4 Slim، ولم يتم التحقق من جميع الطرازات.";
  } else {
    noticeEl.textContent = "سيتم اختيار مسار التشغيل تلقائياً وفق إصدار النظام.";
  }

  beginCountdown();
})();