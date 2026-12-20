const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const fs = require('fs');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: [
      'https://bkdk-white-room.onrender.com',
      'http://localhost:3000'
    ]
  }
});

// GitHub 루트에 index.html이 있는 구조 우선, 없으면 public/index.html 사용
const ROOT_HTML = path.join(__dirname, 'index.html');
const PUBLIC_HTML = path.join(__dirname, 'public', 'index.html');
const HTML_PATH = fs.existsSync(ROOT_HTML) ? ROOT_HTML : PUBLIC_HTML;

app.use(express.static(__dirname));
if (fs.existsSync(path.join(__dirname, 'public'))) {
  app.use(express.static(path.join(__dirname, 'public')));
}

app.get('/', (req, res) => {
  res.sendFile(HTML_PATH);
});

// 
const REEL1_TOPICS = [
  '프로 히어로', '유에이 고등학교', '십걸', '신십걸', '카미십걸',
  '동양풍', '서양풍', 'K패치', '마피아', '오메가버스', '센티넬버스',
  '네임버스', '하나하키', '아포칼립스', '좀비 사태', '사극', '퇴마사',
  '뱀파이어', '수인', '요괴', '대학생 캠퍼스', '오피스', '아이돌',
  '배우×매니저', '카페 알바', '편의점 야간', '오루데라', '동거', '소꿉친구',
  '회귀', '타임루프', '평행세계', '기억상실', '개성 사고', '인간×인어', '소형화',
  '빌런 데쿠', '빌런 바쿠고', '스파이', '형사×용의자', '의사×환자', '교사×제자',
  '사이버펑크', '느와르', '탐정', '호텔리어', '요리사', '밴드', '스포츠 선수',
  '야쿠자', '경호원', '암살자', '비밀결사', '폐병원', '무인도', '설산 조난',
  '비 오는 골목', '막차 놓친 밤', '옥상', '보건실', '도서관', '노래방',
  '계약 연애', '위장 결혼', '정략 결혼', '이웃사촌', '선후배', '군대', '경찰',
  '소방관', '법정', '방송국', '미술관', '꽃집', '책방', '바(Bar)', '옥탑방',
  '한옥', '온천 여행', '여름 축제', '크리스마스', '할로윈', '졸업식', '입학식',
  '체육대회', '수학여행', '합숙 훈련', '야간 순찰', '재난 현장', '비밀 기지',
  '연구실', '감옥', '경매장', '무도회', '가면 파티', '폐교', '지하철', '기차 여행',
  '바닷가', '숲속 오두막', '장례식', '동창회', '무협 AU', '학원물 AU', '해커 AU',
  '스팀펑크', '감금 AU', '구원 AU', '환생 AU'
];

const REEL2_PAIRS = [
  '바쿠고가 미도리야에게', '미도리야가 바쿠고에게', '서로가 서로에게',
  '술 취한 바쿠고가 미도리야에게', '술 취한 미도리야가 바쿠고에게',
  '다친 바쿠고가 미도리야에게', '다친 미도리야가 바쿠고에게',
  '기억 잃은 바쿠고가 미도리야에게', '기억 잃은 미도리야가 바쿠고에게',
  '질투하는 바쿠고가 미도리야에게', '질투하는 미도리야가 바쿠고에게',
  '울고 있는 미도리야에게 바쿠고가', '울고 있는 바쿠고에게 미도리야가',
  '잠결의 바쿠고가 미도리야에게', '잠결의 미도리야가 바쿠고에게',
  '흑화한 바쿠고가 미도리야에게', '흑화한 미도리야가 바쿠고에게',
  '도망친 미도리야에게 바쿠고가', '도망친 바쿠고에게 미도리야가',
  '숨어 있는 미도리야에게 바쿠고가', '숨어 있는 바쿠고에게 미도리야가',
  '비 맞은 바쿠고가 미도리야에게', '비 맞은 미도리야가 바쿠고에게',
  '열 나는 바쿠고가 미도리야에게', '열 나는 미도리야가 바쿠고에게',
  '화난 바쿠고가 미도리야에게', '화난 미도리야가 바쿠고에게',
  '부끄러워하는 바쿠고가 미도리야에게', '부끄러워하는 미도리야가 바쿠고에게',
  '어려진 바쿠고가 미도리야에게', '어려진 미도리야가 바쿠고에게',
  '작아진 미도리야에게 바쿠고가', '작아진 바쿠고에게 미도리야가',
  '지친 바쿠고가 미도리야에게', '지친 미도리야가 바쿠고에게',
  '초조한 바쿠고가 미도리야에게', '초조한 미도리야가 바쿠고에게',
  '오해한 바쿠고가 미도리야에게', '오해한 미도리야가 바쿠고에게',
  '고집 부리는 바쿠고에게 미도리야가', '고집 부리는 미도리야가 바쿠고에게',
  '먼저 떠난 바쿠고에게 미도리야가', '먼저 떠난 미도리야에게 바쿠고가',
  '밤샘한 바쿠고가 미도리야에게', '밤샘한 미도리야가 바쿠고에게',
  '우연히 마주친 바쿠고가 미도리야에게', '우연히 마주친 미도리야가 바쿠고에게'
];

const REEL3_ACTIONS = [
  '고백하기', '키스하기', '손 잡기', '껴안기', '백허그하기', '이마 맞대기', '볼 꼬집기',
  '머리 쓰다듬기', '머리 묶어주기', '어깨 기대기', '무릎 베고 눕기', '벽치기', '턱 들어올리기',
  '눈물 닦아주기', '귓속말하기', '이름 부르기', '반지 끼워주기', '목걸이 걸어주기',
  '꽃다발 건네기', '편지 전하기', '좋아한다고 인정하기', '질투 티 내기', '삐지기',
  '달래주기', '사과하기', '용서해주기', '애교 부리기', '부끄러워하며 피하기', '시선 피하기',
  '빤히 쳐다보기', '웃음 참기', '울음 터뜨리기', '기습 뽀뽀하기', '손등에 입맞추기',
  '눈가에 키스하기', '목덜미에 얼굴 묻기', '품에 가두기', '데려다주기', '기다려주기',
  '재회하기', '이별 통보하기', '붙잡기', '밀쳐내기', '다시 끌어안기', '약속하기',
  '비밀 말하기', '거짓말하기', '진심 들키기', '마음 확인하기', '동거 제안하기',
  '우산 씌워주기', '겉옷 덮어주기', '간호하기', '죽 끓여주기', '밥 먹여주기', '약 챙겨주기',
  '붕대 감아주기', '밴드 붙여주기', '연고 발라주기', '열 재주기', '이불 덮어주기',
  '업어주기', '공주님 안기', '부축하기', '수건으로 닦아주기', '드라이기 말려주기',
  '머리 감겨주기', '커피 타주기', '우유 데워주기', '야식 만들어주기', '도시락 싸주기',
  '장 봐주기', '짐 들어주기', '신발 끈 묶어주기', '넥타이 매주기', '단추 채워주기',
  '지퍼 올려주기', '장갑 끼워주기', '목도리 둘러주기', '핫팩 건네기', '부채질해주기',
  '잠들 때까지 지켜보기', '깨워주기', '알람 대신 울려주기', '마중 나가기', '배웅하기',
  '집까지 데려오기', '재워주기', '같이 요리하기', '설거지 내기하기', '청소 돕기',
  '빨래 개주기', '가방 메주기', '안경 닦아주기', '책 읽어주기', '공부 알려주기',
  '필기 빌려주기', '노트 훔쳐보기', '사진 찍어주기', '그림 그려주기', '선물 숨겨두기',
  '총 겨누기', '칼 겨누기', '목 조르기', '멱살 잡기', '벽에 밀치기', '바닥에 눕히기',
  '손목 잡기', '발목 잡기', '수갑 채우기', '밧줄로 묶기', '입 막기', '눈 가리기',
  '감금하기', '납치하기', '구출하기', '탈출하기', '도망치기', '추격하기', '숨겨주기',
  '대신 맞기', '몸 던져 막기', '피 닦아주기', '상처 핥아주기', '독 빼주기', '치료해주기',
  '기절한 몸 옮기기', '주워오기', '길들이기', '복종시키기', '반항하기', '배신하기',
  '배신 용서하기', '거래 제안하기', '협박하기', '약점 잡기', '증거 숨기기', '정체 들키기',
  '정체 밝히기', '가면 벗기기', '목줄 채우기', '목줄 끊기', '계약 맺기', '기억 지우기',
  '기억 되찾게 하기', '꿈속에서 만나기', '시간 되돌리기', '소원 들어주기', '기도 들어주기',
  '손깍지 끼기', '입술 깨물기', '소매 잡아당기기', '문틈으로 엿보기', '등 맞대기',
  '품속에 파고들기', '이마에 뽀뽀하기', '사이드미러로 보기', '취조하기', '위장 잠입하기',
  '손목 재기', '귀 닦아주기', '앞머리 넘겨주기', '볼에 바람 불기', '손바닥 위에 글씨 쓰기',
  '코 끝 맞대기', '발끝 부딪히기', '후드 모자 씌워주기', '이어폰 한쪽 나눠 끼기', '담요 둘둘 말아주기',
  '입술에 묻은 거 닦아주기', '손등 톡톡 두드리기', '등 두드려주기', '팔짱 끼고 걷기', '신발 벗겨주기',
  '양말 신겨주기', '가디건 어깨에 걸쳐주기', '모자 눌러 씌워주기', '거울 대신 봐주기', '눈치게임 하기',
  '도발하기', '비웃기', '무시하기', '외면하기', '정색하기', '한숨 쉬기', '헛웃음 치기', '말 끊기',
  '시선 고정하기', '기싸움 하기', '심문하기', '회유하기', '조롱하기', '동정하기', '연민 품기', '원망하기',
  '체념하기', '집착하기', '방임하기', '시험에 들게 하기',
  '구원하기', '손 내밀기', '등 떠밀기', '뒤에서 지켜주기', '방패 되어주기', '이름 대신 별명 부르기',
  '과거 꺼내기', '상처 건드리기', '약속 어기기', '약속 지키기', '다짐 받기', '작별 인사하기',
  '남겨두고 떠나기', '뒤쫓아오기', '문 걸어 잠그기', '열쇠 건네기', '반쪽 나눠 갖기', '증표 남기기',
  '명찰 바꿔 달기', '기록 지우기',
  '무전으로 교신하기', '옥상에서 마주치기', '비상계단에 숨기', '차 문 막아세우기', '백미러로 확인하기',
  '총알 빗겨가게 하기', '인질로 잡기', '교섭하기', '위장 결혼하기', '합의 보기', '법정에 서기',
  '증언하기', '은닉하기', '추적 장치 붙이기', '잠입하기', '탈출 루트 안내하기', '신분 세탁하기',
  '독이 든 잔 건네기', '피 묻은 손 잡기', '폐허에서 살아남기', '손목에 흉터 남기기', '입술 터트리기', '코피 닦아주기',
  '쇠사슬 소리 들려주기', '구속구 채우기',
  '발찌 채워주기', '초커 조여주기', '손바닥 베인 곳 감싸기', '어깨 총상 지혈하기', '정맥 주사 놓기',
  '마취제 건네기', '기절한 틈에 눕히기', '창살 너머로 마주보기', '구금실 문 두드리기', '칼날 턱 밑에 대기',
  '반항하다 멍들기', '피 묻은 셔츠 갈아입히기', '붕대 풀고 다시 감기', '발목 묶인 채 끌고가다 멈추기', '손 떨리는 거 붙잡기'
];

const BASE_COUNT_OPTIONS = [100, 300, 500, 1000, 3000, 5000, 10000];
const EMERGENCY_COOLDOWN_MS = 180000;

const queues = { 2: [], 3: [], 4: [] };
const rooms = new Map();

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'WR-';
  for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function broadcastOnline() {
  io.emit('onlineCount', {
    count: io.engine.clientsCount,
    queues: {
      2: queues[2].length,
      3: queues[3].length,
      4: queues[4].length
    }
  });
}

function removeFromQueues(socketId) {
  [2, 3, 4].forEach((cap) => {
    queues[cap] = queues[cap].filter((u) => u.id !== socketId);
  });
}

function isRoomAllCleared(room) {
  if (!room || room.participants.length === 0) return false;
  if (room.targetMode === 'combined') {
    const total = room.participants.reduce((sum, p) => sum + p.chars, 0);
    return total >= room.targetChars;
  }
  return room.participants.every((p) => p.chars >= room.targetChars);
}

function checkAndEmitAllCleared(room) {
  if (room.buzzerTriggered) return;
  if (isRoomAllCleared(room)) {
    room.allCleared = true;
    io.to(room.code).emit('allClearedReady', {
      targetChars: room.targetChars,
      targetMode: room.targetMode
    });
  }
}

function handlePeerLeftCopyPrompt(room, remainingSocketId) {
  if (!remainingSocketId) return;
  const remSocket = io.sockets.sockets.get(remainingSocketId);
  if (!remSocket) return;
  const logs = room.logsBySocket[remainingSocketId] || { mine: [], others: [] };
  remSocket.emit('peerLeftForceCopy', {
    reason: '상대방이 나갔습니다!',
    myTexts: logs.mine,
    otherTexts: logs.others
  });
  room.participants = room.participants.filter((p) => p.id !== remainingSocketId);
  remSocket.leave(room.code);
  remSocket.data.roomCode = null;
  if (room.participants.length === 0) {
    rooms.delete(room.code);
  }
}

function leaveCurrentRoom(socket, reason = '나갔습니다.') {
  const roomCode = socket.data.roomCode;
  if (!roomCode) return;
  const room = rooms.get(roomCode);
  socket.leave(roomCode);
  socket.data.roomCode = null;
  if (!room) return;

  const target = room.participants.find((p) => p.id === socket.id);
  room.participants = room.participants.filter((p) => p.id !== socket.id);

  if (target) {
    io.to(roomCode).emit('systemMessage', { text: `${target.name}님이 ${reason}` });
  }
  io.to(roomCode).emit('participantsUpdate', { participants: room.participants });

  // 2인 방이거나 3~4인 방에서 1명만 남았을 때: 남은 사람에게 복사 화면 강제 전환
  if (room.participants.length === 1) {
    handlePeerLeftCopyPrompt(room, room.participants[0].id);
    return;
  }

  if (room.participants.length === 0) {
    rooms.delete(roomCode);
  } else {
    checkAndEmitAllCleared(room);
  }
}

io.on('connection', (socket) => {
  broadcastOnline();

  socket.on('joinQueue', ({ capacity, nickname }) => {
    const cap = [2, 3, 4].includes(Number(capacity)) ? Number(capacity) : 2;
    const name = String(nickname || '').trim().slice(0, 12) || `익명${Math.floor(10 + Math.random() * 89)}`;

    removeFromQueues(socket.id);
    leaveCurrentRoom(socket, '다른 매칭으로 이동했습니다.');

    queues[cap].push({ id: socket.id, name });
    broadcastOnline();

    if (queues[cap].length >= cap) {
      const matched = queues[cap].splice(0, cap);
      const roomCode = makeRoomCode();
      const countPool = cap === 4 ? [...BASE_COUNT_OPTIONS, 20000] : BASE_COUNT_OPTIONS;
      const targetChars = pick(countPool);
      const targetMode = targetChars >= 5000 ? 'combined' : 'individual';

      const logsBySocket = {};
      matched.forEach((u) => {
        logsBySocket[u.id] = { mine: [], others: [] };
      });

      const room = {
        code: roomCode,
        capacity: cap,
        enteredAt: Date.now(),
        topic: {
          r1: pick(REEL1_TOPICS),
          r2: pick(REEL2_PAIRS),
          r3: pick(REEL3_ACTIONS)
        },
        targetChars,
        targetMode,
        allCleared: false,
        buzzerTriggered: false,
        logsBySocket,
        participants: matched.map((u) => ({
          id: u.id,
          name: u.name,
          chars: 0,
          escaped: false
        })),
        vote: null
      };
      rooms.set(roomCode, room);

      matched.forEach((u) => {
        const s = io.sockets.sockets.get(u.id);
        if (s) {
          s.join(roomCode);
          s.data.roomCode = roomCode;
          s.data.name = u.name;
        }
      });

      io.to(roomCode).emit('matchFound', {
        roomCode: room.code,
        capacity: room.capacity,
        enteredAt: room.enteredAt,
        topic: room.topic,
        targetChars: room.targetChars,
        targetMode: room.targetMode,
        participants: room.participants
      });
      broadcastOnline();
    } else {
      queues[cap].forEach((u) => {
        io.to(u.id).emit('queueStatus', {
          capacity: cap,
          waiting: queues[cap].length,
          users: queues[cap].map((x) => x.name)
        });
      });
    }
  });

  socket.on('cancelQueue', () => {
    removeFromQueues(socket.id);
    broadcastOnline();
  });

  socket.on('chatMessage', ({ text }) => {
    const roomCode = socket.data.roomCode;
    const room = roomCode && rooms.get(roomCode);
    if (!room) return;
    const clean = String(text || '').trim();
    if (!clean) return;

    const p = room.participants.find((u) => u.id === socket.id);
    if (!p) return;
    p.chars += clean.length;

    room.participants.forEach((member) => {
      if (!room.logsBySocket[member.id]) room.logsBySocket[member.id] = { mine: [], others: [] };
      if (member.id === socket.id) room.logsBySocket[member.id].mine.push(clean);
      else room.logsBySocket[member.id].others.push(clean);
    });

    io.to(roomCode).emit('chatMessage', {
      senderId: socket.id,
      sender: p.name,
      text: clean,
      ts: Date.now()
    });
    io.to(roomCode).emit('participantsUpdate', { participants: room.participants });
    checkAndEmitAllCleared(room);
  });

  socket.on('pressEscapeBuzzer', () => {
    const roomCode = socket.data.roomCode;
    const room = roomCode && rooms.get(roomCode);
    if (!room || !isRoomAllCleared(room)) return;
    room.buzzerTriggered = true;
    room.participants.forEach((p) => { p.escaped = true; });

    io.to(roomCode).emit('escapeConfirmedOpenDoor', {
      participants: room.participants
    });
  });

  socket.on('startKickVote', ({ targetId }) => {
    const roomCode = socket.data.roomCode;
    const room = roomCode && rooms.get(roomCode);
    if (!room || room.capacity < 3 || room.vote || targetId === socket.id) return;

    const target = room.participants.find((p) => p.id === targetId);
    if (!target) return;

    room.vote = {
      targetId: target.id,
      targetName: target.name,
      initiatorId: socket.id,
      votes: { [socket.id]: 'yes' }
    };

    const eligibleCount = Math.max(1, room.participants.length - 1);
    const needed = Math.floor(eligibleCount / 2) + 1;
    io.to(roomCode).emit('voteUpdate', { vote: room.vote, yesCount: 1, noCount: 0, needed });
  });

  socket.on('castVote', ({ choice }) => {
    const roomCode = socket.data.roomCode;
    const room = roomCode && rooms.get(roomCode);
    if (!room || !room.vote || room.vote.targetId === socket.id) return;

    room.vote.votes[socket.id] = choice === 'yes' ? 'yes' : 'no';
    const eligibleCount = Math.max(1, room.participants.length - 1);
    const needed = Math.floor(eligibleCount / 2) + 1;
    const vals = Object.values(room.vote.votes);
    const yesCount = vals.filter((v) => v === 'yes').length;
    const noCount = vals.filter((v) => v === 'no').length;

    if (yesCount >= needed) {
      const targetId = room.vote.targetId;
      const targetName = room.vote.targetName;
      room.vote = null;
      io.to(targetId).emit('kicked', { reason: '투표에 의해 방에서 추방되었습니다.' });
      const targetSocket = io.sockets.sockets.get(targetId);
      if (targetSocket) leaveCurrentRoom(targetSocket, '투표로 추방되었습니다.');
      io.to(roomCode).emit('voteClosed', { result: 'kicked', targetName });
    } else if (noCount >= needed || yesCount + noCount >= eligibleCount) {
      const targetName = room.vote.targetName;
      room.vote = null;
      io.to(roomCode).emit('systemMessage', { text: `${targetName}님에 대한 추방 투표가 부결되었습니다.` });
      io.to(roomCode).emit('voteClosed', { result: 'rejected', targetName });
    } else {
      io.to(roomCode).emit('voteUpdate', { vote: room.vote, yesCount, noCount, needed });
    }
  });

  socket.on('emergencyExit', () => {
    const roomCode = socket.data.roomCode;
    const room = roomCode && rooms.get(roomCode);
    if (!room || room.capacity !== 2) return;

    const elapsed = Date.now() - room.enteredAt;
    if (elapsed < EMERGENCY_COOLDOWN_MS) {
      socket.emit('emergencyDenied', { leftMs: EMERGENCY_COOLDOWN_MS - elapsed });
      return;
    }

    socket.emit('emergencyApproved');
    leaveCurrentRoom(socket, '비상탈출 버튼으로 방을 나갔습니다.');
  });

  socket.on('leaveRoom', () => {
    leaveCurrentRoom(socket, '방을 나갔습니다.');
  });

  socket.on('disconnect', () => {
    removeFromQueues(socket.id);
    leaveCurrentRoom(socket, '연결이 끊겼습니다.');
    broadcastOnline();
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`bkdk-white-room 서버 실행 중: http://localhost:${PORT}`);
});