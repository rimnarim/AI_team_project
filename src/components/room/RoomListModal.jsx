import React from 'react';

export default function RoomListModal({ isOpen, onClose, rooms, onCreateRoomOpen }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-[1000] font-mono animate-fadeIn">
      <div className="bg-zinc-900 border-2 border-purple-500 p-6 rounded-2xl w-[500px] shadow-[0_0_30px_rgba(168,85,247,0.3)]">
        
        {/* 모달 상단 헤더 */}
        <div className="flex justify-between items-center border-b border-zinc-800 pb-3 mb-4">
          <h3 className="text-sm font-black tracking-widest text-purple-400">📡 ACTIVE ROOM LIST</h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-white text-xs font-bold">ESC 닫기</button>
        </div>

        {/* 룸 스크롤 보드 (가짜 하드코딩 방 완벽 제거버전) */}
        <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
          {rooms && rooms.length > 0 ? (
            rooms.map((room) => (
              <div key={room.id} className="bg-zinc-950 border border-zinc-800 p-3.5 rounded-xl flex justify-between items-center hover:border-zinc-700 transition-all">
                <div>
                  <div className="text-xs font-bold text-zinc-200">{room.title}</div>
                  <div className="text-[10px] text-zinc-500 mt-1">플랫폼: <span className="text-purple-400 font-bold">{room.site}</span></div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold font-sans text-zinc-400">{room.current || 1}/{room.capacity || 4}</span>
                  {/* ⚡ [입장] 버튼 누르면 번거로운 코드 입력창을 완전 우회하여 실시간 대기실로 다이렉트 워프! */}
                  <button 
                    onClick={() => {
                      if (window.__currentRoomDirectJoin) {
                        window.__currentRoomDirectJoin(room);
                        onClose();
                      } else {
                        alert("멀티플레이 엔트리 포인트가 아직 로드되지 않았습니다. 메인 홈을 새로고침해 주세요.");
                      }
                    }}
                    className="bg-purple-600 hover:bg-purple-500 text-white font-black px-3 py-1.5 rounded-lg text-[11px] tracking-wider transition-all shadow-md"
                  >
                    입장
                  </button>
                </div>
              </div>
            ))
          ) : (
            // ❌ 가짜 방이 없으므로, 서버가 켜진 직후나 아무도 방을 안 만들었을 땐 이 깔끔한 화면이 나옵니다.
            <div className="text-center py-12 text-xs text-zinc-500 font-sans flex flex-col items-center justify-center gap-2">
              <span className="text-2xl">📡</span>
              <span>현재 개설된 멀티플레이어 대기방이 없습니다.</span>
              <span className="text-[10px] text-zinc-600">아래 버튼을 눌러 첫 번째 룸의 방장이 되어보세요!</span>
            </div>
          )}
        </div>

        {/* 하단 제어 바 */}
        <div className="grid grid-cols-2 gap-2 mt-5 pt-3 border-t border-zinc-800 text-xs font-bold">
          <button type="button" onClick={onClose} className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 py-2.5 rounded-xl transition-all">MAIN HOME</button>
          <button type="button" onClick={onCreateRoomOpen} className="bg-purple-600 hover:bg-purple-500 text-white py-2.5 rounded-xl tracking-wide shadow-md transition-all">+ NEW ROOM CREATE</button>
        </div>

      </div>
    </div>
  );
}