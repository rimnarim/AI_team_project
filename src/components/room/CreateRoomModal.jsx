import React, { useState } from 'react';

export default function CreateRoomModal({ isOpen, onClose, fetchRooms }) {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [capacity, setCapacity] = useState(4);
  const [isPrivate, setIsPrivate] = useState(false);
  const [code, setCode] = useState('');
  const [site, setSite] = useState('티켓링크');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, capacity, isPrivate, code, site })
      });
      if (res.ok) {
        fetchRooms();
        onClose();
        alert('🎉 대규모 분산 룸 노드가 활성화되었습니다.');
      }
    } catch (err) {
      alert('백엔드 관제 서버가 닫혀있습니다.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-[999]">
      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 text-white w-[400px] rounded-xl shadow-2xl p-6 font-sans">
        <h3 className="font-black text-sm tracking-wider text-purple-400 mb-4 border-b border-zinc-800 pb-3">⚙️ ROOM 만들기 창</h3>
        
        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-zinc-400 mb-1 font-bold">ROOM 명칭</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="방 제목을 입력해주세요." className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 focus:outline-none focus:border-purple-500 text-zinc-200" required />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-zinc-400 mb-1 font-bold">제한인원</label>
              <select value={capacity} onChange={(e) => setCapacity(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 focus:outline-none focus:border-purple-500 text-zinc-200">
                <option value={2}>2명</option>
                <option value={4}>4명</option>
                <option value={8}>8명</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-zinc-400 mb-1 font-bold">연습 사이트 선택</label>
              <select value={site} onChange={(e) => setSite(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 focus:outline-none focus:border-purple-500 text-zinc-200 font-bold">
                <option value="티켓링크">티켓링크</option>
                <option value="수강신청">우리학교 수강신청</option>
                <option value="NOL티켓">NOL 티켓</option>
                <option value="멜론티켓">멜론티켓</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-zinc-400 mb-2 font-bold">공개 여부</label>
            <div className="flex gap-4 bg-zinc-950 border border-zinc-800 p-2.5 rounded">
              <label className="flex items-center gap-2 cursor-pointer"><input type="radio" checked={!isPrivate} onChange={() => setIsPrivate(false)} name="privacy" /> 공개방</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="radio" checked={isPrivate} onChange={() => setIsPrivate(true)} name="privacy" /> 비공개방</label>
            </div>
          </div>

          {isPrivate && (
            <div className="animate-fadeIn">
              <label className="block text-red-400 mb-1 font-bold">생성 코드 (비밀번호)</label>
              <input type="password" value={code} onChange={(e) => setCode(e.target.value)} placeholder="입장 비밀코드를 설계하세요." className="w-full bg-zinc-950 border border-red-950 rounded p-2.5 focus:outline-none text-zinc-200 font-mono tracking-widest" required={isPrivate} />
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-6">
          <button type="button" onClick={onClose} className="flex-1 bg-zinc-800 hover:bg-zinc-700 py-2.5 rounded font-bold text-xs transition-all">취소</button>
          <button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-700 py-2.5 rounded font-bold text-xs transition-all shadow-md">생성</button>
        </div>
      </form>
    </div>
  );
}