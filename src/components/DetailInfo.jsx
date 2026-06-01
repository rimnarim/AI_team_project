import React from 'react';

const castList = [
  { name: '김지온', role: '생존자' },
  { name: '홍승안', role: '생존자' },
  { name: '김이후', role: '생존자' },
  { name: '김찬종', role: '생존자' },
];

export default function DetailInfo() {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-12 mb-32">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <h3 className="text-lg font-bold text-gray-900">출연진</h3>
          <button className="text-xs border border-gray-300 px-2 py-1 rounded text-gray-600 bg-white">출연 일정 보기</button>
        </div>
        <div className="flex gap-8">
          {castList.map((actor, idx) => (
            <div key={idx} className="text-center">
              <div className="w-20 h-20 rounded-full bg-gray-400 flex items-center justify-center text-white text-xs mx-auto mb-2 border border-gray-300">
                Cast
              </div>
              <div className="text-sm font-bold text-gray-800">{actor.name}</div>
              <div className="text-xs text-gray-400">{actor.role}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-gray-200 flex text-sm text-center font-semibold mb-6">
        <div className="w-40 py-3 border-b-2 border-black text-black bg-white cursor-pointer">상세정보</div>
        <div className="w-40 py-3 text-gray-400 hover:text-black cursor-pointer bg-gray-50/50">관람후기</div>
        <div className="w-40 py-3 text-gray-400 hover:text-black cursor-pointer bg-gray-50/50">기대평</div>
        <div className="w-40 py-3 text-gray-400 hover:text-black cursor-pointer bg-gray-50/50">장소정보</div>
        <div className="w-40 py-3 text-gray-400 hover:text-black cursor-pointer bg-gray-50/50">예매/취소안내</div>
      </div>

      <div className="text-sm text-gray-700 space-y-2 leading-relaxed">
        <h4 className="font-bold text-base text-black mb-2">공연시간 정보</h4>
        <p className="font-bold">2026년 03월 24일(화) ~ 2026년 06월 07일(일)</p>
        <p>화, 금 20시 / 수, 목 16시, 20시 / 토 15시, 19시 / 일, 공휴일 14시, 18시</p>
        <div className="text-xs text-gray-500 pt-2 space-y-1">
          <p>* 4/30(목) 16시 공연 없음</p>
          <p>* 5/1(금) 16시, 20시 공연</p>
          <p>* 5/25(월), 6/3(수), 6/6(토) 14시, 18시</p>
          <p>* 5/26(화) 공연 없음</p>
        </div>
      </div>
    </div>
  );
}