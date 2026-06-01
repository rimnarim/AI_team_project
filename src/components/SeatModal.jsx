import React, { useState, useEffect, useCallback } from 'react';

export default function SeatModal({ isOpen, onClose, botCount, gameMode, missionType, targetSeat, lobbyPlayers }) {
  if (!isOpen) return null;

  const rows = ['A블록', 'B블록', 'C블록'];
  const seatsPerRow = 15;
  
  const [seats, setSeats] = useState([]);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [actualTarget, setActualTarget] = useState('');
  
  const [elapsedTime, setElapsedTime] = useState(0);
  const [gameStatus, setGameStatus] = useState('playing'); 
  const [failReason, setFailReason] = useState('');
  const [capturedCount, setCapturedCount] = useState(0);  

  // 멀티플레이 상태 유저 가상 스코어보드 생성
  const [multiLogs, setMultiLogs] = useState([]);

  useEffect(() => {
    let targetString = '';
    if (gameMode === 'mission') {
      if (missionType === 'random') {
        const randomRow = rows[Math.floor(Math.random() * rows.length)];
        const randomNum = Math.floor(Math.random() * seatsPerRow) + 1;
        targetString = `R석 ${randomRow} ${randomNum}번`;
      } else {
        targetString = targetSeat || 'R석 A블록 5번';
      }
    }
    setActualTarget(targetString);

    const initialSeats = [];
    rows.forEach(row => {
      for (let i = 1; i <= seatsPerRow; i++) {
        initialSeats.push({
          id: `${row}-${i}`,
          grade: row === 'C블록' ? 'S석' : 'R석',
          rowName: row,
          number: i,
          status: 'available',
          takenBy: '' // 누가 예매했는지 태그 기록용 추가
        });
      }
    });
    setSeats(initialSeats);
    setElapsedTime(0);
    setGameStatus('playing');
    setSelectedSeat(null);
    setFailReason('');
    setCapturedCount(0);
    setMultiLogs(['🚀 실시간 동시 선점 레이스가 시작되었습니다!']);
  }, [isOpen, gameMode, missionType, targetSeat]);

  useEffect(() => {
    if (gameStatus !== 'playing') return;
    const startTime = Date.now();
    const timer = setInterval(() => {
      setElapsedTime(((Date.now() - startTime) / 1000).toFixed(2));
    }, 40);
    return () => clearInterval(timer);
  }, [gameStatus]);

  // 🤖 봇 및 멀티플레이어 경쟁자 가상 선점 동기화 스케줄러 루프
  useEffect(() => {
    if (gameStatus !== 'playing') return;

    // 멀티플레이일 때는 고정된 높은 속도로 팀원과 경쟁 유도
    const intervalSpeed = gameMode === 'multi' ? 450 : Math.max(150, 2500 - (botCount * 45));

    const botTick = setInterval(() => {
      setSeats(prevSeats => {
        const available = prevSeats.filter(s => s.status === 'available');
        if (available.length === 0) {
          if (gameMode === 'mission') {
            setGameStatus('fail');
            setFailReason('더 이상 선택할 수 있는 좌석이 없습니다.');
          } else {
            setGameStatus('success'); // 자유연습/멀티는 전석 소멸 시 완주 판정
          }
          clearInterval(botTick);
          return prevSeats;
        }

        let seatToTake = null;
        let thiefName = 'AI_Bot';

        // 멀티플레이 모드일 때는 대기실에 있던 동료 학우들의 이름이 무작위로 선점하도록 변경!
        if (gameMode === 'multi' && lobbyPlayers && lobbyPlayers.length > 1) {
          const teammates = lobbyPlayers.filter(p => !p.name.includes('(나)'));
          if (teammates.length > 0 && Math.random() > 0.4) {
            thiefName = teammates[Math.floor(Math.random() * teammates.length)].name.replace('👑 ', '');
          }
        }

        if (gameMode === 'mission' && actualTarget) {
          const targetSeatObj = available.find(s => `${s.grade} ${s.rowName} ${s.number}번` === actualTarget);
          const aiAggressiveChance = Math.random() < (botCount * 0.015 + 0.1);

          if (targetSeatObj && aiAggressiveChance) {
            seatToTake = targetSeatObj;
            setGameStatus('fail');
            setFailReason('가상 AI 매크로가 목표 좌석을 먼저 강탈했습니다.');
          }
        }

        if (!seatToTake) {
          seatToTake = available[Math.floor(Math.random() * available.length)];
        }

        // 로그 메시지 피드 갱신
        const currentSeatName = `${seatToTake.grade} ${seatToTake.rowName} ${seatToTake.number}번`;
        setMultiLogs(prev => [
          `⚠️ [이선좌] ${thiefName} 플레이어가 ${currentSeatName}을 선점했습니다.`,
          ...prev.slice(0, 4)
        ]);

        return prevSeats.map(s => s.id === seatToTake.id ? { ...s, status: 'taken', takenBy: thiefName } : s);
      });
    }, intervalSpeed);

    return () => clearInterval(botTick);
  }, [gameStatus, botCount, gameMode, actualTarget, lobbyPlayers]);

  const handleSeatClick = useCallback((seat) => {
    if (gameStatus !== 'playing' || seat.status === 'taken') return;
    const currentSeatName = `${seat.grade} ${seat.rowName} ${seat.number}번`;

    if (gameMode === 'mission') {
      if (currentSeatName === actualTarget) {
        setSelectedSeat(seat);
        setGameStatus('success');
      } else {
        alert(`❌ 목표 자리가 아닙니다!\n현재 타깃: ${actualTarget}`);
      }
    } else {
      // 자유 연습 & 멀티 모드 공통 처리 규칙
      setSelectedSeat(seat);
      setCapturedCount(prev => prev + 1);
      setSeats(prev => prev.map(s => s.id === seat.id ? { ...s, status: 'taken', takenBy: 'Me' } : s));
      
      setMultiLogs(prev => [
        `💚 [성공] 내가 ${currentSeatName} 좌석을 확보했습니다!`,
        ...prev.slice(0, 4)
      ]);

      if (gameMode === 'multi' && capturedCount >= 4) {
        // 멀티 모드일 때 5개 이상 연속 확보 시 조기 완주 성공 트리거 가능
        setGameStatus('success');
      }
    }
  }, [gameStatus, gameMode, actualTarget, capturedCount]);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-[500] text-gray-800 animate-fadeIn">
      <div className="bg-[#f4f4f4] w-[960px] rounded-xl overflow-hidden shadow-2xl flex flex-col border border-gray-300">
        
        {/* 상단 모드 헤더 피드백 바 */}
        <div className={`p-4 text-white flex justify-between items-center ${
          gameMode === 'mission' ? 'bg-purple-900 border-b-2 border-purple-500' : 
          gameMode === 'multi' ? 'bg-blue-900 border-b-2 border-blue-500' : 'bg-emerald-800 border-b-2 border-emerald-500'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-xl">{gameMode === 'mission' ? '🎯' : gameMode === 'multi' ? '⚔️' : '🌱'}</span>
            <div>
              <h4 className="font-black text-sm tracking-wide">
                {gameMode === 'mission' ? '지정 좌석 미션 레이스 매트릭스' : 
                 gameMode === 'multi' ? '실시간 스쿼드 경쟁 멀티플레이어 존' : '자유 포도알 선점 무한 연습장'}
              </h4>
              <p className="text-[10px] text-gray-300">동시 연결 세션 반응 속도: {elapsedTime}초</p>
            </div>
          </div>
          
          <div className="text-right font-mono text-xs font-bold bg-black/30 px-3 py-1.5 rounded-md">
            {gameMode === 'mission' ? (
              <span className="text-purple-300 animate-pulse">🎯 TARGET: {actualTarget}</span>
            ) : (
              <span className="text-cyan-300">🛒 내가 잡은 좌석 수: {capturedCount}개</span>
            )}
          </div>
        </div>

        <div className="flex flex-1 bg-white p-6 gap-6 min-h-[440px]">
          {/* 좌측: 메인 시뮬레이션 맵 인터페이스 */}
          <div className="flex-1 flex flex-col items-center">
            <div className="w-4/5 bg-gray-200 text-center py-1.5 rounded text-xs font-black text-gray-500 shadow-inner mb-8">
              STAGE / SCREEN
            </div>

            <div className="space-y-4 w-full flex flex-col items-center">
              {rows.map(row => (
                <div key={row} className="flex items-center gap-2">
                  <span className="w-14 text-right text-xs font-black text-gray-400 mr-2">{row}</span>
                  <div className="grid grid-cols-15 gap-1.5">
                    {seats.filter(s => s.rowName === row).map(seat => {
                      const isTarget = `${seat.grade} ${seat.rowName} ${seat.number}번` === actualTarget;
                      let bgClass = "bg-[#8651E7] hover:bg-purple-500"; 
                      if (seat.grade === 'S석') bgClass = "bg-[#1CA8B9] hover:bg-cyan-500";
                      if (seat.status === 'taken') bgClass = "bg-gray-300 cursor-not-allowed";
                      
                      const borderStyle = (gameMode === 'mission' && isTarget && seat.status === 'available') 
                        ? 'ring-2 ring-red-500 ring-offset-1 scale-105 z-10 animate-pulse' : '';

                      return (
                        <button
                          key={seat.id}
                          disabled={seat.status === 'taken'}
                          onClick={() => handleSeatClick(seat)}
                          className={`w-5 h-5 rounded-[3px] text-[0px] transition-all relative ${bgClass} ${borderStyle}`}
                          title={seat.status === 'taken' ? `선점자: ${seat.takenBy}` : `${seat.grade} ${seat.rowName} ${seat.number}번`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* 하단: 게임 콤보 네트워크 알림 피드 (로그창 디자인 고도화) */}
            <div className="w-full mt-6 bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 font-mono text-[11px] text-zinc-400 h-20 overflow-y-auto space-y-0.5">
              {multiLogs.map((log, idx) => (
                <div key={idx} className={`truncate ${log.includes('💚') ? 'text-emerald-400' : log.includes('⚠️') ? 'text-amber-500' : 'text-purple-400'}`}>
                  {log}
                </div>
              ))}
            </div>
          </div>

          {/* 우측 관제 랙 정보 패널 */}
          <div className="w-64 border-l border-gray-200 pl-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="bg-zinc-900 text-white p-3 rounded-lg text-center font-mono border-b-2 border-amber-500 shadow-sm">
                <span className="text-[10px] block text-gray-400 font-sans">TIMER RECORD</span>
                <span className="text-xl font-black text-amber-400 tracking-wider">{elapsedTime}s</span>
              </div>

              <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                <h5 className="text-xs font-black text-gray-700 border-b border-gray-200 pb-1.5 mb-2">실시간 인터랙션 정보</h5>
                {selectedSeat ? (
                  <div className="text-xs space-y-1 font-bold">
                    <p className="text-purple-600">선택 등급: {selectedSeat.grade}</p>
                    <p>위치 세션: {selectedSeat.rowName} {selectedSeat.number}번</p>
                  </div>
                ) : (
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    {gameMode === 'multi' 
                      ? '하단 블랙 실시간 데이터 피드창을 관제하며 다른 유저들이 포도알을 다 쓸어가기 전에 먼저 선점하세요!' 
                      : gameMode === 'mission' ? `지정 타깃 [${actualTarget}] 사수 레이스입니다.` : '자유 연습 서킷'}
                  </p>
                )}
              </div>
            </div>

            <button onClick={onClose} className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-2.5 rounded-lg text-xs font-bold transition-all">
              {gameMode === 'multi' ? '경쟁방 퇴장하기' : '창 닫기'}
            </button>
          </div>
        </div>

        {/* 결과 레이어 */}
        {gameStatus !== 'playing' && (
          <div className="absolute inset-0 bg-black/85 flex flex-col justify-center items-center p-8 text-center animate-fadeIn z-[600]">
            <div className="bg-zinc-900 border-2 border-purple-500 p-6 rounded-2xl max-w-sm w-full shadow-[0_0_50px_rgba(168,85,247,0.4)] text-zinc-100 font-mono">
              <div className="text-4xl mb-2">{gameStatus === 'success' ? '🏆' : '☠️'}</div>
              <h4 className={`text-lg font-black tracking-widest ${gameStatus === 'success' ? 'text-emerald-400' : 'text-red-500'}`}>
                {gameStatus === 'success' ? 'ROUND CLEARED' : 'MATCH FAILED'}
              </h4>
              
              <div className="my-4 bg-zinc-950 p-3 rounded-xl text-xs font-medium text-zinc-400 space-y-1 text-left border border-zinc-800">
                <p>⏱️ 최종 돌파 타임어택: <strong className="text-amber-400 font-black font-sans text-sm">{elapsedTime}초</strong></p>
                {gameMode === 'mission' ? (
                  <p>🎯 미션 타깃 목표: <span className="font-bold text-purple-400">{actualTarget}</span></p>
                ) : (
                  <p>🍇 최종 선점 좌석 수량: <span className="font-bold text-emerald-400">{capturedCount}개 확보</span></p>
                )}
                {gameStatus === 'fail' && <p className="text-red-400 font-normal mt-2 border-t border-zinc-800 pt-1 text-[11px]">사유: {failReason}</p>}
              </div>

              <button onClick={onClose} className={`w-full py-2.5 rounded-xl font-bold text-xs text-black transition-all ${gameStatus === 'success' ? 'bg-emerald-400 hover:bg-emerald-300' : 'bg-red-500 hover:bg-red-400 text-white'}`}>
                로비 터미널로 복귀
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}