const stage = document.getElementById("envelope-stage");
const seal = document.getElementById("open-letter");
const letter = document.getElementById("letter");
const instruction = document.getElementById("instruction");
const sparkles = document.getElementById("sparkles");
const wishGame = document.getElementById("wish-game");
const wishForm = document.getElementById("wish-form");
const wishText = document.getElementById("wish-text");
const wishOutcome = document.getElementById("wish-outcome");
const wishFormArea = document.getElementById("wish-form-area");
const wishCategory = document.getElementById("wish-note-category");
const wishNoteText = document.getElementById("wish-note-text");
const shareButton = document.getElementById("share-wish");
const shareStatus = document.getElementById("share-status");
const shareFallback = document.getElementById("share-fallback");
const whatsappDirectLink = document.getElementById("whatsapp-direct");
const WHATSAPP_NUMBER = "243970807693";
const PDF_FILENAME = "Voeu-de-Julienne-Zawadi-pour-Landry.pdf";
const WHATSAPP_MESSAGE = "Landry, voici ma fiche pour la nouvelle année ✨ (PDF joint)";
whatsappDirectLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
let currentWish = null;
let currentCategory = null;
const loveQuiz = document.getElementById("love-quiz");
const giftExperience = document.getElementById("gift-experience");
const quizForm = document.getElementById("quiz-form");
const quizOptions = document.getElementById("quiz-options");
const quizProgress = document.querySelector(".quiz-progress");
const quizCount = document.getElementById("quiz-count");
const quizStatus = document.getElementById("quiz-status");
const quizAnswers = [];
let currentQuizQuestion = 0;

const quizQuestions = [
    {
        prompt: "On a enfin une soirée rien qu'à nous. Tu choisis...",
        choices: [
            "Un dîner préparé à deux, avec un verre et plein de confidences.",
            "Une sortie improvisée... et on verra où la nuit nous mène.",
            "Un film sous un plaid, avec un risque sérieux de ne jamais le finir. 😉"
        ]
    },
    {
        prompt: "Si je te lance mon sourire le plus charmeur, ça veut dire...",
        choices: [
            "J'attends un baiser... si toi aussi tu en as envie.",
            "Fais-moi rire d'abord, monsieur le charmeur !",
            "Devine... tu as droit à trois essais. 😏"
        ]
    },
    {
        prompt: "À minuit, pour commencer l'année en beauté...",
        choices: [
            "Un long baiser sous les étoiles, si on en a tous les deux envie.",
            "Une danse collés-serrés, même si on n'a aucun rythme.",
            "Un petit secret à me murmurer à l'oreille."
        ]
    }
];

function renderQuizQuestion() {
    const question = quizQuestions[currentQuizQuestion];
    document.getElementById("quiz-question-text").textContent = question.prompt;
    document.getElementById("quiz-count").textContent = `Question ${currentQuizQuestion + 1} sur ${quizQuestions.length}`;
    quizProgress.setAttribute("aria-valuenow", currentQuizQuestion + 1);
    quizProgress.querySelector("span").style.width = `${((currentQuizQuestion + 1) / quizQuestions.length) * 100}%`;
    document.getElementById("quiz-back").hidden = currentQuizQuestion === 0;
    document.getElementById("quiz-next").textContent = currentQuizQuestion === quizQuestions.length - 1
        ? "Découvrir mon résultat"
        : "Question suivante";
    quizStatus.textContent = "";
    quizOptions.replaceChildren();

    question.choices.forEach((choice, index) => {
        const label = document.createElement("label");
        label.className = "quiz-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = `quiz-question-${currentQuizQuestion}`;
        input.value = index;
        input.required = true;
        input.checked = quizAnswers[currentQuizQuestion] === index;

        const answer = document.createElement("span");
        answer.textContent = choice;
        label.append(input, answer);
        quizOptions.appendChild(label);
    });
}

renderQuizQuestion();

quizForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!quizForm.reportValidity()) return;

    const selected = quizForm.querySelector("input[type='radio']:checked");
    if (!selected) return;
    quizAnswers[currentQuizQuestion] = Number(selected.value);

    if (currentQuizQuestion < quizQuestions.length - 1) {
        currentQuizQuestion += 1;
        renderQuizQuestion();
        quizOptions.querySelector("input").focus();
        return;
    }

    document.getElementById("quiz-title").textContent = "Le scénario est validé !";
    document.querySelector(".quiz-intro").hidden = true;
    quizProgress.hidden = true;
    quizCount.hidden = true;
    quizForm.hidden = true;
    document.getElementById("quiz-plan").textContent = [
        `Pour notre soirée : ${quizQuestions[0].choices[quizAnswers[0]]}`,
        `Pour te faire craquer : ${quizQuestions[1].choices[quizAnswers[1]]}`,
        `À minuit : ${quizQuestions[2].choices[quizAnswers[2]]}`
    ].join(" ");
    document.getElementById("quiz-result").hidden = false;
    document.getElementById("quiz-result").scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center"
    });
});

document.getElementById("quiz-back").addEventListener("click", () => {
    if (currentQuizQuestion === 0) return;
    currentQuizQuestion -= 1;
    renderQuizQuestion();
    quizOptions.querySelector("input").focus();
});

document.getElementById("unlock-gift").addEventListener("click", () => {
    loveQuiz.hidden = true;
    giftExperience.hidden = false;
    document.getElementById("intro-eyebrow").textContent = "31 décembre · juste avant minuit";
    document.getElementById("intro-copy").textContent = "Ma Julienne, avant que l'année s'achève, j'ai gardé quelques mots et une petite étoile rien que pour toi...";
    const musicPlayer = document.querySelector(".apple-music-player");
    musicPlayer.focus({ preventScroll: true });
    musicPlayer.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
    });
});

for (let i = 0; i < 34; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 3.5}s`;
    sparkle.style.animationDuration = `${2.5 + Math.random() * 3}s`;
    sparkles.appendChild(sparkle);
}

wishText.addEventListener("input", () => {
    document.getElementById("wish-count").textContent = wishText.value.length;
});

seal.addEventListener("click", () => {
    stage.classList.add("is-open");
    seal.setAttribute("aria-expanded", "true");
    seal.disabled = true;
    instruction.textContent = "Une petite pensée pour toi, à emporter dans la nouvelle année. ♥";
    letter.setAttribute("aria-hidden", "false");
    wishGame.setAttribute("aria-hidden", "false");
    wishGame.removeAttribute("inert");

    window.setTimeout(() => {
        letter.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "center"
        });
        letter.focus({ preventScroll: true });
    }, 450);
}, { once: true });

wishForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!wishForm.reportValidity()) return;

    currentWish = wishText.value.trim();
    currentCategory = wishForm.elements["wish-star"].value;
    if (!currentWish || !currentCategory) return;

    wishCategory.textContent = currentCategory;
    wishNoteText.textContent = currentWish;
    wishFormArea.hidden = true;
    wishGame.classList.add("is-wish-made");
    shareStatus.textContent = "Préparation de ta fiche PDF pour WhatsApp...";

    // Appelé directement dans le geste de l'utilisateur : indispensable pour que
    // le partage natif (iOS/Android) s'ouvre avec le PDF déjà joint.
    shareWishPdf();

    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1850;
    window.setTimeout(() => {
        wishOutcome.hidden = false;
        wishOutcome.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "center"
        });
        document.getElementById("wish-result-title").focus({ preventScroll: true });
    }, delay);
});

function pdfLiteral(text) {
    const cp1252 = {
        "\u20ac": 0x80, "\u201a": 0x82, "\u0192": 0x83, "\u201e": 0x84,
        "\u2026": 0x85, "\u2020": 0x86, "\u2021": 0x87, "\u02c6": 0x88,
        "\u2030": 0x89, "\u0160": 0x8a, "\u2039": 0x8b, "\u0152": 0x8c,
        "\u017d": 0x8e, "\u2018": 0x91, "\u2019": 0x92, "\u201c": 0x93,
        "\u201d": 0x94, "\u2022": 0x95, "\u2013": 0x96, "\u2014": 0x97,
        "\u02dc": 0x98, "\u2122": 0x99, "\u0161": 0x9a, "\u203a": 0x9b,
        "\u0153": 0x9c, "\u017e": 0x9e, "\u0178": 0x9f
    };
    let result = "";
    for (const character of text) {
        const code = cp1252[character] || character.charCodeAt(0);
        const safeCode = code <= 255 ? code : 63;
        const safeCharacter = String.fromCharCode(safeCode);
        result += safeCharacter === "(" || safeCharacter === ")" || safeCharacter === "\\"
            ? `\\${safeCharacter}`
            : safeCharacter;
    }
    return `(${result})`;
}

function wrapPdfText(text, maxLength) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = "";
    for (const word of words) {
        if (word.length > maxLength) {
            if (line) {
                lines.push(line);
                line = "";
            }
            for (let start = 0; start < word.length; start += maxLength) {
                lines.push(word.slice(start, start + maxLength));
            }
            continue;
        }
        const candidate = line ? `${line} ${word}` : word;
        if (candidate.length > maxLength && line) {
            lines.push(line);
            line = word;
        } else {
            line = candidate;
        }
    }
    if (line) lines.push(line);
    return lines;
}

function createWishPdf() {
    const commands = [
        "q 0.961 0.949 0.933 rg 0 0 595 842 re f Q",
        "q 0.75 0.58 0.56 RG 1 w 36 36 523 770 re S Q",
        "q 0.86 0.81 0.77 RG 0.5 w 44 44 507 754 re S Q"
    ];
    const drawText = (text, x, y, size, font, color) => {
        commands.push(`BT /${font} ${size} Tf ${color} rg 1 0 0 1 ${x} ${y} Tm ${pdfLiteral(text)} Tj ET`);
    };

    drawText("NOTRE NOUVELLE ANNÉE", 75, 747, 11, "F2", "0.52 0.27 0.31");
    drawText("Un rendez-vous choisi à deux", 75, 714, 21, "F3", "0.24 0.20 0.19");
    drawText("Julienne Zawadi & Landry", 75, 685, 12, "F2", "0.37 0.30 0.29");
    commands.push("q 0.75 0.58 0.56 RG 0.8 w 75 669 m 520 669 l S Q");

    let y = 643;
    drawText("NOS RÉPONSES AU JEU DE COMPLICITÉ", 75, y, 10, "F2", "0.52 0.27 0.31");
    y -= 22;
    quizQuestions.forEach((question, index) => {
        for (const line of wrapPdfText(`${index + 1}. ${question.prompt}`, 88)) {
            drawText(line, 75, y, 10, "F2", "0.37 0.30 0.29");
            y -= 13;
        }
        const answer = question.choices[quizAnswers[index]];
        for (const line of wrapPdfText(answer, 76)) {
            drawText(line, 84, y, 11, "F1", "0.24 0.20 0.19");
            y -= 14;
        }
        y -= 8;
    });

    drawText("LE VŒU DE JULIENNE", 75, y, 10, "F2", "0.52 0.27 0.31");
    y -= 20;
    drawText(`Étoile choisie : ${currentCategory}`, 75, y, 11, "F2", "0.37 0.30 0.29");
    y -= 19;
    for (const line of wrapPdfText(currentWish, 76)) {
        drawText(line, 78, y, 12, "F1", "0.24 0.20 0.19");
        y -= 16;
    }

    y -= 10;
    drawText("Que ce vœu t'accompagne dans la nouvelle année.", 78, y, 11, "F3", "0.52 0.27 0.31");
    y -= 28;
    drawText("Avec toute mon affection, Landry", 78, y, 12, "F3", "0.37 0.30 0.29");
    drawText("Une étoile, un vœu, et de belles choses à venir.", 75, 67, 10, "F3", "0.54 0.43 0.43");

    const stream = commands.join("\n");
    const objects = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>",
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
        "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
        "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>",
        `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
    ];
    let pdf = "%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n";
    const offsets = [0];
    objects.forEach((object, index) => {
        offsets.push(pdf.length);
        pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    });
    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (const offset of offsets.slice(1)) {
        pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    return new Blob([Uint8Array.from(pdf, (character) => character.charCodeAt(0))], { type: "application/pdf" });
}

function downloadWishPdf() {
    const blob = createWishPdf();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = PDF_FILENAME;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function preparePdfAttachment() {
    if (!currentWish || !currentCategory) return false;
    downloadWishPdf();
    return true;
}

document.getElementById("download-wish").addEventListener("click", () => {
    if (!preparePdfAttachment()) return;
    shareStatus.textContent = "Fiche PDF téléchargée. Dans la conversation de Landry, touche 📎 puis Documents pour l'attacher, et appuie sur Envoyer.";
});

whatsappDirectLink.addEventListener("click", () => {
    if (!preparePdfAttachment()) return;
    shareStatus.textContent = "Ta conversation avec Landry s'ouvre et la fiche PDF est téléchargée : attache-la avec 📎 puis appuie sur Envoyer.";
});

function shareWishPdf() {
    if (!currentWish || !currentCategory) {
        shareStatus.textContent = "Écris d'abord ton vœu pour préparer la fiche.";
        return;
    }

    const file = new File([createWishPdf()], PDF_FILENAME, { type: "application/pdf" });
    let canShareFile = false;
    try {
        canShareFile = typeof navigator.share === "function"
            && typeof navigator.canShare === "function"
            && navigator.canShare({ files: [file] });
    } catch {
        canShareFile = false;
    }

    if (!canShareFile) {
        downloadWishPdf();
        window.open(whatsappDirectLink.href, "_blank", "noopener,noreferrer");
        shareStatus.textContent = "PDF téléchargé et conversation de Landry ouverte : attache la fiche (📎) puis appuie sur Envoyer.";
        shareFallback.hidden = false;
        return;
    }

    try {
        navigator.share({
            files: [file],
            title: "Le vœu de Julienne pour la nouvelle année",
            text: WHATSAPP_MESSAGE
        }).then(() => {
            shareStatus.textContent = "Le PDF est joint : choisis WhatsApp puis la conversation de Landry, et appuie sur Envoyer.";
        }).catch((error) => {
            if (error.name === "AbortError") {
                shareStatus.textContent = "Partage annulé. Ton vœu reste ici ; aucun fichier n'a été envoyé.";
                return;
            }
            downloadWishPdf();
            shareStatus.textContent = "Le partage direct a échoué. La fiche PDF est téléchargée : attache-la dans la conversation de Landry puis appuie sur Envoyer.";
            shareFallback.hidden = false;
        });
    } catch {
        downloadWishPdf();
        shareStatus.textContent = "Le partage direct a échoué. La fiche PDF est téléchargée : attache-la dans la conversation de Landry puis appuie sur Envoyer.";
        shareFallback.hidden = false;
    }
}

shareButton.addEventListener("click", shareWishPdf);
