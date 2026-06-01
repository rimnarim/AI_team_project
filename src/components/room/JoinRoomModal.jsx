import React, { useState } from 'react';

export default function JoinRoomModal({ isOpen, onClose, onJoinSuccess }) {
  if (!isOpen) return null;

  const [roomId, setRoomId] = useState('');
  const [code, setCode] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/rooms/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId, code })
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        alert(`🔓 인증 패스! [${data.site}] 가상 인프라 노드로 터널링 통신을 개시합니다.`);
        onJoinSuccess(data.site);
        onClose();
      } else {
        alert(`❌ 에러: ${data.error}`);
      }
    } catch (err) {
      alert('백엔드 노드가 응답하지 않습니다.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-[999]">
      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 text-white w-[360px] rounded-xl shadow-2xl p-6 font-sans">
        <h3 className="font-black text-sm tracking-wider text-purple-400 mb-4 border-b border-zinc-800 pb-3">🔑 코드 입력하기 창</h3>
        
        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-zinc-400 mb-1 font-bold">임시 입력형 가상 세션 ID</label>
            <input type="text" value={roomId} onChange={(e) => setRoomId(e.target.value)} placeholder="room-1 형태 혹은 생성 노드 ID 입력" className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 focus:outline-none focus:border-purple-500 text-zinc-200" required />
          </div>
          <div>
            <label className="block text-zinc-400 mb-1 font-bold">보안 코드 검증 패널</label>
            <input type="password" value={code} onChange={(e) => setCode(e.target.value)} placeholder="비공개 방일 경우 코드를 바인딩하세요." className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 focus:outline-none focus:border-purple-500 text-zinc-200 tracking-widest font-mono" />
          </div>
        </div>

        <div className="flex gap-2 mt-6">
          <button type="button" onClick={onClose} className="flex-1 bg-zinc-800 hover:bg-zinc-700 py-2.5 rounded font-bold text-xs transition-all">닫기</button>
          <button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-700 py-2.5 rounded font-bold text-xs transition-all shadow-md">들어가기</button>
        </div>
      </form>
    </div>
  );
}