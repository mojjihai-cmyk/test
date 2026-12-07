let currentIndex = 0;
let totals = {S: 0, M: 0, C: 0, A: 0};
let lastJob = null;

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.add('hidden');
  });
  document.getElementById(`screen-${name}`).classList.remove('hidden');
}

function startQuiz() {
  totals = {S: 0, M: 0, C: 0, A: 0};
  currentIndex = 0;
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  const question = window.QUESTIONS[currentIndex];
  const optionsContainer = document.getElementById('options');

  document.getElementById('question-text').textContent = localize(question.text);
  optionsContainer.innerHTML = '';

  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = localize(option.text);
    button.addEventListener('click', () => chooseOption(index));
    optionsContainer.appendChild(button);
  });

  document.getElementById('progress-text').textContent = `${currentIndex + 1} / ${window.QUESTIONS.length}`;
  document.getElementById('progress-fill').style.width = `${((currentIndex + 1) / window.QUESTIONS.length) * 100}%`;
}

function chooseOption(optionIndex) {
  const option = window.QUESTIONS[currentIndex].options[optionIndex];

  for (const axis in option.score) {
    totals[axis] += option.score[axis];
  }

  currentIndex++;
  if (currentIndex >= window.QUESTIONS.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function calcResult(totals) {
  let maxScore = -1;
  let bestJob = null;

  window.JOBS.forEach(job => {
    const score = totals.S * job.profile.S + totals.M * job.profile.M + totals.C * job.profile.C + totals.A * job.profile.A;
    if (score > maxScore) {
      maxScore = score;
      bestJob = job;
    }
  });

  return bestJob;
}

function renderResult(job) {
  document.getElementById('result-job-name').textContent = localize(job.name);
  document.getElementById('result-job-nickname').textContent = localize(job.nickname);
  document.getElementById('result-job-desc').textContent = localize(job.desc);
  document.getElementById('share-status').textContent = '';

  const traitsContainer = document.getElementById('result-traits');
  traitsContainer.innerHTML = '';
  (localize(job.traits) || []).forEach(trait => {
    const item = document.createElement('li');
    item.textContent = trait;
    traitsContainer.appendChild(item);
  });

  const matchJob = window.JOBS.find(candidate => candidate.id === job.match);
  document.getElementById('result-match-job').textContent = matchJob ? localize(matchJob.name) : '';
}

function showResult() {
  lastJob = calcResult(totals);
  showScreen('result');
  renderResult(lastJob);
  drawCard(lastJob);
}

function drawCard(job) {
  const canvas = document.getElementById('result-canvas');
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const fontFamily = 'system-ui, "Malgun Gothic", sans-serif';

  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = '#f4ecd8';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = '#1f3a5f';
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 40, width - 80, height - 80);

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'center';

  ctx.fillStyle = '#1f3a5f';
  ctx.font = `24px ${fontFamily}`;
  ctx.fillText(t('title'), centerX, 100);

  ctx.font = `220px ${fontFamily}`;
  ctx.fillText(job.emoji, centerX, 410);

  ctx.font = `bold 96px ${fontFamily}`;
  ctx.fillText(localize(job.name), centerX, 560);

  ctx.fillStyle = '#b3282d';
  ctx.font = `52px ${fontFamily}`;
  ctx.fillText(localize(job.nickname), centerX, 650);

  ctx.fillStyle = '#1f3a5f';
  ctx.font = `40px ${fontFamily}`;
  ctx.textAlign = 'left';
  wrapText(ctx, localize(job.desc), width - 120, 60, 60, 770);
  (localize(job.traits) || []).forEach((trait, index) => {
    ctx.fillText(`• ${trait}`, 60, 1100 + index * 60);
  });

  ctx.textAlign = 'center';
  ctx.font = `24px ${fontFamily}`;
  ctx.fillText(t('hashtag'), centerX, height - 60);
}

function wrapText(ctx, text, maxWidth, lineHeight, x, y) {
  const tokens = text.split(/(\s+)/).filter(token => token.length > 0);
  let line = '';
  let currentY = y;

  for (const token of tokens) {
    const candidate = line + token;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
      continue;
    }
    if (line !== '') {
      ctx.fillText(line, x, currentY);
      currentY += lineHeight;
      line = '';
    }
    if (ctx.measureText(token).width <= maxWidth) {
      line = token;
      continue;
    }
    for (const char of Array.from(token)) {
      const testLine = line + char;
      if (line !== '' && ctx.measureText(testLine).width > maxWidth) {
        ctx.fillText(line, x, currentY);
        currentY += lineHeight;
        line = '';
      }
      line += char;
    }
  }
  if (line !== '') {
    ctx.fillText(line, x, currentY);
  }
}

function saveResult() {
  const canvas = document.getElementById('result-canvas');
  const link = document.createElement('a');
  link.download = `${t('title')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

async function shareResult() {
  if (!lastJob) return;

  const shareData = {
    title: t('start_title'),
    text: `${localize(lastJob.name)} - ${localize(lastJob.nickname)}`,
    url: location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (e) {
      return;
    }
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(location.href);
    } else {
      const input = document.createElement('textarea');
      input.value = location.href;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    document.getElementById('share-status').textContent = t('share_copied');
  } catch (e) {
    document.getElementById('share-status').textContent = t('share_failed');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadLang();
  setLang(window.currentLang);

  document.getElementById('btn-start').addEventListener('click', startQuiz);
  document.getElementById('btn-retry').addEventListener('click', startQuiz);
  document.getElementById('btn-save').addEventListener('click', saveResult);
  document.getElementById('btn-share').addEventListener('click', shareResult);

  document.querySelectorAll('.language-buttons button').forEach(button => {
    button.addEventListener('click', () => {
      const lang = button.dataset.lang;
      if (lang === window.currentLang) return;
      setLang(lang);

      if (!document.getElementById('screen-quiz').classList.contains('hidden')) {
        renderQuestion();
      } else if (!document.getElementById('screen-result').classList.contains('hidden') && lastJob) {
        renderResult(lastJob);
        drawCard(lastJob);
      }
    });
  });
});
