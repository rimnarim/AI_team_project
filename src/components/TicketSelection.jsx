import React from 'react';

export default function TicketSelection({ 
  selectedDate, setSelectedDate, 
  selectedTime, setSelectedTime, 
  currentYear, setCurrentYear, 
  currentMonth, setCurrentMonth 
}) {

  // 5개 좌석 등급 데이터 구성 고증
  const getSeatsForDate = (date) => {
    if (!date) return null;
    const seed = (date + currentMonth) % 3;
    if (seed === 0) {
      return { OP: '매진', VIP: '매진', R: '16 석', S: '2 석', A: '매진' };
    } else if (seed === 1) {
      return { OP: '매진', VIP: '매진', R: '매진', S: '매진', A: '매진' };
    } else {
      return { OP: '1 석', VIP: '4 석', R: '22 석', S: '15 석', A: '9 석' };
    }
  };

  const handlePrevMonth = () => {
    if (currentMonth === 1) {
      setCurrentMonth(12); setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
    setSelectedDate(null); setSelectedTime(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentMonth(1); setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
    setSelectedDate(null); setSelectedTime(null);
  };

  const firstDayOfWeek = new Date(currentYear, currentMonth - 1, 1).getDay();
  const totalDays = new Date(currentYear, currentMonth, 0).getDate();
  const calendarCells = [...Array(firstDayOfWeek).fill(''), ...Array.from({ length: totalDays }, (_, i) => i + 1)];

  const sessions = ['14:30', '19:30'];
  const activeSeats = getSeatsForDate(selectedDate);

  return (
    <div className="max-w-7xl mx-auto px-4 my-8 font-sans">
      <div className="border border-gray-300 rounded-lg grid grid-cols-3 bg-white shadow-sm overflow-hidden">
        
        {/* Step 1: 날짜 선택 */}
        <div className="p-6 border-r border-gray-200">
          <div className="text-[#F12F34] font-bold text-xs uppercase tracking-wider">Step 1</div>
          <div className="text-lg font-bold mb-4 text-gray-900">날짜 선택</div>
          <div className="text-center font-black text-base mb-4 flex justify-between items-center px-4 bg-gray-50 py-2 rounded border border-gray-100">
            <button onClick={handlePrevMonth} className="text-gray-400 hover:text-black font-bold cursor-pointer">&lt;</button>
            <span className="font-mono text-gray-800">{currentYear}.{String(currentMonth).padStart(2, '0')}</span>
            <button onClick={handleNextMonth} className="text-gray-400 hover:text-black font-bold cursor-pointer">&gt;</button>
          </div>
          <div className="grid grid-cols-7 text-center text-xs font-bold text-gray-400 mb-3 border-b border-gray-100 pb-2">
            <span className="text-red-500">일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span className="text-blue-500">토</span>
          </div>
          <div className="grid grid-cols-7 text-center gap-y-2">
            {calendarCells.map((day, idx) => (
              <div key={idx} className="flex justify-center items-center h-8">
                {day && (
                  <button onClick={() => { setSelectedDate(day); setSelectedTime(null); }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all cursor-pointer hover:bg-gray-100
                      ${selectedDate === day ? 'bg-zinc-900 text-white hover:bg-zinc-900 shadow-md' : 'text-gray-800'}
                      ${idx % 7 === 0 && selectedDate !== day ? 'text-red-500' : ''}
                      ${idx % 7 === 6 && selectedDate !== day ? 'text-blue-500' : ''}
                    `}
                  >
                    {day}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 2: 회차 선택 */}
        <div className="p-6 border-r border-gray-200 bg-gray-50/30">
          <div className="text-[#F12F34] font-bold text-xs uppercase tracking-wider">Step 2</div>
          <div className="text-lg font-bold mb-4 text-gray-900">회차 선택</div>
          {selectedDate ? (
            <div className="flex flex-col gap-3">
              {sessions.map((time, idx) => (
                <button key={idx} onClick={() => setSelectedTime(time)}
                  className={`w-full p-4 border rounded-lg text-left transition-all bg-white shadow-sm cursor-pointer
                    ${selectedTime === time ? 'border-zinc-900 ring-2 ring-zinc-900 bg-zinc-50' : 'border-gray-200 hover:border-gray-400'}
                  `}
                >
                  <div className="text-base font-black text-gray-900">{time}</div>
                  <div className="text-xs text-gray-500 mt-1">출연진: 전동석, 조정은, 강태을 등</div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-400 text-center py-16">날짜를 먼저 선택해 주세요.</div>
          )}
        </div>

        {/* 예매 가능 좌석 확인 섹션 */}
        <div className="p-6 bg-white">
          <div className="text-sm font-black text-gray-800 border-b border-gray-200 pb-3 mb-4">예매가능좌석</div>
          {activeSeats ? (
            <div className="flex flex-col gap-3 text-sm font-semibold">
              {['OP석', 'VIP석', 'R석', 'S석', 'A석'].map((grade) => {
                const key = grade.replace('석', '');
                const count = activeSeats[key];
                return (
                  <div key={grade} className="flex justify-between items-center py-1 border-b border-gray-50">
                    <span className="text-gray-500 font-medium">{grade}</span>
                    <span className={`font-bold ${count === '매진' ? 'text-gray-400 font-normal' : 'text-red-500 font-black'}`}>
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-sm text-gray-400 text-center py-16">회차를 선택하시면 좌석 정보가 표시됩니다.</div>
          )}
        </div>

      </div>
    </div>
  );
}