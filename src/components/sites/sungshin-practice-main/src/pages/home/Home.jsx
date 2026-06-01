import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home-container">

      <h1 className="home-title">
        수강신청 연습 시스템
      </h1>

      <div className="mode-wrapper">

        {/* 연습모드 */}
        <div
          className="mode-card"
          onClick={() =>
            navigate("/practice/course")
          }
        >

          <h2>연습모드</h2>

          <p>
            수강신청 UI를 자유롭게
            연습할 수 있습니다.
          </p>

        </div>

        {/* 실전모드 */}
        <div
          className="mode-card"
          onClick={() =>
            navigate("/battle/course")
          }
        >

          <h2>실전모드</h2>

          <p>
            실제 수강신청처럼
            경쟁하며 신청합니다.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Home;