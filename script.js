
const data = {
  11: {
    "भौतिक विज्ञान": [
      "मात्रक एवं मापन",
      "सरल रेखा में गति",
      "समतल में गति",
      "गति के नियम",
      "कार्य, ऊर्जा और शक्ति",
      "कणों के निकाय तथा घूर्णी गति",
      "गुरुत्वाकर्षण",
      "ठोसों के यांत्रिक गुण",
      "तरलों के यांत्रिक गुण",
      "द्रव्य के तापीय गुण",
      "ऊष्मागतिकी",
      "अणुगति सिद्धांत",
      "दोलन",
      "तरंगें"
    ],
    "रसायन विज्ञान": [
      "रसायन विज्ञान की कुछ मूल अवधारणाएँ",
      "परमाणु की संरचना",
      "तत्वों का वर्गीकरण",
      "रासायनिक आबंधन",
      "द्रव्य की अवस्थाएँ",
      "ऊष्मागतिकी",
      "साम्यावस्था",
      "अपचयोपचय अभिक्रियाएँ",
      "हाइड्रोजन",
      "s-ब्लॉक तत्व",
      "p-ब्लॉक तत्व",
      "कार्बनिक रसायन",
      "हाइड्रोकार्बन",
      "पर्यावरणीय रसायन"
    ],
    "गणित": [
      "समुच्चय",
      "संबंध एवं फलन",
      "त्रिकोणमितीय फलन",
      "गणितीय आगमन का सिद्धांत",
      "सम्मिश्र संख्याएँ एवं द्विघातीय समीकरण",
      "रैखिक असमिकाएँ",
      "क्रमचय और संचय",
      "द्विपद प्रमेय",
      "अनुक्रम तथा श्रेणी",
      "सरल रेखाएँ",
      "शंकु परिच्छेद",
      "त्रिविमीय ज्यामिति का परिचय",
      "सीमा एवं अवकलज",
      "सांख्यिकी",
      "प्रायिकता"
    ]
  },
  12: {
    "भौतिक विज्ञान": [
      "वैद्युत आवेश तथा क्षेत्र",
      "स्थिरवैद्युत विभव तथा धारिता",
      "विद्युत धारा",
      "गतिमान आवेश और चुंबकत्व",
      "चुंबकत्व एवं द्रव्य",
      "विद्युतचुंबकीय प्रेरण",
      "प्रत्यावर्ती धारा",
      "विद्युतचुंबकीय तरंगें",
      "किरण प्रकाशिकी",
      "तरंग प्रकाशिकी",
      "विकिरण तथा द्रव्य की द्वैत प्रकृति",
      "परमाणु",
      "नाभिक",
      "अर्धचालक इलेक्ट्रॉनिकी"
    ],
    "रसायन विज्ञान": [
      "विलयन",
      "वैद्युत रसायन",
      "रासायनिक बलगतिकी",
      "d एवं f ब्लॉक के तत्व",
      "उपसहसंयोजन यौगिक",
      "हैलोऐल्केन तथा हैलोऐरीन",
      "ऐल्कोहॉल, फीनॉल एवं ईथर",
      "ऐल्डिहाइड, कीटोन एवं कार्बोक्सिलिक अम्ल",
      "ऐमीन",
      "जैव अणु"
    ],
    "गणित": [
      "संबंध एवं फलन",
      "प्रतिलोम त्रिकोणमितीय फलन",
      "आव्यूह",
      "सारणिक",
      "सांतत्य तथा अवकलनीयता",
      "अवकलज के अनुप्रयोग",
      "समाकलन",
      "समाकलनों के अनुप्रयोग",
      "अवकल समीकरण",
      "सदिश बीजगणित",
      "त्रिविमीय ज्यामिति",
      "रैखिक प्रोग्रामन",
      "प्रायिकता"
    ]
  }
};

function showSubjects(classNo) {
  const app = document.getElementById("app");
  app.innerHTML = `
    <button onclick="goHome()">← वापस</button>
    <h2>कक्षा ${classNo} के विषय</h2>
    <div class="classes">
      ${Object.keys(data[classNo]).map(s =>
        `<button onclick="showChapters('${s}',${classNo})">${s}</button>`
      ).join("")}
    </div>`;
}

function showChapters(subject, classNo) {
  const chapters = data[classNo][subject];
  document.getElementById("app").innerHTML = `
    <button onclick="showSubjects(${classNo})">← वापस</button>
    <h2>${subject}</h2>
    <div class="chapter-list">
      ${chapters.map((c,i) =>
        `<button class="chapter" onclick="showNotes('${c}')">
          अध्याय ${i+1}: ${c}
        </button>`
      ).join("")}
    </div>`;
}

function showNotes(chapter) {
  document.getElementById("app").innerHTML = `
    <button onclick="goHome()">← होम</button>
    <h2>${chapter}</h2>

    <div class="welcome">
      <h3>📖 अध्ययन सामग्री</h3>
      <p>इस अध्याय के नोट्स यहाँ पढ़ें।</p>
      <button onclick="openNotes('${chapter}')">
        Notes पढ़ें
      </button>
      <button onclick="startTest()">
        Online Test दें
      </button>
    </div>
  `;
}

function showStudyNotes(chapter) {
  document.getElementById("app").innerHTML = `
    <button onclick="goHome()">← वापस</button>
    <h2>${chapter}</h2>
    <div class="welcome">
      <h3>अध्याय के नोट्स</h3>
      <p>इस अध्याय की अध्ययन सामग्री जल्द जोड़ी जाएगी।</p>
    </div>
  `;
}

function goHome() {
  document.getElementById("app").innerHTML = `
    <h2>अपनी कक्षा चुनें</h2>
    <div class="classes">
      ${[9,10,11,12].map(n =>
        `<button onclick="showSubjects(${n})">कक्षा ${n}</button>`
      ).join("")}
    </div>`;
}
``
const testQuestions = [
  {
    q: "बल का SI मात्रक क्या है?",
    options: ["जूल", "न्यूटन", "वाट", "पास्कल"],
    answer: 1
  },
  {
    q: "वेग का SI मात्रक क्या है?",
    options: ["मीटर", "मीटर/सेकंड", "न्यूटन", "जूल"],
    answer: 1
  },
  {
    q: "कार्य का SI मात्रक क्या है?",
    options: ["वाट", "न्यूटन", "जूल", "मीटर"],
    answer: 2
  }
];

function startTest() {
  let html = "<h2>भौतिक विज्ञान टेस्ट</h2>";
  testQuestions.forEach((q, i) => {
    html += `<div class="welcome">
      <h3>${i+1}. ${q.q}</h3>`;
    q.options.forEach((option, j) => {
      html += `<p><label>
        <input type="radio" name="q${i}" value="${j}">
        ${option}
      </label></p>`;
    });
    html += "</div>";
  });

  html += `<button onclick="checkTest()">टेस्ट जमा करें</button>`;
  document.getElementById("app").innerHTML = html;
}

function checkTest() {
  let score = 0;
  testQuestions.forEach((q, i) => {
    const selected = document.querySelector(
      'input[name="q'+i+'"]:checked'
    );
    if (selected && Number(selected.value) === q.answer) {
      score++;
    }
  });

  document.getElementById("app").innerHTML =
    `<h2>आपका रिजल्ट</h2>
     <h3>${score} / ${testQuestions.length}</h3>
     <p>बहुत अच्छा! अभ्यास जारी रखो।</p>
     <button onclick="goHome()">होम पर जाएँ</button>`;
}
const studyNotes = {
  "समुच्चय": `
<h2>📘 अध्याय 1 – समुच्चय (SETS)</h2>

<h3>⭐ 1. समुच्चय की परिभाषा</h3>
<p>सुस्पष्ट रूप से परिभाषित वस्तुओं के संग्रह को समुच्चय कहते हैं।</p>
<div class="formula">A = {1, 2, 3, 4, 5}</div>

<h3>📚 2. समुच्चय के प्रकार</h3>
<p><b>1. रिक्त समुच्चय:</b> जिसमें कोई अवयव नहीं होता। उदाहरण: ∅</p>
<p><b>2. परिमित समुच्चय:</b> जिसमें अवयवों की संख्या सीमित होती है।</p>
<p><b>3. अपरिमित समुच्चय:</b> जिसमें अवयवों की संख्या असीमित होती है।</p>
<p><b>4. समान समुच्चय:</b> जिनके सभी अवयव समान हों।</p>
<p><b>5. उपसमुच्चय:</b> यदि A का प्रत्येक अवयव B में हो, तो A ⊆ B।</p>

<h3>✍️ 3. महत्वपूर्ण संकेत</h3>
<div class="formula">
∈ = सदस्य है<br>
∉ = सदस्य नहीं है<br>
⊆ = उपसमुच्चय<br>
∅ = रिक्त समुच्चय<br>
U = सार्वत्रिक समुच्चय
</div>

<h3>🧠 4. हल किया हुआ उदाहरण</h3>
<p>प्रश्न: यदि A = {2, 4, 6, 8}, तो क्या 4 ∈ A है?</p>
<p><b>हल:</b> हाँ, क्योंकि 4 समुच्चय A का अवयव है।</p>

<h3>📐 5. महत्वपूर्ण सूत्र</h3>
<div class="formula">
n(A ∪ B) = n(A) + n(B) − n(A ∩ B)
</div>
<p>यहाँ ∪ का अर्थ सम्मिलन और ∩ का अर्थ सर्वनिष्ठ है।</p>

<h3>🎯 6. अभ्यास प्रश्न</h3>
<p>1. रिक्त समुच्चय किसे कहते हैं?</p>
<p>2. उपसमुच्चय का संकेत लिखिए।</p>
<p>3. यदि A = {1, 2, 3}, तो क्या 2 ∈ A है?</p>

<h3>💡 परीक्षा टिप</h3>
<p>समुच्चय के संकेतों और परिभाषाओं को उदाहरण सहित याद करें।</p>
`
};

function openNotes(chapter) {
  const notes = studyNotes[chapter] || "इस अध्याय के नोट्स जल्द जोड़े जाएँगे।";

  document.getElementById("app").innerHTML = `
  <div class="study-card">
    <h2>📘 ${chapter}</h2>
    <div>${notes}</div>
    <h3>⭐ याद रखने वाली बात</h3>
    <p>हर परिभाषा और उदाहरण को ध्यान से समझें।</p>
    <button onclick="goHome()">🏠 होम पर जाएँ</button>
  </div>
`;
}