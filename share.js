/* No recipient is selected and no message is sent automatically. */
(async function () {
  'use strict';
  const config = window.DALGEUL_SHARE_CONFIG;
  const button = document.getElementById('prepare-share');
  const status = document.getElementById('status');
  const initialHash = location.hash;
  let stale = false;
  // This is our conservative JSON UTF-8 budget, NOT a documented Kakao limit.
  // Count both URLs and all template fields; SDK/transport overhead differs.
  const MAX_TEMPLATE_BYTES = 2048;
  const SDK_TIMEOUT_MS = 10000;
  const current = () => !stale && location.hash === initialHash;
  window.addEventListener('hashchange', () => {
    stale = true;
    button.disabled = true;
    button.onclick = null;
    const copy = document.getElementById('copy-result');
    copy.disabled = true;
    copy.onclick = null;
    document.getElementById('view-result').removeAttribute('href');
    location.reload();
  });

  function withinBudget(template) {
    return new TextEncoder().encode(JSON.stringify(template)).length <= MAX_TEMPLATE_BYTES;
  }
  function timeout(promise) {
    let timer;
    return Promise.race([promise, new Promise((_,reject) => {
      timer = setTimeout(() => reject(Error('Connection timed out')), SDK_TIMEOUT_MS);
    })]).finally(() => clearTimeout(timer));
  }
  async function loadSdk() {
    if (!window.Kakao?.Share) {
      await new Promise((resolve,reject) => {
        const script = document.createElement('script');
        const timer = setTimeout(() => finish(Error('SDK timed out')), SDK_TIMEOUT_MS);
        function finish(error) {
          clearTimeout(timer);
          script.onload = script.onerror = null;
          if (error) { script.remove(); reject(error); }
          else resolve();
        }
        script.src = config.sdkUrl;
        script.integrity = config.sdkIntegrity;
        script.crossOrigin = 'anonymous';
        script.referrerPolicy = 'no-referrer';
        script.onload = () => finish();
        script.onerror = () => finish(Error('SDK unavailable'));
        document.head.append(script);
      });
    }
    if (!current()) throw Error('Result changed');
    if (!window.Kakao?.Share) throw Error('SDK unavailable');
    if (!window.Kakao.isInitialized()) window.Kakao.init(config.kakaoJavaScriptKey);
  }
  function useLink() {
    button.hidden = false;
    button.disabled = true;
    button.textContent = '결과 링크로 공유해 주세요';
    button.onclick = null;
    status.textContent = '이 결과는 카카오톡 카드로 준비하기 어려워요. 아래에서 결과 링크를 복사할 수 있어요.';
  }
  try {
    const {info,token} = await window.DalgeulFortuneCard.read(initialHash.slice(1));
    if (!current()) return;
    const short = window.DalgeulFortuneCard.webToken(info, window.DalgeulResultLink.pack(info));
    // Verify the outgoing encoding too. Only canonical, public result fields may leave this page.
    await window.DalgeulFortuneCard.read(short);
    if (!current()) return;
    const full = config.resultBaseUrl + '#' + token;
    const url = config.resultBaseUrl + '#' + short;
    const title = info.kind === 'couple' ? '달결 · 우리 궁합 ' + info.score + '%' : '달결 · 운세 결과';
    const description = Array.from(info.kind === 'couple' ? info.summary : info.headline).slice(0,64).join('');
    document.getElementById('card-title').textContent = title;
    document.getElementById('excerpt').textContent = description;
    const preview = document.getElementById('view-result');
    preview.href = full;
    preview.hidden = false;
    const copy = document.getElementById('copy-result');
    copy.hidden = false;
    copy.onclick = async () => {
      if (!current()) return;
      try {
        await navigator.clipboard.writeText(full);
        if (current()) status.textContent = '결과 링크를 복사했어요.';
      } catch {
        if (current()) status.textContent = '결과 미리보기를 길게 눌러 링크를 복사해 주세요.';
      }
    };
    const template = {objectType:'feed',content:{title,description,imageUrl:config.resultBaseUrl + 'preview.png',
      imageWidth:512,imageHeight:512,link:{webUrl:url,mobileWebUrl:url}},buttonTitle:'달결에서 보기',installTalk:true};
    function sendFailed() {
      if (current()) status.textContent = '카카오톡을 열 수 없어요. 아래에서 결과 링크를 복사할 수 있어요.';
    }
    async function ready() {
      if (!current() || button.disabled) return;
      button.disabled = true;
      button.textContent = '카카오톡 연결 준비 중';
      status.textContent = '카카오톡 연결을 준비하고 있어요.';
      try {
        await loadSdk();
        if (!current()) return;
        // A static logo only: never upload a user result, birth data or a screenshot.
        const scraped = await timeout(window.Kakao.Share.scrapImage({imageUrl:config.resultBaseUrl + 'preview.png'}));
        if (!current()) return;
        const logo = scraped?.infos?.original?.url || scraped?.original?.url;
        if (typeof logo !== 'string') throw Error('Card image unavailable');
        const image = new URL(logo.replace(/^http:/, 'https:'));
        if (image.protocol !== 'https:' || image.username || image.password ||
            !/(^|\.)(kakaocdn\.net|kakaocdn\.com|kakao\.com)$/.test(image.hostname)) {
          throw Error('Invalid card image');
        }
        template.content.imageUrl = image.href;
        if (!withinBudget(template)) { useLink(); return; }
        button.disabled = false;
        button.textContent = '카카오톡 친구 선택';
        status.textContent = '준비됐어요. 버튼을 눌러 카카오톡에서 받을 친구나 대화방을 선택하세요.';
        // Keep sendDefault in a NEW, synchronous user click (popup/user-activation rules).
        button.onclick = () => {
          if (!current()) return;
          try { Promise.resolve(window.Kakao.Share.sendDefault(template)).catch(sendFailed); }
          catch { sendFailed(); }
        };
      } catch {
        if (!current()) return;
        status.textContent = '카카오톡 연결을 불러오지 못했어요. 다시 시도하거나 아래에서 결과 링크를 복사해 주세요.';
        button.textContent = '카카오톡 연결 다시 시도';
        button.onclick = ready;
        button.disabled = false;
      }
    }
    if (!withinBudget(template)) useLink();
    else {
      // Reading or copying a card must not contact Kakao. Preparation needs a click.
      button.hidden = false;
      button.disabled = false;
      button.textContent = '카카오톡 연결 준비';
      status.textContent = '카카오톡 공유를 준비하려면 버튼을 눌러 주세요. 결과 링크는 바로 복사할 수 있어요.';
      button.onclick = ready;
    }
  } catch {
    if (!current()) return;
    const error = document.getElementById('error');
    error.textContent = '공유할 결과를 확인하지 못했어요. 달결에서 공유하기를 다시 눌러 주세요.';
    error.hidden = false;
    button.hidden = true;
  }
})();
