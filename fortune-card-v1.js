// Published f1 links depend on these phrase IDs. Append new phrases or use a new format.
(function () {
  'use strict';
  const phrases = [
    "작게 시작하기 좋은 날",
    "생각하던 일을 현실에서 처음 시험해 보기 좋아요. 큰 약속을 먼저 잡으면 시작이 부담스러울 수 있으니, 부담 없이 바꿀 수 있는 단계에서 감을 잡아 보세요.",
    "미뤄 둔 일 하나에 타이머를 15분 맞추세요. 그 시간엔 자료 한 개 찾기처럼 바로 끝낼 수 있는 것부터 해 보세요.",
    "대화가 일을 풀어 주는 날",
    "머릿속으로 짐작해 온 일이 있다면, 말을 꺼냈을 때 의외로 쉽게 정리될 수 있어요. 여러 의견이 나오면 먼저 상대가 중요하게 여기는 지점 한 가지를 확인해 보세요.",
    "오늘 중요한 대화 한 번에서 “어떤 결과를 원해?”라고 묻고, 들은 답을 짧게 되짚어 보세요.",
    "밀린 일을 정리하기 좋은 날",
    "해야 할 일을 계속 떠올리느라 집중이 흐트러질 수 있어요. 이미 시작한 일 가운데 끝이 보이는 것부터 마무리하면 일정이 한결 가벼워져요.",
    "종이에 ‘오늘 마무리’와 ‘내일 이후’를 나눠 적고, 오늘 끝낼 항목을 한 가지 고르세요.",
    "나만의 기준을 세우는 날",
    "선택지를 늘리다 보면 작은 결정에도 시간이 들어요. 중요한 조건을 먼저 정하면 주변 의견을 들어도 내 생각을 정리하기 쉬워요.",
    "결정이 필요한 일 하나에 조건을 두 개 적으세요. 둘 다 맞는 첫 번째 선택지를 다시 살펴보세요.",
    "속도를 잠깐 낮추는 날",
    "일정 사이에 여유가 없으면 평소라면 가볍게 넘길 말도 크게 들릴 수 있어요. 하루 중 한 번만이라도 다음 일로 넘어가기 전에 생각을 정리할 시간을 남겨 보세요.",
    "다음 일정 전 10분을 비워 두세요. 무엇을 더 할지 대신, 어떤 일을 내일로 미뤄도 되는지 정해 보세요.",
    "작게 시작하기 좋은 한 주",
    "대화가 일을 풀어 주는 한 주",
    "밀린 일을 정리하기 좋은 한 주",
    "나만의 기준을 세우는 한 주",
    "속도를 잠깐 낮추는 한 주",
    "새 일을 여러 개 한꺼번에 시작하기",
    "준비가 안 된 상태에서 바로 약속하기",
    "답장 속도나 짧은 말투만 보고 상대 마음을 단정하기",
    "화가 난 상태에서 긴 메시지 보내기",
    "눈에 띄는 작은 일부터 처리하다 중요한 마감을 놓치기",
    "밀린 일을 전부 오늘 안에 끝내려 하기",
    "할인이나 마감 문구에 쫓겨 필요 없는 물건을 결제하기",
    "의견이 바뀔 때마다 계획을 다시 짜기",
    "피곤한 상태에서 중요한 대화나 결정을 서두르기",
    "빈 시간까지 약속으로 채우기",
    "기존 일정은 그대로 두고 새 계획만 늘리기",
    "불편한 부탁이나 서운함을 끝까지 말하지 않고 넘기기",
    "마감 확인을 주말까지 몰아두기",
    "예산이나 역할을 구체적으로 정하지 않은 채 공동 계획 확정하기",
    "회복 시간을 미루고 바쁜 일정을 연달아 잡기",
    "새 사람과 가볍게 가까워지기 쉬운 날이에요. 관계의 진도를 생각하기보다 대화를 시작할 계기를 만들어 보세요. 함께 해 본 적 없는 작은 활동 하나를 제안해 보세요. 가까운 곳을 잠깐 걷는 정도면 충분해요.",
    "마음을 짐작으로 읽기 어려운 날이에요. 궁금한 점을 부드럽게 질문하면 말투만 보고 오해할 일을 줄일 수 있어요. 서운했던 일이 있으면 “나는 그때 이렇게 느꼈어”라고 내 감정을 먼저 말해 보세요.",
    "마음속에 남은 관계를 정리하고 지금 원하는 관계를 생각해 보기 좋아요. 급하게 결론을 내릴 필요는 없어요. 미뤄 둔 약속 중 둘 다 원하는 것 하나를 골라 날짜를 정해 보세요.",
    "서로의 경계와 원하는 속도를 확인하기 좋은 날이에요. 약속을 잡을 때 상대가 제안할 여지도 남겨 보세요. 일정이나 연락 빈도에 기대가 다르다면, 각자 편한 방식부터 말해 보세요.",
    "답을 빨리 받고 싶은 마음이 들면 잠깐 시간을 두는 게 좋아요. 편안한 상태에서 건네는 한마디가 길게 설명하는 것보다 자연스러울 수 있어요. 각자 쉬는 시간도 약속의 일부로 생각해 보세요. 오늘 고마웠던 일 하나를 짧게 말해 주는 것도 좋아요."
  ];
  const ids = new Map(phrases.map((text, index) => [text, index]));
  const fields = ['headline','today','todayAdvice','todayCaution','week','weekSummary','weekAdvice','weekCaution'];
  const publicFields = new Set([...fields,'kind','summary','score','mascot','day','weekDates']);
  const original = window.DalgeulResultLink;
  const datesValid = (day, range, mascot) => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day)
    && typeof range === 'string' && range.length > 0 && range.length <= 35
    && typeof mascot === 'string' && /^(?:[1-9]|1[0-2])$/.test(mascot);
  function encode(value) {
    const bytes = new TextEncoder().encode(JSON.stringify(value));
    return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }
  function webToken(result, appToken) {
    if (result.kind !== 'personal' || result.summary !== result.headline || (result.score ?? 0) !== 0
        || !datesValid(result.day, result.weekDates, result.mascot)
        || Object.keys(result).some(key => !publicFields.has(key))) return appToken;
    const references = fields.map(key => ids.get(result[key]));
    if (references.includes(undefined)) return appToken;
    return 'f1.' + encode([result.day, result.weekDates, result.mascot, ...references]);
  }
  function toAppToken(fragment) {
    if (!fragment.startsWith('f1.')) return original.toAppToken(fragment);
    const text = fragment.slice(3);
    if (!/^[A-Za-z0-9_-]{1,350}$/.test(text)) throw Error('Invalid fortune link');
    const bytes = Uint8Array.from(atob(text.replace(/-/g,'+').replace(/_/g,'/')), ch => ch.charCodeAt(0));
    const values = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
    if (!Array.isArray(values) || values.length !== fields.length + 3) throw Error('Invalid fortune fields');
    const [day, weekDates, mascot, ...references] = values;
    if (!datesValid(day, weekDates, mascot)
        || references.some(id => !Number.isInteger(id) || id < 0 || id >= phrases.length)) throw Error('Invalid fortune reference');
    const result = {kind:'personal', day, weekDates, mascot, score:0};
    fields.forEach((key, index) => {result[key] = phrases[references[index]];});
    result.summary = result.headline;
    return encode(result);
  }
  // URL fragments are public and unsigned. Never render or forward free text from
  // a link. Check the exact published phrases, including legacy weekly results.
  // This verifies the permitted wording, not who sent it or how a score was calculated.
  const coupleTitles = ['익숙함 속에 작은 변화를 넣어','내 속도부터 설명한 뒤 약속을 잡아','상대가 원하는 방식부터 물어'];
  const animals = ['자(子) 쥐','축(丑) 소','인(寅) 호랑이','묘(卯) 토끼','진(辰) 용','사(巳) 뱀',
    '오(午) 말','미(未) 양','신(申) 원숭이','유(酉) 닭','술(戌) 개','해(亥) 돼지'];
  const annualTitles = ['키운 것을 밖으로 꺼내는 해','함께하되 내 속도를 지키는 해','돌봄을 발판으로 삼는 해',
    '다듬어서 쓸모를 찾는 해','힘을 쓸 곳을 고르는 해'].map(title => '2027년 새해운세 · ' + title);
  // Base64url SHA-256 of each complete published Tojeong summary, including the
  // number. Keep old entries for shared links. scripts/test_share_integrity.cjs
  // checks these against all 144 readings without shipping the entire book twice.
  const annualDigests = new Set([
    'DQQgg3SBKukRMHu6DuSOihgxfZmFmgwOT8GUrAniwpo', 'KpOwRd3QehIPpeBlN52xH2p1MsyrwdLoVCD25ddLdGU', 'KXvr50I6kBKAY3ZWYI_FkZFN_3PstKstx9ttPjcvfcg', 'KrtckeeOwvSRQRgUcD8lvvOOqJE67zrm03pLWUY9zgI',
    '0wLErHYAnjVmUAwy628AeUkBzdgk-pPHPjNFqkPjhAA', 'IZX4tdqE4DEB4UuXHMt6FhYMLRl2WrmYKITWhkbhhL0', 'lCcKjkgyTGfNgvIM9Ow4NJCu5SlEq011D89R_OlCHC8', 'fcQld8r_SYcpzzf2y7SuDEhAWbYoxfG79ZKLj1Q8yE0',
    'co7irNrniIHtENw683Pch8yl1b9tPVWDiCwcvuPdw-0', 'j2aSHORJbGNP-bcbcfeuH0qx7X8TDElB0q9maZZrhHg', 'oWzt0PCPVcaxVaGexgJgwQab3BGnAPMKbnYz6I-w4yE', 'W0rg7jLb8B5R7GHyygsSR7rQUfL18xJ7AwnpzzHHTmg',
    'VmXS_YASZWihaCIg_RyxJw5RI2opMF4t7QKW56K6sNQ', 'VQWG_EIgB69FLW59X5WHZSSEl2ZJT1LXE1M4FLoIzUA', 'AzlhDTONNpi0gKHnpmDAy5h5L7t_tK0FcHsRp-zJqQs', 'gNRny0aS3myAslcZ7JkPfDX9TlqE37w0yVsipYKKbm8',
    '7deIm-qQ0hWHLLq-yLF2dk63OAc64LMu_Jc3h2dxa8o', 'nGVAgPAYS2KUr6HoZXYVc3VDf6ZQouPRHMfEgfWOJtk', '_yl8eyR8wF05FuTZqwu9rrOwH3qhkg08P1RrbUZK3LA', '6LYYXCBsOXLX-Ot9imN7YrAe0PZ9faHqeqUutsjsN1I',
    'oj0b4fGFwtkRRFQpMJix_xfyhXZdqsM5_voXm-QSMdA', 'pw_KeOQAvfCGEG13xB2elhD_GspAPRpTlIga6zMBZ9U', 'k7xN4eIMO9RvYGwqGU3pRf-qkZ3ZWorphcdlswnI9oU', 'xHxiWp2sbb1xv_tWrK5UA1DNyWV1D6fBJm_ULDGes3U',
    'fWwl2Ndry6hpKintNK0I9J1G8o_s4jTSW_yMtqti0O4', 'IRRwHgmFtl7DIDrPUXq8kuwxrTNoFCKm-ociB6g6Bas', 'zLA4pLfl2TSOYL_H_b7PPjoI9_iZV-dDgQXIXBGKqJM', 'Q0DyLq9TybTiGnJw0MMObr6PqLjJJFTc3N_-i04VK0I',
    'N-SmGMKsrQGVqTMd_SXM1kRL5jW_f5Hhj4pMv3Y3YZc', 'xw_xn5Stgl6V1SjWYQJvdT6y2tu6oKoWH2e-jOX_3YE', 'kOy4CfsE48_Fnf_LR6a2L2fPvU-PLBqETcp1YH0f0N8', '7epvxl6HyAhCnnPfoaSXDN-2A9PLTu676afWaKgOvMg',
    '0IbTWeZBUF0XYmm1Intdm1WL3m3wOkhmVZxcc4N1uk4', 'OBsVy7eJurtld549JJcy5eDn8jfXR6uO6rsOLwxaRTA', 'PjGxuie3dZEcYo6gyrikjpEBANY-IBnkzVfREMo-jZk', 'RvzJmovQtYXwr_3174E47pjc6irLfy-M0IqfkABiJfA',
    'r-hoCbjI-sWmDAG4laOpM0Mmv6rLdmS7pHGAwA9Gofk', '60AiVuoRrpGZA_11hs0qGkLOZI-GTloSRXS-Vw2_oMg', 'xtecWzAydbE1JDJWueuh9vJUQT4tc11Ja0pLSMhZPnA', 'hlRaXPIGWEuisMDqEQVz6DsKBYVjsJcmjE71t6qZ28I',
    '0ZdCQJCOSGhjuLjH-oaIn4tByP9vdq1akt_w_WpvKfs', 'KgTq3xi2qhksRV-UT__erGjOgJkczbDISoyHtt_75G8', 'Er-kwPaz0QsBSWdlelLuy9478S8tRekiJ5BkymwS9lg', 'cb7cw_iYKM3ycryA7OMIW18_G37U-pveOCz8ZpjV66Y',
    'rB6vqfiLm1KX1FEcD68CrSHESXYjgIv_ulAQsmhZDZ0', '9l8AdX6eXzVUhF8hjG06wOaaGl0MFBJn5tZTBu5Tg7k', 'hrnw6k0iHzIuui96YmLggbDAgHsLTKdZnvKvbHZJMvE', 'mtp1lXUYRMaUs5WEVp7tmkTKjbpYJEBxjBxjpxFzS0k',
    'jUYvyKU-ENFyTGdKBrI3Venr_--1KYc0ZAKdJYNxQ1k', '4Zr-qLNDtYyN-SeoMACzChNVurTqXe0wvPj03rdYWoY', 'MPd_DxeyiEkmPk_qeqgBnYfWdkFFWXQucNPVk3k4OSI', '87JTFqqIi287mdrU9QHt3wo9YU4X89siy9INPwBE4RQ',
    'z9cIaTmUzwWD57tDIn4e3g7NsWssNvMJqG0dXMjflpU', 'v0o37GjYgfGHhrQ1DOoAndigcSodxgTpP6oufFszOqE', '80ReX6dmcX7trtp-q3GgDUR_HcXx3FlBK-iAETy3svA', 'W5LZIeF4Z9SEU-SHbB1KppNhs39ZLfzdCIVOADt-zTY',
    'BZg5KxDWyBAyIBnG18teHu9I9GokDfW_9c10_e6nBV8', 'tyly5EP7Q8E8vAjKWrf4-7y53CXxtQTciKYoyK0ICxI', 'ED1FdVuBfiqeVYH-Q8oAwmGQNRL448YF4EAPvzEed6o', 'A9F-SFUZgu4LQx44fblJ0YSnHRmrpLBncmx13BiwZQ8',
    'LbnE-OKP3hgm_itjHYBW4uZAaPYU91lVhgJFdaL82ig', '8wRoIQx1kzgkALfiIPe194mzWbGgFw0HNdivJeLxUqc', 'ZGiEqdm4WyOYBEKr1xAIQCctU_ujr-YWVvI7Tjbzwjg', 'gh8OYlFl6ogYp5U6awGagts-KCcSqG_ngYfIJ-dMBlA',
    'OTHfGFg2BFvDb6qTWKL8VenIm_Qt9lfkc_veThJboOk', 'NHqtkVHPzSkPr37Ggo1fgiUTHqehha03q1NODHOSVvU', 'kMWeKMniethXoI355VLJMhYZAAVslvfdEyiULBO4oQA', 'wmDUbFC1bb-yC0Fd_n5ISFTwDwJ_9325J8_VW7a7nB0',
    'ItPFSqqkUmz0yarFTp1sAN8OzEaOxd0iUVh9XA1JUAQ', 'qikD57RQdEl0KQ2t6SyhooG4ZGOB8OOxBhCKja43rLM', 'fYAns1zSptUS75NvpnITwHQJtj_gAhrgrkRtJZ1uKs8', 'Ea2y1VbpHlO16vuVhyUur-kpTgBnO9BJ4PH0wp5xX84',
    'uA0Tb7HCPH6ezCBURuCajDa0_hao3nA25aWLV476_Vo', '8KRksX6rt02GNVd3yS1g8SELV-gd8DzAzOnJnOhce7s', '_nrUu3mrpF_JtaS24wTUDbT1PB_h39AbCOMisAYXMGY', 'DkRsIdYf-XkkndldJBqLvRjOakfXVJKXEzOzHyWF4O4',
    '_BhVki2SQHgF5I8Z9uIGy2tBogwHssFv-nqqOUlaLKg', 'wryn2Au6Pz6yycCMIDvi6G5pzWXIfikSudUoeEZmJa8', 'c4XumY3s8XrW2lKJChBVoy6jIbjrIvjO-CcD3Cey9u4', '3nZhIpVEfUPF5En2FLx4exeYZoPvxbl66IrSCOO9rfo',
    'r27d5yf7pOvINdMQfd7GgLUEDZ0AKeeCB5PqBwpobM8', 'RbwPIaI6UC4MWC6wkpL6mfEc4FgyEt_WX0ydSMXFsLU', 'jLr3BaR8bn3sJyihTdeXw0AI2c-AgW68ETGbAJ6dOvI', 'lIYs477VyKxKwujCVHrqoXdGGnDYbfkcJ62hU9ckVjI',
    'qmzy8cqHU-xXMFLpoVflAM7FrLRjCE6wXaO1Pr_P9-w', 'ns_NIExBcnhLbPqClrQ7YA2Rgxf5fNNJxP6MqDBLyHE', 'dfZxqwu-mtmUUdXc5lxMXOejasesFOJCUpZS4UgLKs4', 'G15WE32zr6VIAep5JWgv3_0J4RkBDS44QED_KqcaFE4',
    'IzcVrPAI5jo1pA4993cZpYLS5kSsmc8vJpJDqPQTVlQ', 'Izzfue9M71ATpnFq_zZBzVKP349sNhZLVLieIrgQBGw', 'XYPCImPJKFyhG3a5XMgkXRvsaSlccsJrTW5DlWl2quc', 'nMEL-GVOAg8juoT48ZNZyKa-Srg1NIfKw5772E5oFzY',
    'DGSCkJpqg4g2BcBQmS0IdNalrjghETCryuTH_0a6tPg', '7lxG6DeFisgIXSbm7cutv6CkEkFWx06ZYfn18IIN524', '-Q7VBvWjmg4BrRy2ltHCu_LjMYfVw6sb8bid_JGLFQw', 'JxWo9QXzTb47VinChkdu5IaQ3A75W1au7IIv4Jef97Y',
    'clgVI2G8DP5puV3_L_282WD-gut_Z3XMXZJ_4E0bf8w', 'lf9om701jY74JJvL_hCCTKM4XI3xzWUVRktmJyEta5A', 'AJEDBJXWrMkpSqS-WL_oi5Gos2LTFrwAMIMVxf2JgoY', 'Ff_MoxrtO76K366-R6Ud4bXpI7YtUt-9JgZzMEAoO6U',
    'HJL_HdRhiowMTU9Hh5767sE45RKubPpoW-GNlJ2_X4k', 'i6uonqFodIkNzZSWWFRiJX3KudmI3mwXvUkc7s4xedw', 'A7Czxegss2QKFTB9hG_Jqlx2gXvbX26WIGT9qK_lIjA', 'wokVpwMr-X2tDozOuZzStqdjyAiCJNKA72bJfBN52fc',
    '5kGcleesm3PFkMaJjSKsEkFZX78W40IUjsTNNmeI_XM', 'mj1zxiRvz3xFMIu8NLj0nEcQ-OCDhZPDAGFbSURMoc4', 'uNnG32eDpo3bhcDQTSn_YUZsx0q3ryvlmnfbyPh2Ktw', 'AaKRxFEfucnrS6zIrd-IAMVqFATJQWn5O1KxMl3wsYY',
    'oIQ0cU_R_AYjZUJeXY1jZl2djf4dLO7E6qV0xWZknJI', '_EiNwFgaGgmZ2qjsYsQZvICQ3nObhPnOyfYJerdOg9k', 'euthgoSmujX4gXA8P3Lfge9brYkZZgcBcObt2ys7pGU', '1DXYrGMtG18Qc-mTNPPxJvPr5mTeZVxsIcuS1J5IzBQ',
    '7ChNF_wo2MoZy5rle25J0ubuNkFeG4BNJVeJZxLHWjk', 'emzaH0uflSMFqcF8lObNvJxIb1kd41F6eqb5fvXZOfc', 'hYPjX9Qm9p_nOBnrWwq621doC6BgwSLX-_rDmryCNmo', 'GcEjDdAa7WHKGQYNxmQbV9ED9iyL6zoVLlP_h3vEHLg',
    'e6_UozYDPrn8rCSmt7fyVQb0wHGmqqha3yerQQWVQAs', 'S9cE6G6Zae2WPDYwP_Hbb1tsqdWASKa6GiNbVEz7S5Y', 'WU740bhuBDL1pDYO0g7tc8dfezWfWSy95MJKca_Z2G8', 'rJcoMgxlP_XsGpfpl_pKWCG5JCSzbgHRgX_6E47nwvs',
    '47mTJetjvNiFX8GcfDreOMBR76xleTAG3ivfj1mpubQ', 'Aw8Euaumx8x0UsDz78nE1yjuspQgy2uPL_K9eT0c9B8', '2EzYkTxLPi_ZsnjRaE99rAmeOxz2AQGTllme4upHkqA', '3C9qgFJcBcHJmAyUO0jxd4plt7WSbM3R7I0bkwwpuM0',
    'VlqyRLDvcTAA36PJEzmKWivuW5jW-1A7Fs9QwW1D9ME', 'KaMt3neuVy2et9NnTvZfTGPIGdJ4ZE4j6Pfsi6REIRA', '95CCbCaOeuGpQJJaSczJke1ZeBwxssbJ_NJxSbqYw6M', 'mZS6SrFuOdlmjnGXTyBkGREjlxpO_uJPw0IHsewN9VA',
    '21sGRFVa1giU_VK5hhE1TvhfT8ym7DPYgBneMZa-SRA', '-w9MNnwlOEKk7V3m2BdpkYKn9iZlESKDDxOmkVhTfxo', 'ZIFWDsP4p1KMA0spAjD38vqdAsrJKl8HRq588Uoldck', 'qtYgWRMaz315dV_iQTeRvw-eEEONX-y3GHsU5H6dGBE',
    'LbyHIPaYA4x-Yk_9rFiJ_lSVOcLagJhm-Jiyx4dsR00', 'WuMQB5gs8SSZVysO8UP68kzcjsBzIdWs8oIap8sXCg8', 'Ct_Vyuzk5JNr3OAQKoId6aPlQD7KxTywP4Q2R9Nh3Nk', 'jaDalaPucFjS5RYOnzzqP5mAr3LTQ11PufFP6KvIWqQ',
    '2nEIAOGvl-q79aqL9mAj5lyyNlTWEjVjax1giptOB_4', '-NzBo1vuddx4LtuQWMQzjtub65nvhEG2S-2mFaU8CI0', 'm5HyeBziSnlIIKdMgmd4tclLNuSsAmhHAEMUkWWa6S8', 'cd3OHJaAayLdEV-BW9-kJjeClaz4xHEkObjaIHQBwqQ',
    'TRLJJ8KmamozNlapocaIl5uFeqr39F0cJA86OeD2Gpw', '9lnbAMmm2iNOMsJBrWnJOOpBs4RvIBaO2E2od9ny4MA', 'L39NgODtBCMuf__Uf89AHRqijKdWf6GW9Ftt4AG9YNs', '5sWYQI-2xsuHpqvthCgq1pAoDbG3QeuJOfUUj4E6hUA'
  ]);
  const commonKeys = ['kind','score','headline','summary','mascot'];
  const dayKeys = ['day','today','todayAdvice','todayCaution'];
  const weekKeys = ['week','weekDates','weekSummary','weekCaution','weekAdvice'];
  const coupleKeys = ['mascot2','animal1','animal2'];
  function requireValid(valid) {
    if (!valid) throw Error('Invalid shared result');
  }
  function validRange(isoDate, range) {
    const monday = new Date(isoDate + 'T00:00:00Z');
    monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
    const sunday = new Date(monday.getTime() + 6 * 86400000);
    const stamp = date => (date.getUTCMonth() + 1) + '월' + date.getUTCDate() + '일';
    return range.length <= 35 && /^[0-9월일~ ]+$/.test(range) &&
      range.replace(/ /g, '') === stamp(monday) + '~' + stamp(sunday);
  }
  function validateDaily(info) {
    const theme = ids.get(info.headline);
    requireValid(theme < 15 && theme % 3 === 0);
    requireValid(info.summary === info.headline || info.summary === phrases[theme + 1]);
    if (!dayKeys.concat(weekKeys).some(key => key in info)) return; // Early summary-only links
    requireValid(/^\d{4}-\d{2}-\d{2}$/.test(info.day) &&
      new Date(info.day + 'T00:00:00Z').toISOString().slice(0,10) === info.day);
    const caution = 20 + 2 * (theme / 3);
    requireValid(info.today === phrases[theme + 1] && info.todayAdvice === phrases[theme + 2] &&
      (info.todayCaution === phrases[caution] || info.todayCaution === phrases[caution + 1]));
    if (!weekKeys.some(key => key in info)) return;
    const week = ids.get(info.week) - 15;
    requireValid(week >= 0 && week < 5 && info.weekSummary === phrases[week * 3 + 2] &&
      info.weekCaution === phrases[30 + week] && validRange(info.day,info.weekDates));
    // Legacy clients truncated this field to 115 characters.
    requireValid(phrases.slice(35,40).some(advice => info.weekAdvice === advice || info.weekAdvice === advice.slice(0,115)));
  }
  async function read(fragment) {
    requireValid(typeof fragment === 'string' && fragment.length <= 9003);
    const token = toAppToken(fragment);
    requireValid(/^[A-Za-z0-9_-]{10,9000}$/.test(token));
    const bytes = Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')), ch => ch.charCodeAt(0));
    const info = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
    requireValid(info && !Array.isArray(info) && ['personal','couple'].includes(info.kind));
    const couple = info.kind === 'couple';
    const annual = !couple && annualTitles.includes(info.headline);
    const allowed = commonKeys.concat(couple ? coupleKeys : annual ? [] : dayKeys.concat(weekKeys));
    for (const key of Object.keys(info)) {
      requireValid(allowed.includes(key) && (key === 'score'
        ? Number.isInteger(info[key]) && info[key] >= 0 && info[key] <= 100
        : typeof info[key] === 'string' && info[key].length > 0 && info[key].length <= 220));
    }
    for (const key of ['mascot','mascot2']) {
      if (key in info) requireValid(/^(?:[1-9]|1[0-2])$/.test(info[key]));
    }
    if (couple) {
      requireValid(info.headline === '우리의 커플 궁합' && coupleTitles.includes(info.summary) && 'score' in info);
      if ('animal1' in info) requireValid(info.animal1 === animals[Number(info.mascot)-1]);
      if ('animal2' in info) requireValid(info.animal2 === animals[Number(info.mascot2)-1]);
    } else {
      requireValid(!('score' in info) || info.score === 0);
      if (annual) {
        requireValid(typeof info.summary === 'string' && info.summary.length <= 130);
        const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(info.summary));
        const id = btoa(String.fromCharCode(...new Uint8Array(digest))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
        requireValid(annualDigests.has(id));
      } else validateDaily(info);
    }
    // Re-encode parsed fields: duplicate JSON keys or alternative encodings cannot
    // change meaning when a web preview is handed back to the native app.
    const canonical = encode(info);
    requireValid(canonical.length <= 9000);
    return {info, token:canonical};
  }
  window.DalgeulFortuneCard = Object.freeze({webToken, toAppToken, read});
})();
