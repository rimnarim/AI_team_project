/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ticketlink: '#F12F34', // 티켓링크 시그니처 레드
      }
    },
  },
  plugins: [],
}