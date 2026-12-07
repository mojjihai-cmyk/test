window.I18N = {
  ko: {
    title: "조선시대 내 직업",
    start_title: "조선시대 내 직업 테스트",
    start_subtitle: "8개의 질문에 답하고, 당신에게 맞는 조선시대 직업을 알아보세요.",
    start_button: "테스트 시작",
    quiz_progress: "진행 상황",
    quiz_question: "질문",
    result_traits_title: "어울리는 특징",
    result_match_title: "궁합이 좋은 직업",
    result_save: "결과 저장",
    result_share: "결과 공유",
    result_retry: "다시 하기",
    share_copied: "링크를 복사했습니다.",
    share_failed: "공유할 수 없습니다.",
    hashtag: "#조선시대내직업",
    lang_ko: "한국어",
    lang_en: "English",
    lang_ja: "日本語",
    lang_es: "Español"
  },
  en: {
    title: "Korean Job Test",
    start_title: "Korean Job Test",
    start_subtitle: "Answer 8 questions and find your Korean job.",
    start_button: "Start Test",
    quiz_progress: "Progress",
    quiz_question: "Question",
    result_traits_title: "Traits",
    result_match_title: "Best match",
    result_save: "Save Result",
    result_share: "Share Result",
    result_retry: "Retry",
    share_copied: "Link copied.",
    share_failed: "Could not share.",
    hashtag: "#조선시대내직업",
    lang_ko: "한국어",
    lang_en: "English",
    lang_ja: "日本語",
    lang_es: "Español"
  },
  ja: {
    title: "朝鮮時代の職業テスト",
    start_title: "朝鮮時代の職業テスト",
    start_subtitle: "8つの質問に答えて、あなたに合った朝鮮時代の職業を調べましょう。",
    start_button: "テスト開始",
    quiz_progress: "進行状況",
    quiz_question: "質問",
    result_traits_title: "特徴",
    result_match_title: "相性の良い職業",
    result_save: "結果を保存",
    result_share: "結果を共有",
    result_retry: "もう一度",
    share_copied: "リンクをコピーしました。",
    share_failed: "共有できませんでした。",
    hashtag: "#조선시대내직업",
    lang_ko: "한국어",
    lang_en: "English",
    lang_ja: "日本語",
    lang_es: "Español"
  },
  es: {
    title: "Test de Trabajo en la Era Coreana",
    start_title: "Test de Trabajo en la Era Coreana",
    start_subtitle: "Responde 8 preguntas y encuentra tu trabajo coreano.",
    start_button: "Iniciar Test",
    quiz_progress: "Progreso",
    quiz_question: "Pregunta",
    result_traits_title: "Rasgos",
    result_match_title: "Mejor compatibilidad",
    result_save: "Guardar Resultado",
    result_share: "Compartir Resultado",
    result_retry: "Reintentar",
    share_copied: "Enlace copiado.",
    share_failed: "No se pudo compartir.",
    hashtag: "#조선시대내직업",
    lang_ko: "한국어",
    lang_en: "English",
    lang_ja: "日本語",
    lang_es: "Español"
  }
};

window.LANGUAGES = ['ko', 'en', 'ja', 'es'];
window.currentLang = 'ko';

function t(key) {
  if (window.I18N[window.currentLang] && window.I18N[window.currentLang][key]) {
    return window.I18N[window.currentLang][key];
  }
  if (window.I18N.ko && window.I18N.ko[key]) {
    return window.I18N.ko[key];
  }
  return key;
}

function localize(values) {
  if (!values) return '';
  if (values[window.currentLang]) return values[window.currentLang];
  if (values.ko) return values.ko;
  return '';
}

function setLang(lang) {
  const nextLang = window.LANGUAGES.includes(lang) ? lang : 'ko';
  window.currentLang = nextLang;

  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('.language-buttons button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === nextLang));
  });
  document.documentElement.lang = nextLang;

  try {
    localStorage.setItem('language', nextLang);
  } catch (e) {
    // ignore
  }
}

function loadLang() {
  try {
    const savedLang = localStorage.getItem('language');
    if (savedLang && window.LANGUAGES.includes(savedLang)) {
      setLang(savedLang);
      return;
    }
  } catch (e) {
    // ignore
  }

  const browserLang = (navigator.language || '').substring(0, 2);
  setLang(window.LANGUAGES.includes(browserLang) ? browserLang : 'ko');
}
