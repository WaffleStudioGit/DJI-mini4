const MODEL_COPY = {
  pro: {
    note: "Mini 4 Pro uses DJI Fly with DJI RC 2, RC-N2, or RC-N3. The manual lists gimbal calibration under Settings → Control → Gimbal Settings.",
    imu: "If the gimbal drifts only in flight, DJI’s Mini 4 Pro manual says to calibrate the IMU and compass first. Those live under Settings → Safety → Sensors.",
    clear:
      "Nothing is touching the camera or gimbal, including stickers or a wide-angle lens that is not meant to be installed.",
    controller:
      "Open DJI Fly. On DJI RC 2 the app is already installed. With RC-N2 or RC-N3, DJI Fly runs on the phone attached to the controller.",
    link: "Flight control and live view use DJI’s proprietary O4 link between the Mini 4 Pro and its controller. QuickTransfer Wi-Fi is for downloading photos and videos. Neither path is a public serial port for a custom calibration tool.",
    settings:
      "On Mini 4 Pro, Gimbal Settings is also where you set Follow or FPV mode, recenter the gimbal, or point it downward.",
    failIntro:
      "DJI Support’s checks for a Mini 4 Pro gimbal calibration error, including code 40011, are:",
    firmware:
      "Update aircraft firmware in DJI Fly, or refresh firmware with DJI Assistant 2 on a computer.",
    phone: "Try another phone if you use RC-N2 or RC-N3.",
    assistant:
      "DJI Assistant 2 (Consumer Drones Series) can update Mini 4 Pro firmware, update FlySafe data, and export logs. DJI’s Assistant 2 notes for Mini 4 Pro do not list gimbal calibration.",
  },
  "4k": {
    note: "Mini 4K uses DJI Fly with DJI RC-N1 or RC-N1C. The Mini 4K manual lists gimbal calibration under Control → Gimbal Settings.",
    imu: "If DJI Fly reports compass or IMU interference, calibrate those sensors under Safety → Sensors. Use gimbal calibration for a tilted camera or horizon.",
    clear: "Nothing is touching the camera or gimbal, including stickers.",
    controller:
      "Open DJI Fly on the phone attached to the RC-N1 or RC-N1C remote controller.",
    link: "Mini 4K talks to its remote controller over DJI’s proprietary video-transmission link. That link is not a public serial port, and this guide does not send commands over USB or Wi-Fi.",
    settings:
      "On Mini 4K, Gimbal Settings also covers gimbal mode, upward tilt, recenter, and pitch/yaw speed and smoothness.",
    failIntro: "If Mini 4K gimbal calibration fails, try these checks:",
    firmware: "Update aircraft firmware in DJI Fly.",
    phone: "Try another phone attached to the remote controller.",
    assistant:
      "Use USB and DJI Assistant 2 only for the jobs DJI documents for your aircraft, such as firmware updates. Gimbal calibration is still done in DJI Fly.",
  },
};

const fields = {
  modelNote: document.getElementById("model-note"),
  imuNote: document.getElementById("imu-note"),
  clearNote: document.getElementById("clear-note"),
  controllerNote: document.getElementById("controller-note"),
  linkNote: document.getElementById("link-note"),
  settingsNote: document.getElementById("settings-note"),
  failIntro: document.getElementById("fail-intro"),
  firmwareFailNote: document.getElementById("firmware-fail-note"),
  phoneFailNote: document.getElementById("phone-fail-note"),
  assistantNote: document.getElementById("assistant-note"),
};
const prepChecks = [...document.querySelectorAll("#prep-checks input")];
const prepProgress = document.getElementById("prep-progress");
const storageKey = "mini4-gimbal-guide";

function selectedModel() {
  const checked = document.querySelector('input[name="model"]:checked');
  return checked ? checked.value : "pro";
}

function renderModel() {
  const copy = MODEL_COPY[selectedModel()] || MODEL_COPY.pro;
  fields.modelNote.textContent = copy.note;
  fields.imuNote.textContent = copy.imu;
  fields.clearNote.textContent = copy.clear;
  fields.controllerNote.textContent = copy.controller;
  fields.linkNote.textContent = copy.link;
  fields.settingsNote.textContent = copy.settings;
  fields.failIntro.textContent = copy.failIntro;
  fields.firmwareFailNote.textContent = copy.firmware;
  fields.phoneFailNote.textContent = copy.phone;
  fields.assistantNote.textContent = copy.assistant;
}

function renderPrep() {
  const done = prepChecks.filter((input) => input.checked).length;
  prepProgress.textContent =
    done === prepChecks.length
      ? "Prep checklist complete. Continue in DJI Fly."
      : `${done} of ${prepChecks.length} prep items checked.`;
}

function saveState() {
  const checks = {};
  for (const input of prepChecks) {
    checks[input.dataset.check] = input.checked;
  }
  localStorage.setItem(
    storageKey,
    JSON.stringify({ model: selectedModel(), checks })
  );
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!saved) return;
    if (saved.model === "pro" || saved.model === "4k") {
      const modelInput = document.querySelector(
        `input[name="model"][value="${saved.model}"]`
      );
      if (modelInput) modelInput.checked = true;
    }
    for (const input of prepChecks) {
      input.checked = Boolean(saved.checks && saved.checks[input.dataset.check]);
    }
  } catch {
    localStorage.removeItem(storageKey);
  }
}

for (const input of document.querySelectorAll('input[name="model"]')) {
  input.addEventListener("change", () => {
    renderModel();
    saveState();
  });
}

for (const input of prepChecks) {
  input.addEventListener("change", () => {
    renderPrep();
    saveState();
  });
}

loadState();
renderModel();
renderPrep();
