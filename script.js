const rapLines = [
  "Mera andaaz alag hai Sandeep Dhakar naam mera",
  "Gaon Khera Mangarh aaiyo tu nota ke chham chham",
  "Ghane dina se tere pache ab tane pehchana",
  "Teri behen pilaye lassi tera bhai bhujhawe daana",
  "Ek dum se aa gaya paisa bade loga se jhuk ree se",
  "aree Aaja mena pharr gate tu suna hai tu zyada udd ree se",
  "Paisa paisa kare tu chhori ghoome mehange shehar me ",
  "Aage dekh 42 inch ki LED tagh rahi ghar me",
  "tere bhai ke Dil pe lagi chot mat puchh huyi kitni badnami badnami"
];

const fullRap = rapLines.join("... ");

function typeSync(text, element, duration) {
  let i = 0;
  element.textContent = "";

  const speed = duration / text.length; // 🔥 magic

  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

function speakAndSync(text) {
  const speech = new SpeechSynthesisUtterance(text);

  const voices = window.speechSynthesis.getVoices();
  const hindiVoice = voices.find(v => v.lang.includes("hi"));

  if (hindiVoice) {
    speech.voice = hindiVoice;
    speech.lang = "hi-IN";
  } else {
    speech.lang = "en-IN";
  }

  speech.rate = 0.95;
  speech.pitch = 1;

  // 🔥 estimate duration (approx)
  const words = text.split(" ").length;
  const duration = words * 400; // 1 word ≈ 0.4 sec

  const output = document.getElementById("output");

  // start typing sync
  typeSync(text, output, duration);

  // start voice
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(speech);
}

function startRap() {
  speakAndSync(fullRap);
}