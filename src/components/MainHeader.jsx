import React from 'react';

export default function MainHeader() {
  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between text-xs text-gray-500 bg-gray-50 border-b border-gray-100">
        <div>🌐 한국어</div>
        <div className="flex gap-4">
          <span className="cursor-pointer">로그인</span>
          <span className="cursor-pointer">예매확인/취소</span>
          <span className="cursor-pointer">회원가입</span>
          <span className="cursor-pointer">고객센터</span>
          <span className="text-red-500 font-bold cursor-pointer">PAYCO</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="text-2xl font-black tracking-tighter text-black cursor-pointer">
            ticket<span className="text-ticketlink">LINK</span>
          </span>
          <nav className="flex gap-6 font-bold text-lg text-gray-800">
            <span className="text-ticketlink border-b-2 border-ticketlink pb-1">공연/전시</span>
            <span className="text-gray-400 hover:text-black cursor-pointer">스포츠</span>
          </nav>
        </div>
        <div className="relative w-80">
          <input 
            type="text" 
            placeholder="검색어를 입력해 주세요." 
            className="w-full h-10 pl-4 pr-10 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-ticketlink"
          />
          <span className="absolute right-4 top-2.5 text-gray-400 cursor-pointer">🔍</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 h-12 flex items-center gap-6 text-sm font-semibold text-gray-700 border-t border-gray-100">
        <span className="hover:text-ticketlink cursor-pointer">뮤지컬</span>
        <span className="hover:text-ticketlink cursor-pointer">콘서트</span>
        <span className="text-ticketlink border-b-2 border-ticketlink">연극</span>
        <span className="hover:text-ticketlink cursor-pointer">클래식·무용</span>
        <span className="hover:text-ticketlink cursor-pointer">아동·가족</span>
        <span className="hover:text-ticketlink cursor-pointer">전시</span>
        <span className="hover:text-ticketlink cursor-pointer">축제·레저</span>
      </div>
    </header>
  );
}