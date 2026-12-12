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
  // BEGIN generated vocabulary
  const publishedDays = [
    {"scenes":[["구경하던 자리에서 직접 해 볼 차례","남이 하는 걸 보며 속으로만 따라 하던 일에 손이 가요. 막상 해 보면 생각보다 손에 익은 동작이 많을 거예요."],["접어 둔 꿈에 어울리는 크기","한때는 엄두가 안 나서 접어 둔 꿈이 문득 떠오를 수 있어요. 지금 내 생활에 꼭 맞는 크기로 그려지기 시작해요."],["늘 지나던 골목에 궁금한 곳이 생겨요","무심코 오가던 골목에서 낯선 간판에 눈길이 갈 수 있어요. 문 너머로 들려오는 소리에 발걸음이 절로 느려지겠어요."],["서툰 솜씨에 담긴 내 취향","본보기와 영 딴판으로 나온 결과가 묘하게 마음에 들어요. 어설프다고 생각한 부분에 내 취향이 가장 잘 드러나거든요."],["함께 배울 사람이 가까이에","혼자 배우려니 막막했던 일에 뜻밖의 짝이 생길 수 있어요. 가까운 사람도 같은 대목에서 헤매고 있었을지 몰라요."],["빈칸에 내 이름을 적는 마음","참가할 사람을 찾는 글 앞에서 평소보다 마음이 빨리 움직여요. 낯선 자리에 있는 내 모습이 제법 자연스럽게 그려져요."],["잊은 줄 알았던 손의 기억","묵혀 둔 도구를 꺼냈을 때 손이 먼저 움직이는 기분을 느낄 수 있어요. 그만둔 줄 알았던 취미에 다시 정이 붙겠어요."],["불편한 구석에서 싹트는 아이디어","다들 원래 그렇다며 넘긴 불편이 유독 마음에 걸려요. 그걸 가만히 들여다보다가 재미있는 방법을 떠올릴 수 있어요."],["장난삼아 꺼낸 얘기가 제법 그럴듯해요","웃자고 꺼낸 말에 누군가 진지하게 귀를 기울여 줄 수 있어요. 신이 나서 설명하다 보면 내 마음도 덩달아 커져요."],["발길이 뜸했던 곳에서 찾은 재미","한동안 멀리했던 곳이 새삼 반갑게 느껴져요. 그곳에 드나들던 나를 떠올리며 다시 해 보고 싶은 게 생길 수 있어요."],["어깨너머로 배운 게 빛을 봐요","곁에서 보고 들은 걸 내 방식대로 써 볼 기회가 엿보여요. 무심코 눈여겨본 작은 요령이 의외로 큰 몫을 해요."],["낯선 취향에 열리는 귀","평소라면 건너뛸 노래가 귓가에 맴돌 수 있어요. 좋아하는 것들의 목록에 뜻밖의 이름이 들어올 자리가 생겨요."],["질문이 꼬리를 무는 즐거움","가벼운 호기심으로 찾아본 이야기에 푹 빠지기 쉬워요. 어렵게만 보이던 분야에도 내가 좋아할 만한 구석이 꽤 있어요."],["자꾸 틀리던 대목을 넘어서","번번이 같은 데서 막히던 일에 감이 올 듯해요. 힘을 조금 빼니 애써도 안 되던 동작이 훨씬 부드럽게 이어져요."],["남의 부탁으로 발견한 내 재주","그런 걸 왜 나한테 묻나 싶은 부탁에 귀가 솔깃해져요. 내겐 너무 쉬워서 재주인 줄도 몰랐던 일일 수 있거든요."],["계획이 비켜 간 자리에 새 경험이","마음먹은 대로 흘러가지 않아 슬쩍 김이 샐 수 있어요. 대신 어쩌다 해 본 일이 두고두고 또 하고 싶을 만큼 재미있겠어요."],["뜻밖에 입에 맞는 엉뚱한 조합","늘 먹던 음식에 색다른 재료를 곁들여 보고 싶어져요. 고개를 갸웃하며 맛본 음식이 자꾸 생각날 만큼 입에 맞을 수 있어요."],["따로 놀던 관심사가 만나는 지점","전혀 상관없어 보였던 취미들이 뜻밖의 지점에서 이어져요. 이쪽에서 익힌 감각을 저쪽에서도 써 볼 만하겠어요."],["내가 만든 걸 내보이고 싶은 설렘","혼자 보려고 만든 걸 누군가에게 슬쩍 보여 주고 싶어져요. 어떤 대목에서 웃어 줄지 상상만 해도 벌써 입꼬리가 올라가요."],["초대장을 건네는 쪽이 되는 설렘","누가 불러 주면 좋겠다 싶었던 자리를 내가 만들어 보고 싶어져요. 떠올리는 얼굴마다 곁에 모인 모습이 잘 어울려요."]],"advice":["악기를 처음 배운다면 좋아하는 노래의 첫 소절을 천천히 연주해 봐요.","늘 지나치던 동네 책방에 들러 주인이 추천한 책의 첫 장을 읽어 봐요.","새 공책 첫 장에 지금 눈앞에 있는 걸 그려 보세요.","집에 있는 채소 한 가지로 평소와 다른 반찬을 만들어 보면 어때요?","새로 배운 외국어 표현에 내 이름이나 동네 이름을 넣어 말해 보세요.","한동안 덮어 둔 소설은 기억에 남는 장면부터 다시 읽어도 좋아요.","관심 가는 모임이 있다면 처음 온 사람은 보통 뭘 하는지 물어보세요.","산책길에 눈길을 끄는 나무를 찍어 두고 다음에 지날 때 잎이 어떻게 달라졌는지 살펴봐요.","친구의 취미가 부러웠다면 어쩌다 시작했는지 물어봐요.","낯선 동네를 둘러보고 싶다면 지도에서 마음에 드는 골목 하나를 골라 걸어 봐요.","내 글을 써 보고 싶다면 오늘 들은 말 가운데 오래 기억하고 싶은 한마디로 시작해 보세요.","오래 쉬었던 취미를 다시 꺼낼 땐 예전에 가장 재미있던 부분부터 손대도 괜찮아요.","평소 다른 사람에게 맡기던 일에서 직접 배워 보고 싶은 대목을 골라 보세요.","사진을 찍을 때 익숙한 풍경을 아이 눈높이에서도 한 번 담아 보세요.","요즘 자꾸 검색하는 주제가 있다면 도서관에서 관련 책 두 권의 목차를 펼쳐 봐요.","아침에 책 읽는 습관을 들이고 싶다면 늘 커피를 마시는 자리에 책을 펴 두세요.","혼자 가 보고 싶었던 전시가 있다면 가장 궁금한 작품 하나를 먼저 찾아봐요.","처음 만든 음식은 한입 맛보고 다음에 바꿔 보고 싶은 점을 조리법 옆에 적어 두세요.","어릴 때 즐겨 하던 놀이를 떠올려 지금도 재미있을지 직접 해 보면 어때요?","무언가를 처음 해 본 날에는 서툰 와중에도 뜻대로 된 순간을 한 줄 남겨 보세요."],"avoid":["첫 시도에 실력 단정하기","취미 장비부터 한꺼번에 갖추기","첫날부터 매일 하겠다고 약속하기","기초를 모르는 채 아는 척하기","남의 완성작과 내 첫 작품 견주기","시작할 날짜를 계속 뒤로 미루기","실수한 부분까지 매번 처음부터 다시 하기","하는 법만 찾아보고 시도는 미루기","처음부터 남의 속도에 맞추기","낯선 자리에서 억지로 눈에 띄려 하기","한 번 쉬었다고 아예 포기하기","새로운 방법을 여러 개 한꺼번에 섞기","어렵다는 후기만 보고 물러서기","배운 내용을 그대로 외우려 애쓰기","재미를 느끼기도 전에 목표 높이기"]},
    {"scenes":[["안부를 묻기 좋은 핑계","우연히 본 사진에 반가운 얼굴이 떠오를 수 있어요. 뜸해진 사이에도 같이 웃던 얘기라면 어렵지 않게 말문이 열려요."],["내 말끝을 기다려 주는 사람","평소라면 웃고 넘겼을 속마음이 슬며시 고개를 내밀어요. 말이 더뎌도 가만히 기다려 주는 사람 앞에선 용기가 나요."],["농담 속에 살짝 내비친 진심","가볍게 주고받던 농담에 서로 바라던 게 묻어날 수 있어요. 웃음이 잦아들어도 마음에 남는 말이 있겠어요."],["짧은 답장 뒤에 숨은 사정","무뚝뚝한 답장에 괜히 마음이 쓰일 수 있어요. 상대의 사정을 듣고 나면 서운하던 말투도 조금 다르게 읽힐 거예요."],["칭찬을 건넨 내 쪽까지 따뜻해져요","누군가의 수고가 유난히 눈에 잘 들어와요. 알아봐 줘서 기쁘다는 표정을 보면 말하길 잘했다 싶겠어요."],["어색한 사이를 잇는 뜻밖의 취향","마땅히 할 말이 없던 사람과 좋아하는 게 겹칠 수 있어요. 반듯하던 말투에 금세 장난기가 돌 만큼 반가운 발견이에요."],["내 얘기를 기억해 준 반가움","스치듯 꺼냈던 얘기를 누군가 기억하고 있을지 몰라요. 그걸 아직 기억하느냐고 되묻는 목소리에 절로 웃음이 실려요."],["괜찮다는 말 다음에 오는 속얘기","괜찮다고 대답하고도 왠지 얘기를 더 하고 싶어져요. 마음에 걸린 대목을 털어놓을 만큼 상대가 편하게 느껴지나 봐요."],["서로 다르게 간직한 추억","같이 겪은 일인데도 각자 생생하게 기억하는 장면이 달라요. 상대의 기억 속에 담긴 내 모습이 꽤 사랑스러울 수 있어요."],["글로 쓰니 비로소 보이는 마음","입으로 꺼내기엔 자꾸 엉키던 말이 글로는 술술 풀려요. 쓰다 보니 정작 하고 싶었던 얘기는 맨 끝에 있을지도 몰라요."],["다툰 뒤에도 남아 있는 다정함","서먹해진 사이에 익숙한 배려가 슬쩍 비칠 수 있어요. 아직 풀어야 할 얘기가 있어도 말을 걸 마음은 한결 가벼워져요."],["말수가 적던 사람의 뜻밖의 유머","늘 듣는 쪽이던 사람이 툭 던진 말에 웃음이 터질 수 있어요. 조심스레 대하던 사이에 장난을 주고받을 틈이 생겨요."],["고맙다는 말에 담길 작은 장면","내가 민망할까 봐 짐짓 모른 척 도와주던 얼굴이 떠오를 수 있어요. 그때 못다 한 고맙다는 말이 입가에 맴돌아요."],["말을 고르는 침묵도 편안해요","대화가 중간에 뚝 끊겨도 어색하지 않은 순간이 찾아와요. 애써 빈틈을 메우지 않아도 좋은 사이가 새삼 귀하게 느껴져요."],["부르는 이름에 묻어나는 친근함","조금 어렵게 느껴지던 사람이 내 이름을 부르는 어감이 퍽 다정하게 들려요. 나도 모르게 대답이 살가워질 수 있어요."],["다른 의견 덕에 깊어지는 이야기","내 생각과 영 다른 대답이 돌아와도 이상하게 더 듣고 싶어져요. 결론에 가려져 있던 서로의 사정이 궁금해지거든요."],["나만 그런 줄 알았던 마음","차마 꺼내지 못한 고민을 누군가 먼저 말해 줄 수 있어요. 나도 그렇다는 짧은 대답에 서로의 긴장이 사르르 풀려요."],["목소리로 들으니 풀리는 오해","글로 주고받을 땐 어딘가 날이 서 있던 말도 목소리로 들으면 꽤 부드러워요. 익숙한 웃음소리에 마음이 놓일 수 있어요."],["툭 건넨 권유에 담긴 환대","‘같이 갈래요?’ 하는 가벼운 물음이 유난히 반갑게 들릴 수 있어요. 그 자리에 나를 떠올려 줬다는 게 기쁜 거예요."],["듣고 싶던 말이 내 입에서 먼저","누가 내게 해 줬으면 하던 말을 오히려 내가 건네게 될지 몰라요. 말하고 나서야 나도 그 위로가 필요했구나 싶어져요."]],"advice":["고맙다는 말에 상대가 해 준 일 덕분에 무엇이 한결 수월해졌는지 덧붙여 보세요.","오랜만에 안부를 묻고 싶다면 둘이 자주 가던 가게 이야기를 꺼내 봐요.","함께 먹을 메뉴를 고를 때는 내가 당기는 음식도 한 가지 먼저 말해 보세요.","친구가 준비하던 일이 요즘 어떻게 돼 가는지 물어봐요.","부탁을 건넬 때는 언제까지 어떤 도움이 필요한지 한 문장에 담아 보세요.","함께 일한 사람에게 건네는 칭찬에는 옆에서 직접 본 장면을 넣어 봐요.","반가운 소식을 들었다면 상대가 그 순간을 어떻게 보냈는지 물어보세요.","서운했던 일을 이야기할 땐 다음번에 바라는 모습까지 말해 주면 좋아요.","가까운 사람과 걷다가 요즘 집에 돌아오면 제일 먼저 뭘 하는지 서로 이야기해 봐요.","말로 꺼내기 쑥스러운 마음은 간식 봉투에 짧은 손글씨로 남겨 보세요.","여럿이 만날 약속을 잡는다면 멀리서 오는 사람에게 편한 장소를 먼저 물어봐요.","뜻이 다르게 전해진 것 같다면 상대가 어떻게 들었는지 차분히 물어보세요.","오늘 가장 많이 웃었던 순간을 떠올려 함께 웃고 싶은 사람에게 들려주세요.","가족이 즐겨 만드는 요리가 있다면 누구에게 배운 조리법인지 물어보면 어때요?","반가운 사람과 통화를 마칠 땐 목소리를 들어서 좋았다고 말해 주세요.","마음에 드는 노래를 보낼 때는 어느 대목에서 그 사람이 떠올랐는지 적어 봐요.","사과할 일이 있다면 내가 한 행동과 그로 인해 상대가 겪은 불편을 구체적으로 말해 보세요.","평소 인사만 나누던 이웃과 마주치면 동네에서 좋아하는 산책길을 물어봐도 좋아요.","서로 의견이 갈릴 땐 상대의 생각 중 내가 고개를 끄덕인 부분부터 말해 보세요.","대화를 나누다 좋은 질문을 받았다면 어떤 점을 새롭게 생각하게 됐는지 들려주세요."],"avoid":["짧은 답장에 숨은 뜻 단정하기","고민을 듣자마자 해결책부터 내놓기","농담으로 돌려서 불만 전하기","여럿 앞에서 다른 사람의 실수 지적하기","대답을 기다리다 질문을 잇달아 보내기","다른 사람의 반가운 소식 먼저 퍼뜨리기","상대가 말하는 도중에 결론 대신 내리기","한 번의 일에 늘 그렇다고 말하기","바쁜 사람에게 긴 통화부터 걸기","모임에서 아는 사람끼리만 웃고 떠들기","미안하다는 말 뒤에 바로 변명 붙이기","거절할 때 지키기 힘든 약속 덧붙이기","속상한 마음을 단체 대화방에 쏟아내기","내 경험으로 다른 사람의 기분 짐작하기","문자 한 통에 여러 부탁 뒤섞기"]},
    {"scenes":[["찾던 물건 옆에 있던 반가운 흔적","잃어버린 줄 알았던 물건을 찾다가 엉뚱한 추억과 마주칠 수 있어요. 서랍 정리가 제법 즐거운 일이 되겠어요."],["낙서 같던 메모들이 한데 모여요","여기저기 끼적여 둔 말들이 묘하게 앞뒤가 맞아떨어져요. 머릿속에만 있던 생각이 남에게도 보여 줄 만한 모양을 갖춰 가요."],["애쓴 흔적이 남의 눈에도 보여요","아무도 모를 줄 알았던 수고를 콕 집어 알아주는 사람이 있을 수 있어요. 그동안 들인 정성이 새삼 뿌듯해져요."],["돌려주고 나면 가벼워질 마음","빌린 채로 둔 물건처럼 볼 때마다 살짝 신경 쓰이던 일을 매듭지을 기회가 보여요. 그 핑계로 반가운 안부도 오가겠어요."],["끝을 맺어 줄 마지막 문장","무슨 말로 마무리할지 몰라 덮어 둔 이야기에 어울리는 표현이 떠올라요. 힘주지 않고 쓴 말이 의외로 오래 남겠어요."],["사진첩에서 발견한 작은 변화","비슷해 보여서 그냥 넘기던 사진들 사이로 달라진 점이 눈에 띄어요. 제자리걸음 같던 일도 꽤 멀리 와 있을 수 있어요."],["딱 맞는 자리를 찾은 물건","어디에 둬도 어색하던 물건이 꼭 맞는 자리를 찾듯, 자꾸 걸리던 문제가 의외로 쉽게 풀릴 기미가 보여요."],["대답을 기다리며 정리된 속마음","답이 오면 무슨 얘기부터 해야 할지 막연하던 마음이 차분해져요. 기다리는 동안 내 생각도 제법 또렷해졌나 봐요."],["함께 만든 결과에 남은 각자의 손길","여럿이 나눠 맡은 일이 제 모습을 드러낼수록 누구 손을 거쳤는지 눈에 보여요. 함께하길 잘했다는 마음이 들겠어요."],["덜어 내고 나니 또렷해진 매력","공들여 보탠 부분을 살짝 걷어 내니 처음 반했던 매력이 살아나요. 이쯤이면 됐다 싶은 기분 좋은 순간이 가까워요."],["다 쓴 노트를 덮을 때의 뿌듯함","해 놓고도 대수롭지 않게 넘긴 일들이 제법 쌓였어요. 지나온 자취를 돌아보면 꾸준했던 나를 칭찬하고 싶어질 거예요."],["미뤄 둔 수선이 살려 낸 애착","단추가 떨어져 손이 안 가던 옷처럼, 조금만 손보면 다시 아껴 줄 만한 것이 눈에 들어올 수 있어요."],["헷갈리던 약속의 윤곽이 잡혀요","오가는 얘기가 많아 뭐가 정해졌는지 헷갈리던 참이라면 반가운 흐름이에요. 서로 맞춰 볼 부분이 의외로 얼마 안 남았어요."],["작은 수고가 누군가의 수고를 덜어요","혹시 몰라 남겨 둔 기록이 다른 사람의 막막함을 덜어 줄 수 있어요. 꼼꼼히 챙겨 둔 보람을 이런 데서 느끼겠어요."],["익숙해진 솜씨를 알아보는 순간","예전엔 설명을 들여다보며 겨우 하던 일을 어느새 남에게 알려 줄 만큼 익혔어요. 가르쳐 주다 내가 더 놀랄 수 있어요."],["흩어진 조각을 모아 주는 단서","서로 앞뒤가 안 맞던 이야기 사이에 빠진 사정이 보일 수 있어요. 어쩐지 이상하다 싶던 대목까지 자연스레 이해가 가요."],["오래 쥐고 있던 역할을 내려놓을 때","나 없이는 안 돌아갈 것 같던 일이 제법 자리를 잡아 가요. 손을 떼려니 섭섭하면서도 속으로는 퍽 든든하겠어요."],["마지막까지 남은 건 의외로 간단해요","손댈 곳이 수두룩해 보이던 일도 찬찬히 살피면 이미 끝난 부분이 많아요. 어깨에 잔뜩 들어간 힘이 조금 빠지겠어요."],["쓸모를 다한 물건과 기분 좋은 작별","아까워서 품고 있던 물건을 반겨 줄 사람이 떠오를 수 있어요. 잘 쓰이는 모습을 상상하니 보내는 마음도 가뿐해져요."],["내 손을 떠난 뒤에 닿는 소식","마무리하고 한동안 잊고 지낸 일이 누군가의 이야기 속에 다시 등장할 수 있어요. 내 수고가 어디에 닿았는지 알게 되는 기쁨이 있어요."]],"advice":["가방 안에서 매번 손으로 더듬어 찾는 물건에 전용 주머니를 하나 내주세요.","휴대폰에 쌓인 사진 중 가장 마음에 드는 한 장에 그날의 사연을 짧게 남겨 봐요.","다 읽은 책에서 오래 간직하고 싶은 문장을 골라 쪽수와 함께 적어 두세요.","옷장 속에서 단추가 떨어져 못 입던 옷 한 벌을 꺼내 손봐 주면 어때요?","냉장고 문을 열면 바로 보이는 자리에 먼저 먹을 반찬을 모아 두세요.","함께 끝낸 일이라면 완성된 모습을 찍어 힘을 보탠 사람들과 나눠 봐요.","안내 문자를 자꾸 뒤적이게 된다면 날짜와 장소를 달력에 옮겨 두세요.","현관을 나설 때 자꾸 두고 가는 물건은 열쇠와 나란히 놓아 보세요.","쓰다 만 편지가 있다면 지금 가장 전하고 싶은 안부 한 줄로 끝을 맺어 봐요.","빌린 물건이 있다면 돌려줄 사람을 만나는 날에 맞춰 가방에 챙겨 두세요.","이번에 잘 풀린 일에서 다음번에도 그대로 해 보고 싶은 순서를 기록해 보세요.","서랍 한쪽에 엉킨 충전선을 풀고 각 선에 어느 기기용인지 작은 표시를 붙여 봐요.","한동안 공들인 일이라면 처음 남긴 기록과 지금 모습을 나란히 펼쳐 보세요.","매일 쓰는 밥그릇은 찬장 맨 앞에 놓아 보세요.","함께 정한 약속은 마지막에 바뀐 내용까지 담아 한 번에 읽을 수 있게 남겨 주세요.","계절이 지나 넣어 둘 옷은 주머니 속까지 한번 살펴보고 개어 두세요.","바탕 화면에 둔 작업 파일은 나중에 떠올릴 만한 이름을 붙여 제자리에 옮겨 봐요.","쓰고 남은 재료로 만들 수 있는 다음 한 끼를 생각해 냉장고에 쪽지를 붙여 보세요.","여행에서 가져온 작은 기념품 하나를 골라 자주 눈길이 닿는 곳에 놓아 봐요.","하루를 마칠 때 눈에 잘 띄지 않아도 내 손으로 끝낸 일을 하나 꼽아 주세요."],"avoid":["정리할 물건을 한꺼번에 다 꺼내기","이름이 비슷한 파일을 바로 지우기","함께 쓰는 물건을 혼자 옮겨 놓기","마무리 직전에 새 일까지 벌이기","완성본을 보낼 때 첨부 확인 생략하기","수납함부터 크기별로 사 두기","겉만 닦고 물기 있는 채로 보관하기","추억이 담긴 물건을 서둘러 처분하기","작은 오탈자에 매달려 중요한 내용 놓치기","끝난 일의 아쉬운 점만 곱씹기","결정 사항을 여러 대화방에 흩어 놓기","나중에 읽을 글을 제목 없이 저장하기","정리를 마치고 도구를 그대로 두기","서로 다른 부품을 한 봉투에 섞어 두기","끝낸 일을 알리지 않고 넘어가기"]},
    {"scenes":[["아무거나 좋다던 마음이 고른 것","아무거나 괜찮다고 생각했는데 막상 남이 고른 걸 보니 아쉬움이 스쳐요. 그제야 내가 뭘 원했는지 또렷해질 수 있어요."],["좋은 제안 앞에서 망설이는 까닭","듣기만 해도 근사한 제안인데 선뜻 대답이 안 나올 수 있어요. 그 일을 맡은 내 생활을 그려 보면 이유가 짚일 거예요."],["유난히 자주 손이 가는 쪽","아껴 둔 물건보다 닳도록 쓴 물건에 내 취향이 잘 묻어나요. 새로 고를 때도 손이 기억하는 편안함이 꽤 큰 기준이 돼요."],["빈자리를 그대로 두고 싶은 마음","약속이 비었다고 하니 기다렸다는 듯 다른 제안이 들어올 수도 있어요. 반가움 사이로 혼자 있고 싶은 마음도 살짝 비쳐요."],["친한 사이에도 지키고 싶은 선","가까운 사람의 부탁이라 흔쾌히 들어주고 싶은데 유독 걸리는 부분이 있어요. 어디까지라면 기쁠지도 함께 떠오르겠어요."],["익숙한 길을 다시 고르는 이유","새로운 길이 눈앞에 열려도 발길은 익숙한 쪽으로 향할 수 있어요. 늘 지나다니며 좋아하게 된 풍경이 생각보다 많거든요."],["마음이 바뀌어도 남는 약속","처음 얘기할 때와 사정이 달라져 난감할 수 있어요. 꼭 지키고 싶은 부분을 짚어 보니 방법은 꽤 여러 가지예요."],["부러운 건 여행지보다 자유로운 발걸음","누군가의 여행 얘기에 마음이 살짝 술렁일 수 있어요. 가만 보니 어디든 마음 내킬 때 떠날 수 있다는 게 제일 부럽겠어요."],["골라 놓고 자꾸 돌아보는 쪽","이걸로 하겠다 마음먹고도 자꾸 다른 쪽에 눈이 가요. 미처 따져 보지 못한 매력이 거기 숨어 있을지도 몰라요."],["여럿의 추천 끝에 들리는 내 목소리","주변에서 저마다 좋은 이유를 들려줄수록 오히려 내 생각이 선명해져요. 유독 고개가 끄덕여지는 말에 마음이 담겨 있어요."],["같이 갈 사람에 따라 달라지는 목적지","꼭 가 보고 싶었던 곳도 누구와 함께하느냐에 따라 다르게 그려져요. 장소를 고르던 마음이 어느새 사람에게 가 있어요."],["선물을 고르다 떠오른 표정","근사한 선물을 앞에 두고도 상대가 지나가듯 갖고 싶다던 물건이 자꾸 떠올라요. 의외로 고르기 쉬운 문제일 수 있어요."],["아까운 마음이 붙잡고 있던 일","들인 품을 생각하면 그만두기 아쉬운 일이 떠오를 수 있어요. 새로 시작해도 이걸 고를까 생각하니 답이 어렴풋이 보여요."],["보기 좋은 것과 살기 좋은 것 사이","멋진 공간을 보면 내가 그 안에서 어떻게 지낼지부터 그려져요. 문이 열리는 방향 같은 작은 차이에 마음이 기울 수 있어요."],["굳이 설명하지 않아도 좋은 취향","다들 좋다는데 유독 내 마음만 잠잠할 수 있어요. 이유를 찾아 헤매다 보면 그저 다른 게 더 좋다는 생각에 웃음이 나요."],["고민 끝에 남은 질문은 의외로 소박해요","복잡하게 얽혀 있던 고민이 ‘이걸 하면서도 잘 쉴 수 있을까?’ 하는 물음으로 좁혀져요. 내가 지키고 싶은 게 분명해져요."],["정해진 순서를 바꾸고 싶은 순간","늘 하던 대로 가면 내 차례가 자꾸 뒤로 밀리는 게 눈에 들어와요. 이번엔 내가 바라는 걸 앞에 놓고 싶어질 수 있어요."],["말없이 맞추던 속도가 달라져요","누군가의 보폭에 맞춰 걷다 보니 내가 꽤 무리하고 있었다는 생각이 들어요. 함께 가기 편한 속도를 새로 찾을 수 있겠어요."],["좋아하는 마음과 잘하는 일 사이","익숙해서 금세 해낼 일과 서툴러도 자꾸 생각나는 일이 나란히 눈에 들어와요. 어느 쪽 얘기를 할 때 더 신이 나는지 느껴져요."],["결정을 미뤄 둔 사이 달라진 것","쉽게 고르지 못해 그대로 둔 일에 새로운 사정이 보태질 수 있어요. 망설이던 이유가 더는 중요하지 않게 느껴질지도 몰라요."]],"advice":["두 약속 사이에서 고민된다면 어느 쪽이 날짜를 다시 잡기 어려운지 살펴보세요.","물건을 고를 때는 집에 가져와 어디에 두고 언제 꺼내 쓸지 그려 봐요.","부탁을 받으면 내 일정에서 무엇을 옮겨야 시간을 낼 수 있는지 먼저 짚어 보세요.","가고 싶은 곳이 여러 군데라면 집으로 돌아오는 길까지 지도에서 확인해 봐요.","다음에 읽을 책이 고민될 땐 아무 쪽이나 펼쳐 한 문단 더 읽고 싶은 책을 골라 보세요.","주말 계획을 세울 때 이번 주에 유난히 그리웠던 시간을 먼저 달력에 넣어 주세요.","함께 떠날 여행이라면 각자 꼭 하고 싶은 일을 하나씩 말한 뒤 동선을 짜 봐요.","새 모임에 들기 전에는 모이는 요일이 평소 내 생활과 잘 맞는지 살펴보세요.","여러 의견을 듣고 마음이 복잡해졌다면 처음에 내가 원했던 게 무엇인지 적어 봐요.","매일 쓸 가방은 지퍼를 한 손으로도 열 수 있는지 살펴봐요.","어느 일부터 손댈지 고민일 때는 내 대답을 기다리는 사람이 있는지 살펴봐요.","메뉴가 고민될 땐 따끈한 국물과 바삭한 튀김 중 어느 쪽이 더 당기는지 생각해 봐요.","누군가에게 일을 부탁할 땐 꼭 지켜야 할 조건과 맡겨도 될 부분을 구분해 주세요.","마음에 드는 강좌가 여럿이라면 마지막 수업 때 직접 해 보고 싶은 일을 떠올려 봐요.","거절하기 어려운 제안이라면 어디까지 기꺼이 도울 수 있는지 먼저 말해 보세요.","계획을 바꿀까 망설여진다면 처음 정했을 때와 달라진 사정을 하나씩 짚어 봐요.","두 가지 방법이 다 괜찮아 보일 땐 나중에 고치기 쉬운 쪽을 먼저 시험해 보세요.","약속 장소를 고를 때는 일행이 편히 이야기할 수 있을 만큼 조용한지도 알아봐요.","필요한 조언을 구할 땐 비슷한 선택을 해 본 사람에게 뜻밖에 불편했던 점을 물어보세요.","오늘 일정에서 한 가지를 덜어 낸다면 어떤 시간을 지키고 싶은지 생각해 봐요."],"avoid":["답을 재촉받아 덜컥 승낙하기","후기 개수만 보고 장소 고르기","할인 문구에 끌려 필요 없는 물건 담기","이동 시간을 빼고 약속 잡기","여럿이 고른 쪽에 무조건 맞추기","작은 차이까지 끝없이 비교하기","처음 들은 조건만 믿고 예약하기","이미 들인 시간이 아까워 억지로 계속하기","부탁의 범위를 모른 채 맡겠다고 하기","선물에 내 취향만 담기","후보마다 다른 기준 들이대기","분위기에 휩쓸려 장기 과정 신청하기","변경된 계획을 혼자만 알고 있기","좋은 점만 보고 관리할 일 잊기","모든 선택을 오늘 안에 끝내려 하기"]},
    {"scenes":[["익숙한 냄새가 불러오는 안도감","어디선가 맡아 본 비누 향이나 밥 냄새에 마음이 사르르 놓일 수 있어요. 편히 지내던 곳의 공기까지 떠오를 만큼 반가워요."],["조용히 나란히 앉아 있는 위로","각자 딴짓을 하면서도 같은 공간에 있다는 게 참 든든하게 느껴져요. 애써 말을 붙이지 않아도 마음이 통하는 사이가 떠올라요."],["바깥옷을 벗듯 가벼워지는 마음","밖에서는 아무렇지 않게 해내던 일도 편한 곳에 돌아오면 제법 애썼구나 싶어요. 익숙한 자리에 몸을 기대고 싶어져요."],["결말을 다 아는 이야기의 힘","새로운 이야기보다 대사까지 외울 만큼 좋아했던 작품에 끌릴 수 있어요. 곧 웃을 장면이 나온다는 걸 아는 기분이 참 좋아요."],["기다리는 틈에 찾아온 뜻밖의 여유","기다릴 일이 생기면 지루할 줄 알았는데 오히려 숨이 트여요. 잠깐이나마 아무것도 정하지 않아도 되는 틈이 반갑겠어요."],["내 몫으로 남겨 둔 간식","누군가 맛있는 걸 먹다 내 생각을 했다는 게 유난히 고맙게 느껴져요. 내 몫으로 따로 덜어 둔 간식에 마음이 찡할 수 있어요."],["손을 움직이는 사이 잦아드는 생각","수건을 개거나 과일 껍질을 벗기듯 손에 익은 동작이 유난히 편안해요. 손끝에 정신이 팔린 사이 복잡한 생각도 잠잠해져요."],["웃고 나니 조금 작아진 걱정","생각만 해도 난감하던 일을 누군가에게 들려주다 나도 모르게 웃음이 날 수 있어요. 겪을 땐 몰랐던 우스운 구석이 보여요."],["조금 멀리 돌아가고 싶은 길","금방 닿을 곳인데도 천천히 둘러 가고 싶은 마음이 들어요. 걸음을 늦춰야 보이는 작은 가게며 담장 너머 풍경이 정겨워요."],["내가 좋아하던 소리가 다시 들려요","바쁘게 오갈 땐 귀에 들어오지도 않던 소리에 문득 마음이 머물러요. 찻잔을 내려놓는 소리조차 유난히 맑게 들릴 수 있어요."],["말끔한 이불 속으로 파고들고 싶을 때","보송한 천이 살에 닿는 감촉처럼 아주 사소한 게 기분을 바꿔 줄 수 있어요. 익숙한 물건이 주는 호사가 꽤 크게 다가와요."],["반가운 취소 소식에 피식 나는 웃음","기대했던 약속이 틀어졌는데 서운함보다 홀가분함이 앞설 수 있어요. 나도 모르는 새 쉴 틈을 꽤 기다렸나 봐요."],["누가 보지 않아도 즐거운 일","잘하는지 못하는지 아무도 신경 쓰지 않는 일이 유독 당겨요. 혼자 흥얼거리는 노래처럼 내 귀에만 즐거워도 그만인 거예요."],["마음껏 투정해도 좋은 품","철없이 들릴까 봐 꾹 참았던 말이 편한 사람 앞에서 불쑥 나올 수 있어요. 그럴 만했다는 대답에 괜스레 울컥하겠어요."],["수고를 덜어 주는 익숙한 단골집","취향을 구구절절 설명할 필요가 없는 곳에 마음이 가요. 늘 먹던 걸로 드리냐는 인사만으로도 환대받는 기분이 들 수 있어요."],["별일 없는 풍경을 오래 보는 즐거움","창밖을 오가는 사람이나 느긋하게 걷는 동물에게 자꾸 시선이 가요. 별다른 사건이 없어도 가만히 바라보는 재미가 쏠쏠해요."],["잠시 내려놓아도 이어지는 사이","연락이 뜸해져서 마음 한구석에 걸리던 사람이 있을 수 있어요. 막상 얘기를 나누면 익숙한 말투에 그간의 공백이 무색해져요."],["반듯하게 굴지 않아도 되는 자리","쉴 새 없이 주위 반응을 살피다가도 유독 긴장이 스르르 풀리는 자리가 있어요. 말이 좀 엉켜도 그냥 웃고 말 수 있겠어요."],["서운함이 지나간 자리에 남은 다정함","못내 섭섭했던 일을 떠올려도 마음이 전처럼 크게 출렁이지 않을 수 있어요. 그 와중에 나를 챙겨 준 얼굴이 선명해져요."],["작은 기쁨을 아껴 두지 않는 마음","특별한 일이 있어야 꺼내려던 예쁜 그릇에 평범한 간식을 담고 싶어져요. 그런 소소한 사치가 꽤 잘 어울리는 흐름이에요."]],"advice":["집에 돌아오면 외출복부터 편한 옷으로 갈아입고 잠시 등을 기대고 앉아 봐요.","좋아하는 노래를 한 곡 골라 이번에는 목소리 뒤로 흐르는 악기 소리에 귀 기울여 보세요.","점심을 먹고 나면 잠깐 하늘이 보이는 곳에 앉아 봐요.","할 일이 자꾸 떠오르는 저녁엔 내일 기억할 것만 종이에 적고 수첩을 덮어 두세요.","오래된 사진을 넘겨 보며 그날 들렸던 소리나 풍겼던 냄새를 떠올려 보면 어때요?","바쁜 날에도 좋아하는 찻잔을 꺼내 첫 모금의 온기와 향을 천천히 느껴 봐요.","쉬는 날 아침엔 눈뜨자마자 무엇을 하고 싶은지 스스로에게 물어보세요.","늘 걷는 길에서 잠깐 걸음을 늦추고 계절이 바뀐 흔적을 하나 찾아보세요.","편한 사람과 마주 앉아 특별한 이야깃거리 없이 각자 책을 읽어 봐도 좋아요.","저녁 식사를 마친 뒤 방 안의 조명을 눈이 편한 밝기로 맞춰 보세요.","다음 약속까지 시간이 남는다면 근처 공원 벤치에 앉아 오가는 풍경을 구경해 봐요.","혼자 있는 시간이 필요할 때는 가까운 사람에게 언제쯤 다시 연락할지 알려 주세요.","오늘 하루 애쓴 나에게 친한 친구라면 무슨 말을 건넸을지 한 줄 적어 보세요.","아껴 둔 간식이 있다면 좋아하는 접시에 담아 느긋하게 맛볼 시간을 내 봐요.","주변이 조용해진 틈에 창가로 가서 가장 멀리서 들려오는 소리를 찾아보세요.","잠들기 전에는 이불을 가볍게 펴고 베개 곁에 놓인 물건을 치워 자리를 넓혀 봐요.","쉬는 시간에 뭘 할지 모르겠다면 예전에 몇 번이고 다시 봤던 만화를 펼쳐 보세요.","집안일이 버겁게 느껴지는 날엔 유난히 손이 많이 가는 한 가지를 가족과 나눠 봐요.","늦은 오후에 기분을 바꾸고 싶다면 평소 앉는 자리에서 창 쪽으로 의자를 돌려 보세요.","하루를 돌아보며 나도 모르게 긴장이 풀렸던 장소와 그때 곁에 있던 사람을 떠올려 봐요."],"avoid":["쉬는 틈마다 새 알림 확인하기","약속 사이 빈 시간을 전부 채우기","피곤한 기색을 감추고 끝까지 자리 지키기","남의 휴일과 내 휴일 비교하기","누워서 내일 걱정 계속 되풀이하기","쉬면서도 밀린 일을 한꺼번에 떠맡기","식사하는 내내 일 얘기 이어 가기","늦은 밤에 묵은 다툼 다시 꺼내기","잠깐의 침묵을 억지로 메우기","여가 활동에도 달성할 분량 정하기","지친 날에도 평소와 같은 일정 고집하기","기분이 가라앉은 이유를 당장 알아내려 하기","쉬겠다는 말에 긴 해명 덧붙이기","영상을 자동으로 계속 틀어 두기","하루 끝에 못 한 일만 세어 보기"]}
  ];
  const publishedCoupleTitles = [
    "둘이 같은 풍경을 다르게 보는 주",
    "좋아하는 노래에 서로의 사연이 붙어",
    "말끝에 둘만 아는 농담이 붙는 주",
    "상대의 단골집이 궁금해지는 주",
    "따로 보낸 시간이 반가운 얘깃거리가 돼",
    "메뉴판 앞에서 뜻밖에 잘 맞는 마음",
    "안 가 본 길에서 나오는 속얘기",
    "서로의 어릴 적 모습이 보이는 주",
    "계획이 틀어져도 둘이서 웃을 틈",
    "꾸밈없는 목소리가 듣고 싶은 주",
    "먼저 알아챈 작은 변화가 반가워",
    "상대의 수고가 뒤늦게 눈에 띄는 주",
    "내 몫을 남겨 둔 마음이 오래 가",
    "귀여워 보이는 순간을 나누는 주",
    "멀리서도 알아보는 반가운 걸음걸이",
    "칭찬이 오래 머무는 자리",
    "거들어 주는 손길에 설레는 주",
    "잘 자라는 인사에 담고 싶은 이야기",
    "엄살을 부려도 마음 놓이는 사이",
    "기쁜 소식을 제일 먼저 나누고 싶어",
    "답장 사이의 빈칸이 신경 쓰이는 주",
    "같은 말에 담긴 다른 뜻을 알아 가",
    "서로 다른 위로법을 배우는 주",
    "장난과 진심 사이에 잠깐 멈출 틈",
    "부르는 이름에 따라 달라지는 기분",
    "서운했던 장면을 다시 볼 여유",
    "말을 꺼내는 속도가 달라도 괜찮아",
    "정답을 몰라도 오래 들을 수 있는 얘기",
    "서로 다른 결말을 상상하는 재미",
    "미안하다는 말 뒤에 열리는 대화",
    "각자 쉬고 싶은 방식이 보이는 주",
    "약속을 잡는 일에도 취향이 있어",
    "다정한 거절이 사이를 편하게 해",
    "둘만의 이야기를 어디까지 나눌까",
    "사람들 틈에서 서로를 챙기는 방식",
    "혼자만의 시간이 반갑게 느껴져",
    "기념하는 방식에 마음이 비치는 주",
    "부담 없이 주고받는 선물의 크기",
    "서로의 응원에 알맞은 거리",
    "미리 기대한 만큼 솔직해지는 주",
    "둘 다 초보라 더 재미있는 도전",
    "서로에게 동네를 소개해 주는 주",
    "둘이 나눠 맡으면 드러나는 뜻밖의 재주",
    "취향이 엇갈려도 즐거운 구경",
    "나란히 딴짓을 해도 좋은 시간",
    "헤어지기 아쉬워 길어지는 인사",
    "상대의 상상 속으로 놀러 가는 주",
    "같이 만든 음식에 붙여 줄 이름",
    "다음에 꼭 같이 해 보고 싶은 일",
    "평범한 장면을 기념하고 싶은 주"
  ];
  // END generated vocabulary
  const dailyByTitle = new Map();
  for (const family of publishedDays) {
    for (const [title, flow] of family.scenes) {
      phrases.push(title, flow);
      dailyByTitle.set(title, {flow, advice:family.advice, avoid:family.avoid});
    }
    phrases.push(...family.advice, ...family.avoid);
  }
  // Append only: legacy apps shortened relationship advice to 115 characters.
  // Keeping those published variants here also lets them use compact links.
  for (const advice of phrases.slice(35,40)) {
    const shortened = advice.slice(0,115);
    if (!phrases.includes(shortened)) phrases.push(shortened);
  }
  const ids = new Map(phrases.map((text, index) => [text, index]));
  const fields = ['headline','today','todayAdvice','todayCaution','week','weekSummary','weekAdvice','weekCaution'];
  // f2 is web-only. Decode and validate it with read() before passing the
  // canonical base64url JSON to an installed app. Never change this field order.
  const compactFields = ['headline','summary','today','todayAdvice','todayCaution',
    'week','weekSummary','weekAdvice','weekCaution'];
  const compactMeta = ['day','weekDates','mascot','score'];
  const owns = (object,key) => Object.prototype.hasOwnProperty.call(object,key);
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
    if (result.kind !== 'personal' || (result.score ?? 0) !== 0 ||
        Object.keys(result).some(key => !publicFields.has(key))) return appToken;
    const references = fields.map(key => ids.get(result[key]));
    if (result.score === 0 && result.summary === result.headline && datesValid(result.day, result.weekDates, result.mascot) &&
        !references.includes(undefined)) {
      return 'f1.' + encode([result.day, result.weekDates, result.mascot, ...references]);
    }
    // Daily-only cards and summary=flow cards cannot be represented by f1.
    // Reference the same immutable public dictionary without dropping fields.
    const compact = compactFields.map(key => owns(result,key) ? ids.get(result[key]) : null);
    if (compact.includes(undefined) || compact[0] === null || compact[1] === null) return appToken;
    const meta = compactMeta.map(key => owns(result,key) ? result[key] : null);
    const candidate = 'f2.' + encode([...meta, ...compact]);
    return candidate.length <= 353 ? candidate : appToken;
  }
  function toAppToken(fragment) {
    if (fragment.startsWith('f2.')) {
      const text = fragment.slice(3);
      if (!/^[A-Za-z0-9_-]{1,350}$/.test(text)) throw Error('Invalid fortune link');
      const bytes = Uint8Array.from(atob(text.replace(/-/g,'+').replace(/_/g,'/')), ch => ch.charCodeAt(0));
      const values = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
      if (!Array.isArray(values) || values.length !== compactMeta.length + compactFields.length) {
        throw Error('Invalid fortune fields');
      }
      const result = {kind:'personal'};
      compactMeta.forEach((key,index) => { if (values[index] !== null) result[key] = values[index]; });
      values.slice(compactMeta.length).forEach((id,index) => {
        if (id === null) return;
        if (!Number.isInteger(id) || id < 0 || id >= phrases.length) throw Error('Invalid fortune reference');
        result[compactFields[index]] = phrases[id];
      });
      return encode(result); // read() applies the same allowlist as raw/r1/f1.
    }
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
  const coupleTitles = ['익숙함 속에 작은 변화를 넣어','내 속도부터 설명한 뒤 약속을 잡아','상대가 원하는 방식부터 물어', ...publishedCoupleTitles];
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
    const published = dailyByTitle.get(info.headline);
    if (published) {
      requireValid(info.summary === info.headline || info.summary === published.flow);
      requireValid(info.today === published.flow && published.advice.includes(info.todayAdvice) &&
        published.avoid.includes(info.todayCaution));
    } else {
      requireValid(theme < 15 && theme % 3 === 0);
      requireValid(info.summary === info.headline || info.summary === phrases[theme + 1]);
      if (!dayKeys.concat(weekKeys).some(key => key in info)) return; // Early summary-only links
      const caution = 20 + 2 * (theme / 3);
      requireValid(info.today === phrases[theme + 1] && info.todayAdvice === phrases[theme + 2] &&
        (info.todayCaution === phrases[caution] || info.todayCaution === phrases[caution + 1]));
    }
    requireValid(/^\d{4}-\d{2}-\d{2}$/.test(info.day) &&
      new Date(info.day + 'T00:00:00Z').toISOString().slice(0,10) === info.day);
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
    const needsModernApp = couple ? publishedCoupleTitles.includes(info.summary) : dailyByTitle.has(info.headline);
    return {info, token:canonical, needsModernApp};
  }
  window.DalgeulFortuneCard = Object.freeze({webToken, toAppToken, read});
})();
