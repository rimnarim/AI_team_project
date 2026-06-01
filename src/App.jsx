import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// 📦 수정이님이 구축해 둔 소중한 외부 레고 블록 컴포넌트들 (원래대로 유지)
import MainHeader from './components/MainHeader';
import TicketSelection from './components/TicketSelection';
import DetailInfo from './components/DetailInfo';
import RoomListModal from './components/room/RoomListModal';
import CreateRoomModal from './components/room/CreateRoomModal';

export default function App() {
  const [currentView, setCurrentView] = useState('home');

  // 🎟️ 티켓링크 기본 예매 일자/회차 엔진 상태
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(5);

  // ⚙️ 시뮬레이터 실시간 난이도 및 환경 제어 변수
  const [pendingSite, setPendingSite] = useState(null);         
  const [isModeModalOpen, setIsModeModalOpen] = useState(false); 
  const [gameMode, setGameMode] = useState('practice');          
  const [botCount, setBotCount] = useState(45);                 

  // 👥 멀티플레이 스쿼드 로비 제어
  const [userNickname, setUserNickname] = useState('');
  const [isNicknameModalOpen, setIsNicknameModalOpen] = useState(false);
  const [nicknamePurpose, setNicknamePurpose] = useState('list'); 
  const [currentRoomInfo, setCurrentRoomInfo] = useState(null); 
  const [lobbyPlayers, setLobbyPlayers] = useState([]);         
  const [isHost, setIsHost] = useState(false);                  

  // 💬 가상 대시보드 및 멀티 채팅 제어 지표
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const chatEndRef = useRef(null);
  const [serverTraffic, setServerTraffic] = useState(0);
  const [simulatedQueue, setSimulatedQueue] = useState(0);
  const [macroBlocked, setMacroBlocked] = useState(0);

  const [isRoomListOpen, setIsRoomListOpen] = useState(false);
  const [isCreateRoomOpen, setIsCreateRoomOpen] = useState(false);
  const [rooms, setRooms] = useState([]); 

  // 🎯 [핵심 복원] 무대 UI 소멸 및 단계 누락 해결을 위한 스태퍼 상태
  // 'none' (기본 상세/달력) -> 'stage1_zone' (대형 구역 배치도) -> 'stage2_seat' (실감형 대형 포도알) -> 'stage3_payment' (최종 가상 결제창)
  const [bookingStep, setBookingStep] = useState('none');
  const [selectedZone, setSelectedZone] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [seats, setSeats] = useState([]);

  const getModeTitle = () => {
    if (gameMode === 'practice') return '자유 연습 모드';
    if (gameMode === 'mission') return '지정 미션 모드';
    if (gameMode === 'multi') return '실시간 멀티 협동 대기실';
    return '일반 플레이';
  };

  const fetchRooms = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/rooms');
      if (res.ok) {
        const data = await res.json();
        setRooms(data); 
      } else { setRooms([]); }
    } catch (err) { setRooms([]); }
  };

  // 🍇 큼직하고 시원한 좌석 피지컬판을 실시간으로 그려내는 가상 엔진
  const generateSeats = (zoneName) => {
    const newSeats = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    for (let r of rows) {
      for (let i = 1; i <= 14; i++) {
        // 설정한 난이도(봇 규모)에 따라 이미 선점된 매진 좌석 비율 결정
        const isTakenByBot = Math.random() * 120 < botCount; 
        newSeats.push({
          id: `${zoneName}-${r}-${i}`,
          row: r,
          num: i,
          isTaken: isTakenByBot,
          price: zoneName.includes('VIP') ? 150000 : 110000
        });
      }
    }
    setSeats(newSeats);
  };

  useEffect(() => {
    if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // 실시간 관제 데이터 흐름 시뮬레이션
  useEffect(() => {
    let interval;
    if (currentView !== 'home' && currentView !== 'lobby') {
      interval = setInterval(() => {
        const isSinglePlay = gameMode === 'practice' || gameMode === 'mission';
        setServerTraffic(Math.floor(Math.random() * 120) + 750 + (isSinglePlay ? botCount * 38 : 410)); 
        setSimulatedQueue(Math.floor(Math.random() * 15) + 65 + (isSinglePlay ? Math.floor(botCount * 1.6) : 32));  
        setMacroBlocked(prev => prev + (Math.random() > 0.4 ? 1 : 0)); 
      }, 1000);
    } else {
      setServerTraffic(0); setSimulatedQueue(0);
    }
    return () => clearInterval(interval);
  }, [currentView, gameMode, botCount]);

  // 🤖 매운맛/핵불닭맛 선택 시 봇들이 실시간으로 내 포도알을 뺏어가는 타이머 작동
  useEffect(() => {
    if (bookingStep === 'stage2_seat' && gameMode !== 'practice') {
      const seatInterval = setInterval(() => {
        setSeats(prevSeats => 
          prevSeats.map(seat => {
            if (!seat.isTaken && Math.random() < (botCount / 300)) {
              return { ...seat, isTaken: true }; 
            }
            return seat;
          })
        );
      }, 800);
      return () => clearInterval(seatInterval);
    }
  }, [bookingStep, gameMode, botCount]);

  const handleNicknameSubmit = (e) => {
    e.preventDefault();
    if (!userNickname.trim()) return alert('닉네임을 입력해 주세요!');
    setIsNicknameModalOpen(false);
    if (nicknamePurpose === 'list') { setIsRoomListOpen(true); fetchRooms(); }
    else if (nicknamePurpose === 'create') { setIsCreateRoomOpen(true); }
  };

  useEffect(() => {
    window.__currentRoomDirectJoin = (roomData) => {
      setGameMode('multi');
      setCurrentRoomInfo(roomData);
      setIsHost(false); 
      setLobbyPlayers([
        { name: '👑 방장_티켓팅마스터', isHost: true, id: 'player-1' },
        { name: `${userNickname || '수정이'} (나)`, isHost: false, id: 'player-me' }
      ]);
      setCurrentView('lobby');
    };
  }, [userNickname]);

  const handleCreateRoomSuccess = (newRoomTitle, selectedSite) => {
    setIsCreateRoomOpen(false);
    setGameMode('multi');
    setCurrentRoomInfo({ id: `room-${Date.now()}`, title: newRoomTitle, site: selectedSite || '티켓링크' });
    setIsHost(true); 
    setLobbyPlayers([{ name: `${userNickname || '수정이'} (나)`, isHost: true, id: 'player-me' }]);
    setCurrentView('lobby');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { id: `m-${Date.now()}`, sender: `${userNickname || '수정이'} (나)`, text: chatInput }]);
    setChatInput('');
  };

  const handleSiteCardClick = (siteName) => {
    if (siteName == '티켓링크'){
      setPendingSite('티켓링크');
      setIsModeModalOpen(true);
    }
    else if (siteName == '수강신청') {
      window. location.href ='http://localhost:5174';
    }
    else if (siteName == '멜론티켓') {
      window.location.href ='http://localhost:5175';
    }
    else if (siteName == 'NOL티켓') {
      window.location.href = 'http://localhost:5176';
    }
  };

  const handleStartGame = () => {
    setIsModeModalOpen(false);
    setCurrentView(pendingSite);
  };

  const resetBookingFlow = () => {
    setBookingStep('none');
    setSelectedZone(null);
    setSelectedSeat(null);
  };

  // ==========================================
  // 👥 [VIEW 1: 멀티플레이 대기 로비 화면]
  // ==========================================
  if (currentView === 'lobby') {
    return (
      <div className="w-full min-h-screen bg-zinc-950 text-zinc-100 p-6 flex flex-col items-center justify-center font-mono">
        <div className="max-w-5xl w-full bg-zinc-900 border border-purple-500/50 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
          <div className="flex justify-between items-end border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-2xl font-black text-purple-400">⚡ {currentRoomInfo?.title}</h2>
              <p className="text-xs text-zinc-500 mt-1">훈련 환경: <span className="text-zinc-300 font-bold underline">{currentRoomInfo?.site}</span></p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {lobbyPlayers.map((p) => (
                    <div key={p.id} className="p-3 rounded-xl border bg-zinc-900 border-zinc-800 flex justify-between items-center">
                      <span className="text-xs font-bold text-zinc-200">{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col h-[200px]">
                <div className="flex-1 overflow-y-auto space-y-2 text-xs">
                  {chatMessages.map(m => (
                    <div key={m.id}><strong>{m.sender}:</strong> {m.text}</div>
                  ))}
                </div>
                <form onSubmit={handleSendMessage} className="flex gap-2 pt-3 border-t border-zinc-900">
                  <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="메시지 입력..." className="flex-1 bg-zinc-900 border border-zinc-800 rounded px-3 text-xs focus:outline-none" />
                  <button type="submit" className="bg-purple-600 px-4 py-1.5 rounded text-xs">전송</button>
                </form>
              </div>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between">
              <button onClick={() => setCurrentView(currentRoomInfo.site)} className="w-full bg-purple-600 py-3 rounded-xl font-black text-xs">🚀 SIMULATION START</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // 🟥 [VIEW 2: 단계형 예매 및 대형 무대판 UI 메인]
  // ==========================================
  if (currentView !== 'home') {
    return (
      <div className="w-full min-h-screen bg-[#fafafa] flex flex-col select-none text-zinc-800">
        {/* 📡 상단 실시간 트래픽 관제 통합 대시보드 */}
        <div className="w-full bg-zinc-950 text-white px-6 py-3 flex justify-between items-center border-b-2 border-purple-600 shadow-xl font-mono sticky top-0 z-50">
          <button onClick={() => { setCurrentView('home'); resetBookingFlow(); }} className="bg-zinc-800 hover:bg-zinc-700 px-4 py-1.5 rounded font-bold text-xs text-zinc-300 transition-all border border-zinc-700 cursor-pointer">
            ← 예매 연습 종료 (홈으로)
          </button>
          <div className="flex gap-6 text-xs items-center font-bold">
            <span className="bg-purple-950 text-purple-400 border border-purple-800 px-2 py-0.5 rounded text-[11px]">
              {getModeTitle()}
            </span>
            <span>🔥 가상 트래픽 부하: <strong className="text-emerald-400 font-black">{serverTraffic} TPS</strong></span>
            <span>⏳ 예매 대기열: <strong className="text-amber-400 font-black">{simulatedQueue} 명</strong></span>
            <span>🛡️ 안티매크로 필터링: <strong className="text-red-500 font-black">{macroBlocked} 회</strong></span>
          </div>
        </div>

        {currentView === '티켓링크' ? (
          <div className="w-full pb-24">
            
            {/* 📅 [기본 뷰] 외부 컴포넌트 조합형 달력 및 회차 상세 정보 매핑 */}
            {bookingStep === 'none' && (
              <>
                <MainHeader />
                
                {/* 수정이님이 제작해 둔 달력 및 티켓 옵션 모듈 결합 */}
                <TicketSelection 
                  selectedDate={selectedDate} setSelectedDate={setSelectedDate}
                  selectedTime={selectedTime} setSelectedTime={setSelectedTime}
                  currentYear={currentYear} setCurrentYear={setCurrentYear}
                  currentMonth={currentMonth} setCurrentMonth={setCurrentMonth}
                />
                
                <DetailInfo />

                {/* 하단 단계 진입 네비게이션 플로팅 바 */}
                <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 shadow-md flex justify-center items-center z-40">
                  <div className="max-w-7xl w-full px-4 flex justify-end">
                    <button 
                      disabled={!selectedDate || !selectedTime} 
                      onClick={() => setBookingStep('stage1_zone')} 
                      className={`h-12 px-24 font-black text-base text-white rounded transition-all ${selectedDate && selectedTime ? 'bg-[#F12F34] hover:bg-red-600 cursor-pointer' : 'bg-gray-300 cursor-not-allowed'}`}
                    >
                      단계별 예매하기 진입 →
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* 🗺️ [1단계 복원] 시원하고 큼직한 초대형 무대 및 등급 구역 선택 UI */}
            {bookingStep === 'stage1_zone' && (
              <div className="max-w-5xl mx-auto mt-8 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm animate-fadeIn">
                <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-6">
                  <div>
                    <span className="text-xs font-bold text-red-500 uppercase tracking-widest bg-red-50 px-2 py-1 rounded">STAGE 01</span>
                    <h2 className="text-xl font-black text-gray-900 mt-1">원하시는 등급 및 구역을 선택해 주세요</h2>
                  </div>
                  <button onClick={resetBookingFlow} className="text-xs text-gray-400 hover:text-gray-600 border border-gray-200 px-3 py-1 rounded">← 날짜 다시 선택</button>
                </div>

                {/* 대형 크기의 무대 판넬 디자인 */}
                <div className="w-full bg-zinc-100 border border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center min-h-[350px] relative shadow-inner">
                  <div className="w-3/4 bg-zinc-800 text-white text-center font-black py-4 rounded-b-xl shadow-md uppercase tracking-widest text-sm mb-16 border-t-4 border-red-500">
                    STAGE (무 대)
                  </div>

                  {/* 좌석 등급 대형 구역 배치 슬롯 */}
                  <div className="grid grid-cols-3 gap-6 w-full max-w-3xl">
                    {['VIP석 A블록', 'VIP석 B블록', 'VIP석 C블록'].map((zone) => (
                      <div 
                        key={zone}
                        onClick={() => { setSelectedZone(zone); generateSeats(zone); setBookingStep('stage2_seat'); }}
                        className="h-32 bg-purple-600/90 text-white rounded-xl flex flex-col justify-center items-center font-black text-sm cursor-pointer hover:bg-purple-700 hover:scale-105 active:scale-95 transition-all shadow-md group border-2 border-purple-400/30"
                      >
                        <span className="text-xs font-normal opacity-80">최전열 등급</span>
                        <span className="text-base mt-1">{zone}</span>
                        <span className="bg-white text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full mt-2 group-hover:scale-110 transition-all">잔여 좌석 선택</span>
                      </div>
                    ))}

                    {['R석 사이드L', 'R석 중앙센터', 'R석 사이드R'].map((zone) => (
                      <div 
                        key={zone}
                        onClick={() => { setSelectedZone(zone); generateSeats(zone); setBookingStep('stage2_seat'); }}
                        className="h-28 bg-emerald-600/90 text-white rounded-xl flex flex-col justify-center items-center font-black text-sm cursor-pointer hover:bg-emerald-700 hover:scale-105 active:scale-95 transition-all shadow-md group border-2 border-emerald-400/30"
                      >
                        <span className="text-xs font-normal opacity-80">일반석 등급</span>
                        <span className="text-base mt-1">{zone}</span>
                        <span className="bg-white text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full mt-2">잔여 좌석 선택</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 🍇 [2단계 복원] 큼직하고 실감나는 대형 포도알 좌석판 UI */}
            {bookingStep === 'stage2_seat' && (
              <div className="max-w-6xl mx-auto mt-6 bg-white border border-gray-200 rounded-2xl p-6 shadow-md animate-fadeIn grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3 bg-zinc-900 rounded-xl p-6 border border-zinc-800 flex flex-col items-center justify-center overflow-x-auto min-h-[500px]">
                  <div className="w-1/2 bg-zinc-800 text-zinc-400 text-center text-xs py-1.5 rounded mb-8 font-black tracking-widest border border-zinc-700">SCREEN / STAGE 방향</div>
                  
                  {/* 대형 포도알 배치 격자판 */}
                  <div className="grid gap-2 p-4 bg-zinc-950 rounded-lg border border-zinc-800 shadow-inner">
                    {Array.from(new Set(seats.map(s => s.row))).map(rowName => (
                      <div key={rowName} className="flex items-center gap-1.5">
                        <span className="w-5 text-zinc-500 font-bold text-xs text-center mr-2">{rowName}열</span>
                        {seats.filter(s => s.row === rowName).map(seat => (
                          <button
                            key={seat.id}
                            disabled={seat.isTaken}
                            onClick={() => setSelectedSeat(seat)}
                            className={`w-6 h-6 rounded-md font-bold text-[9px] flex items-center justify-center transition-all ${
                              seat.isTaken 
                                ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed scale-90' 
                                : selectedSeat?.id === seat.id
                                ? 'bg-yellow-400 text-zinc-950 scale-110 shadow-[0_0_12px_#facc15] font-black'
                                : seat.price === 150000 
                                ? 'bg-purple-500 hover:bg-purple-400 text-white cursor-pointer hover:scale-105' 
                                : 'bg-emerald-500 hover:bg-emerald-400 text-white cursor-pointer hover:scale-105'
                            }`}
                          >
                            {seat.num}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4 mt-6 text-xs font-bold text-zinc-400 border-t border-zinc-800 pt-4 w-full justify-center">
                    <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-purple-500 rounded-sm inline-block"></span> VIP석 예매가능</div>
                    <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-emerald-500 rounded-sm inline-block"></span> R석 예매가능</div>
                    <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-zinc-800 rounded-sm inline-block"></span> 매진 (봇 선점)</div>
                    <div className="flex items-center gap-1.5"><span className="w-3 h-3 bg-yellow-400 rounded-sm inline-block animate-pulse"></span> 내가 선택한 좌석</div>
                  </div>
                </div>

                {/* 우측 사이드 스태퍼 정보 연동 패널 */}
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="border-b border-gray-200 pb-2">
                      <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">SELECTED INFO</span>
                      <h3 className="font-black text-gray-800 text-base mt-0.5">선택 좌석 인포메이션</h3>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="bg-white p-2 rounded border border-gray-200"><span className="text-gray-400">선택 구역:</span> <strong className="text-zinc-900 float-right">{selectedZone}</strong></div>
                      <div className="bg-white p-2 rounded border border-gray-200"><span className="text-gray-400">선택 좌석:</span> <strong className="text-red-500 font-black float-right">{selectedSeat ? `${selectedSeat.row}열 ${selectedSeat.num}번` : '좌석 선택 필요'}</strong></div>
                      <div className="bg-white p-2 rounded border border-gray-200"><span className="text-gray-400">티켓 금액:</span> <strong className="text-zinc-900 float-right">{selectedSeat ? `${selectedSeat.price.toLocaleString()} 원` : '0 원'}</strong></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <button 
                      disabled={!selectedSeat}
                      onClick={() => setBookingStep('stage3_payment')}
                      className={`w-full py-3 rounded-lg font-black text-xs tracking-wider transition-all shadow ${selectedSeat ? 'bg-red-500 hover:bg-red-600 text-white cursor-pointer' : 'bg-gray-300 text-gray-400 cursor-not-allowed'}`}
                    >
                      결제 단계 진입하기 →
                    </button>
                    <button onClick={() => setBookingStep('stage1_zone')} className="w-full bg-white border border-gray-200 text-gray-500 py-2 rounded-lg text-[11px] font-bold hover:bg-gray-100 transition-all">
                      ← 구역 배치도로 후퇴
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 💳 [3단계 복원] 가상 안전 결제 팝업창 UI */}
            {bookingStep === 'stage3_payment' && (
              <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-[2000] text-zinc-900 font-sans">
                <div className="bg-white rounded-2xl w-[500px] overflow-hidden shadow-2xl border border-gray-100 animate-scaleUp">
                  <div className="bg-zinc-900 text-white px-5 py-4 flex justify-between items-center">
                    <h3 className="text-xs font-black tracking-wider uppercase font-mono">티켓링크 가상 안전 결제 모듈</h3>
                    <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-bold">최종 단계</span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="bg-red-50/50 p-4 rounded-xl border border-red-100 text-xs text-red-900 leading-relaxed font-medium">
                      ⚠️ 본 화면은 가상 모의 결제 시뮬레이션 인터페이스 채널입니다. 실제 금전 결제가 발생하지 않으므로 안심하고 절차를 완료하세요.
                    </div>

                    <div className="border-t border-b border-gray-100 py-3 space-y-2 text-xs">
                      <div className="flex justify-between"><span className="text-gray-400">예매 공연물:</span> <span className="font-bold text-gray-900">뮤지컬 &lt;더 라스트맨&gt;</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">선택한 좌석:</span> <span className="font-black text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100">{selectedZone} {selectedSeat?.row}열 {selectedSeat?.num}번</span></div>
                      <div className="flex justify-between"><span className="text-gray-400">최종 청구액:</span> <span className="font-black text-zinc-900 underline text-sm">{selectedSeat?.price.toLocaleString()} 원</span></div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-500 block">가상 결제 수단 선택</label>
                      <select className="w-full border border-gray-200 p-2 rounded-lg text-xs font-bold bg-white text-zinc-800">
                        <option>무통장 입금 (연습 최적화 추천)</option>
                        <option>수정이 가상 간편결제</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex gap-2 text-xs font-bold">
                    <button onClick={() => setBookingStep('stage2_seat')} className="flex-1 bg-white border border-gray-200 hover:bg-gray-100 py-3 rounded-xl transition-all">← 좌석 다시잡기</button>
                    <button 
                      onClick={() => {
                        alert(`🎉 예매 성공!\n[${selectedZone} ${selectedSeat?.row}열 ${selectedSeat?.num}번] 예매 선점에 성공하셨습니다!`);
                        resetBookingFlow();
                        setCurrentView('home');
                      }} 
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl transition-all tracking-wider shadow"
                    >
                      최종 예매 결제 완료
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center items-center text-center p-12 bg-white">
            <h3 className="text-lg font-black text-gray-800">[{currentView}] 모듈 빌드 랩 가동 중</h3>
          </div>
        )}
      </div>
    );
  }

  // ==========================================
  // 🏠 [VIEW 3: 메인 훈련 허브 포털 대시보드]
  // ==========================================
  return (
    <div className="w-full min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col justify-between p-8 box-border">
      <header className="max-w-6xl mx-auto w-full text-center py-12">
        <div className="inline-block bg-purple-950/40 text-purple-400 border border-purple-800 text-[10px] px-3 py-1 rounded-full font-black tracking-widest mb-4">REACTIVE TRAINING LAB</div>
        <h1 className="text-4xl font-black tracking-tight text-white mb-3">수정이들을 위한 티켓팅 연습 사이트</h1>
        <p className="text-sm text-zinc-400 font-light max-w-xl mx-auto leading-relaxed">확장 레이어 컴포넌트 아키텍처가 적용된 예매 모의 피지컬 트레이닝 센터</p>
      </header>

      <main className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 items-center px-4">
        <div onClick={() => handleSiteCardClick('수강신청')} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all cursor-pointer group hover:-translate-y-1 shadow-md">
          <div className="text-3xl mb-4 bg-zinc-950 w-12 h-12 flex items-center justify-center rounded-lg border border-zinc-800">🎓</div>
          <h3 className="text-lg font-black text-white group-hover:text-purple-400 transition-all">대학 캠퍼스 수강신청</h3>
          <p className="text-xs text-zinc-500 mt-2">서버 시간 및 학수번호 연타 제어 매뉴얼</p>
        </div>

        <div onClick={() => handleSiteCardClick('티켓링크')} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all cursor-pointer group hover:-translate-y-1 shadow-md">
          <div className="text-3xl mb-4 bg-zinc-950 w-12 h-12 flex items-center justify-center rounded-lg border border-zinc-800 ">🎟️</div>
          <h3 className="text-lg font-black text-white group-hover:text-purple-400 transition-all">티켓링크 예매 시뮬레이션</h3>
          <p className="text-xs text-zinc-500 mt-2">달력, 회차 콤보 바인딩 및 시원해진 구역/대형 포도알 예매 단계 복원판</p>
        </div>

        <div onClick={() => handleSiteCardClick('NOL티켓')} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all cursor-pointer group hover:-translate-y-1 shadow-md">
          <div className="text-3xl mb-4 bg-zinc-950 w-12 h-12 flex items-center justify-center rounded-lg border border-zinc-800">⚡</div>
          <h3 className="text-lg font-black text-white group-hover:text-purple-400 transition-all">NOL 티켓</h3>
          <p className="text-xs text-zinc-500 mt-2">얼리버드 진입로 분기 연쇄 대응 필터</p>
        </div>

        <div onClick={() => handleSiteCardClick('멜론티켓')} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all cursor-pointer group hover:-translate-y-1 shadow-md">
          <div className="text-3xl mb-4 bg-zinc-950 w-12 h-12 flex items-center justify-center rounded-lg border border-zinc-800">🍈</div>
          <h3 className="text-lg font-black text-white group-hover:text-purple-400 transition-all">멜론티켓 예매</h3>
          <p className="text-xs text-zinc-500 mt-2">단독 대기 순번 및 팅김 현상 제어 시뮬레이션</p>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto w-full flex justify-end p-4">
        <button onClick={() => { setNicknamePurpose('list'); setIsNicknameModalOpen(true); }} className="bg-purple-600 hover:bg-purple-700 text-white font-black px-6 py-3 rounded-lg text-sm tracking-wider flex items-center gap-2 transition-all">
          <span>👥</span> SQUAD MULTIPLAYER MANAGER
        </button>
      </footer>

      {/* ⚙️ 환경 제어 및 봇 난이도 조정 모달 */}
      {isModeModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex justify-center items-center z-[1000] text-zinc-900 font-sans">
          <div className="bg-white p-6 rounded-2xl w-[480px] shadow-2xl border border-gray-100">
            <div className="flex items-center gap-2 mb-2"><span className="text-xl">⚙️</span><h3 className="text-lg font-black text-zinc-900">시뮬레이션 환경 제어 세팅</h3></div>
            <div className="space-y-3 mt-2">
              <div onClick={() => setGameMode('practice')} className={`p-4 rounded-xl border-2 cursor-pointer ${gameMode === 'practice' ? 'border-emerald-500 bg-emerald-50/50' : 'border-gray-100'}`}>
                <div className="font-black text-sm">자유 연습 모드</div>
              </div>
              <div onClick={() => setGameMode('mission')} className={`p-4 rounded-xl border-2 cursor-pointer ${gameMode === 'mission' ? 'border-purple-600 bg-purple-50/50' : 'border-gray-100'}`}>
                <div className="font-black text-sm">지정 미션 모드</div>
              </div>
              <div onClick={() => setGameMode('multi')} className={`p-4 rounded-xl border-2 cursor-pointer ${gameMode === 'multi' ? 'border-blue-600 bg-blue-50/50' : 'border-gray-100'}`}>
                <div className="font-black text-sm">실시간 멀티 협동 대기실</div>
              </div>
            </div>

            {gameMode !== 'multi' && (
              <div className="mt-4 bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-3">
                <label className="text-[11px] font-bold text-gray-500 flex justify-between items-center">
                  <span>🤖 가상 경쟁 매크로 봇 규모</span>
                  <span className="text-zinc-900 font-black bg-white px-2 py-0.5 rounded border border-gray-200">{botCount} Bots</span>
                </label>
                <input type="range" min={10} max={150} step={5} value={botCount} onChange={(e) => setBotCount(Number(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
                <div className="pt-2 border-t border-gray-200/50 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-gray-400">현재 체감 난이도:</span>
                  {botCount <= 30 && <span className="text-[11px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">🥦 순한 맛 (널널함)</span>}
                  {botCount > 30 && botCount <= 70 && <span className="text-[11px] font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">🔥 조금 매운 맛 (인기 공연)</span>}
                  {botCount > 70 && botCount <= 110 && <span className="text-[11px] font-black text-red-600 bg-red-50 px-2.5 py-1 rounded-lg border border-red-200">🌶️ 매운 맛 (피켓팅)</span>}
                  {botCount > 110 && <span className="text-[11px] font-black text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200 shadow-sm">💀 핵불닭 맛 (막공 / 피버)</span>}
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-5 text-xs font-bold">
              <button onClick={() => setIsModeModalOpen(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 py-3 rounded-xl">취소</button>
              <button onClick={handleStartGame} className="flex-1 bg-zinc-900 hover:bg-zinc-800 py-3 rounded-xl text-white">엔진 가동 →</button>
            </div>
          </div>
        </div>
      )}

      {isNicknameModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex justify-center items-center z-[2000] text-zinc-100 font-mono">
          <form onSubmit={handleNicknameSubmit} className="bg-zinc-900 border border-purple-500 p-6 rounded-2xl w-[380px] shadow-2xl space-y-4">
            <h3 className="text-sm font-black tracking-widest text-purple-400 text-center">CREATE PLAYER TAG</h3>
            <input type="text" maxLength={12} value={userNickname} onChange={(e) => setUserNickname(e.target.value)} placeholder="닉네임 입력" className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl px-4 py-3 text-center font-bold text-xs" />
            <button type="submit" className="w-full bg-purple-600 py-2.5 rounded-lg font-black text-xs">ENTER LOBBY CHANNEL</button>
          </form>
        </div>
      )}

      <RoomListModal isOpen={isRoomListOpen} onClose={() => setIsRoomListOpen(false)} rooms={rooms} onCreateRoomOpen={() => { setIsRoomListOpen(false); setIsCreateRoomOpen(true); }} />
      <CreateRoomModal isOpen={isCreateRoomOpen} onClose={() => setIsCreateRoomOpen(false)} fetchRooms={(title, site) => handleCreateRoomSuccess(title, site || pendingSite)} />
    </div>
  );
}