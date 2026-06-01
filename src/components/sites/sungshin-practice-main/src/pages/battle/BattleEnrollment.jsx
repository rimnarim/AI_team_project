import { useState, useEffect } from "react";

function BattleEnrollment() {

  const [courseType, setCourseType] =
    useState("");

  const [searchType, setSearchType] =
    useState("- 전체 -");

  const [showTable, setShowTable] =
    useState(false);

  /* ========================= */
  /* 실전모드 상태 */
  /* ========================= */

  /* 시작 팝업 */
  const [showStartPopup, setShowStartPopup] =
    useState(true);

  /* 게임 시작 여부 */
  const [gameStarted, setGameStarted] =
    useState(false);

  /* 타이머 시작 여부 */
  const [timerStarted, setTimerStarted] =
    useState(false);

  /* 5~10초 랜덤 */
  const [timeLeft, setTimeLeft] =
    useState(
      (Math.random() * 5 + 5).toFixed(2)
    );

  /* 서버 튕김 */
  const [serverDown, setServerDown] =
    useState(false);

  /* ========================= */
  /* 타이머 */
  /* ========================= */
  

  /* 실전모드 들어오면 수강신청내역 초기화 */
  useEffect(() => {

    sessionStorage.removeItem(
        "enrolledCourses"
    );

    setEnrolledCourses([]);

    }, []);

  useEffect(() => {

    if (!timerStarted) return;

    const timer = setInterval(() => {

      setTimeLeft((prev) => {

        const next =
          (
            parseFloat(prev) - 0.01
          ).toFixed(2);

        if (next <= 0) {

          clearInterval(timer);

          setGameStarted(true);

          return "0.00";
        }

        return next;
      });

    }, 10);

    return () => clearInterval(timer);

  }, [timerStarted]);

  /* 서버 렉 화면 */
  const [showLoading, setShowLoading] =
    useState(false);

   /* ========================= */
   /* 실시간 경쟁 */
   /* ========================= */

   useEffect(() => {

    if (!gameStarted) return;

    const interval = setInterval(() => {

        /* 가끔 서버렉 */
        const lagChance =
        Math.random() < 0.25;

        /* 아주 가끔 서버 터짐 */
        const crashChance =
        Math.random() < 0.03;

        if (crashChance && !serverDown) {

        setServerDown(true);

        setShowLoading(true);

        setTimeout(() => {

            setServerDown(false);

            setShowLoading(false);

        }, 3000);
        }

        if (lagChance) {

        setShowLoading(true);

        setTimeout(() => {
            setShowLoading(false);
        }, 400);

        }

        setLiveCounts((prev) => {

          const updated = { ...prev };

          let allFull = true;

          for (let i = 1; i <= 100; i++) {

            const current =
              updated[i] || 0;

            if (current < 120) {

              allFull = false;

              const randomIncrease =
                Math.random() < 0.15
                  ? Math.floor(
                      Math.random() * 15
                    ) + 8
                  : Math.floor(
                      Math.random() * 5
                    ) + 1;

              updated[i] =
                Math.min(
                  current + randomIncrease,
                  120
                );
            }
          }

          /* 모든 강좌 마감 */
          if (allFull) {

            clearInterval(interval);

            setShowLoading(false);

            setServerDown(false);
          }

          return updated;
        });
    }, 250);

    return () => clearInterval(interval);

    }, [gameStarted]); 

  /* ========================= */
  /* 강좌 */
  /* ========================= */

  const [courses, setCourses] =
    useState([]);

  /* 실시간 수강인원 */
  const [liveCounts, setLiveCounts] =
    useState({});


  const [enrolledCourses, setEnrolledCourses] =
    useState(() => {

      const saved =
        sessionStorage.getItem(
          "enrolledCourses"
        );

      return saved
        ? JSON.parse(saved)
        : [];
    });

  /* ========================= */
  /* 알림 */
  /* ========================= */

  const [alertMessage, setAlertMessage] =
    useState("");

  const [showAlert, setShowAlert] =
    useState(false);

  /* ========================= */
  /* 조회 */
  /* ========================= */

  const handleSearch = () => {

    if (!courseType) {

      setAlertMessage(
        "과목은 필수입력 항목입니다."
      );

      setShowAlert(true);

      return;
    }

    if (courseType === "관심강좌") {

      const saved =
        sessionStorage.getItem(
          "wishlistCourses"
        );

      const wishlistData =
        saved ? JSON.parse(saved) : [];

      setCourses(wishlistData);

    }

    else if (courseType === "전체") {

      setCourses("ALL");

    }

    setShowTable(true);
  };

  /* ========================= */
  /* 수강신청 */
  /* ========================= */

  const handleEnroll = (course) => {

    /* 시작 전 클릭 방지 */
    if (!gameStarted) {

      setAlertMessage(
        "아직 수강신청 시작 전입니다."
      );

      setShowAlert(true);

      return;
    }

    /* 정원 초과 */
    if ((liveCounts[course.no] || 0) >= 120) {

        setAlertMessage(
            "수강인원이 초과되었습니다."
        );

        setShowAlert(true);

        return;
    }

    const exists =
      enrolledCourses.find(
        (item) => item.no === course.no
      );

    if (exists) {
      return;
    }

    const updatedCourses = [
      ...enrolledCourses,
      course,
    ];

    setEnrolledCourses(
      updatedCourses
    );

    sessionStorage.setItem(
      "enrolledCourses",
      JSON.stringify(updatedCourses)
    );

    setAlertMessage(
      "수강신청이 완료되었습니다."
    );

    setShowAlert(true);
  };

  /* ========================= */
  /* 수강취소 */
  /* ========================= */

  const handleCancel = (no) => {

    const updatedCourses =
      enrolledCourses.filter(
        (course) => course.no !== no
      );

    setEnrolledCourses(
      updatedCourses
    );

    sessionStorage.setItem(
      "enrolledCourses",
      JSON.stringify(updatedCourses)
    );

    const savedWishlist =
      sessionStorage.getItem(
        "wishlistCourses"
      );

    const wishlistData =
      savedWishlist
        ? JSON.parse(savedWishlist)
        : [];

    setCourses(wishlistData);

    setAlertMessage(
      "수강신청이 취소되었습니다."
    );

    setShowAlert(true);
  };

  return (

    <div>
      {/* 서버 다운 */}
      {serverDown && (

        <div className="server-down-overlay">

            <div className="server-down-box">

            <div className="server-error-title">
                서버 오류 발생
            </div>

            <div className="server-error-text">

                현재 접속자가 많아
                서버 연결이 끊어졌습니다.

            </div>

            <div className="server-error-loading">

                재연결 중...

            </div>

            </div>

        </div>

        )}
      {/* 서버 로딩 느낌 */}
      {showLoading && (

        <div className="loading-overlay">

            <div className="loading-spinner"></div>

            <div className="loading-text">
            서버 응답 대기중...
            </div>

        </div>

      )}


      {/* ========================= */}
      {/* 시작 팝업 */}
      {/* ========================= */}

      {showStartPopup && (

        <div className="alert-overlay">

          <div className="alert-box">

            <div className="alert-header">
              수강신청 실전연습
            </div>

            <div className="alert-body">

              실전 연습을 시작하겠습니까?

            </div>

            <div
              className="alert-footer"
              style={{ gap: "10px" }}
            >

              {/* YES */}
              <button
                className="confirm-btn"
                onClick={() => {

                  setShowStartPopup(false);

                  setTimerStarted(true);

                }}
              >
                YES
              </button>

              {/* NO */}
              <button
                className="cancel-btn"
                onClick={() => {

                  setShowStartPopup(false);

                }}
              >
                NO
              </button>

            </div>

          </div>

        </div>

      )}

      {/* ========================= */}
      {/* 알림창 */}
      {/* ========================= */}

      {showAlert && (

        <div className="alert-overlay">

          <div className="alert-box">

            <div className="alert-header">

              <span>알림!</span>

              <button
                className="close-btn"
                onClick={() =>
                  setShowAlert(false)
                }
              >
                ✖
              </button>

            </div>

            <div className="alert-body">
              {alertMessage}
            </div>

            <div className="alert-footer">

              <button
                autoFocus
                className="confirm-btn"
                onClick={() =>
                  setShowAlert(false)
                }
              >
                확인
              </button>

            </div>

          </div>

        </div>

      )}

      {/* ========================= */}
      {/* 제목 */}
      {/* ========================= */}

      <div className="page-header">

        <span className="title-icon">
          📝
        </span>

        <h1 className="page-title">
          수강신청
        </h1>

      </div>

      {/* ========================= */}
      {/* 시작 전 문구 */}
      {/* ========================= */}

      {!gameStarted && (

        <>

          <div className="before-start-message">

            🔴 수강신청기간이 아닙니다.

          </div>

          {timerStarted && (

            <div className="countdown">

              수강신청 시작까지
              {" "}
              {timeLeft}초

            </div>

          )}

        </>

      )}

      {/* ========================= */}
      {/* 검색 영역 */}
      {/* ========================= */}

      <div className="search-area">

        <div className="search-row">

          <label>과목</label>

          <select
            value={courseType}
            onChange={(e) =>
              setCourseType(e.target.value)
            }
          >

            <option value="">
            </option>

            <option value="전체">
              전체
            </option>

            <option value="관심강좌">
              관심강좌
            </option>

          </select>

          <label>검색</label>

          <select
            value={searchType}
            onChange={(e) =>
              setSearchType(e.target.value)
            }
          >
            <option>
              - 전체 -
            </option>
          </select>

          <button
            className="search-btn"
            onClick={handleSearch}
          >
            조회
          </button>

        </div>

      </div>

      {/* 상태바 */}
      <div className="status-bar">

        <div>
          기준학점(최소/최대)
          <span>0 / 6</span>
        </div>

        <div>
          현재신청학점
          <span className="red-text">
            {enrolledCourses.length * 3}
          </span>
        </div>

        <div>
          학점교류
          <span>0</span>
        </div>

        <div>
          재수강과목(최대/신청)
          <span>2 / 0</span>
        </div>

        <div>
          취소석오픈시각
          <span></span>
        </div>

      </div>

      {/* ========================= */}
      {/* 개설강좌 */}
      {/* ========================= */}

      <div className="section-header">

        <div className="section-title">
          개설강좌
        </div>

        <div className="count">

          [

          {
            courses === "ALL"

              ? 100 - enrolledCourses.length

              : courses.filter(
                  (course) =>
                    !enrolledCourses.find(
                      (item) =>
                        item.no === course.no
                    )
                ).length
          }

          ]

        </div>

      </div>

      <table className="course-table">

        <thead>

          <tr>

            <th>No</th>
            <th>수강신청</th>
            <th>개설학과전공</th>
            <th>학수번호</th>
            <th>교과목명</th>
            <th>분반</th>
            <th>이수구분</th>
            <th>영역</th>
            <th>교과세부</th>
            <th>학점/이론/실습</th>
            <th>수강정원</th>
            <th>수강인원</th>
            <th>취소석</th>
            <th>요일/교시</th>
            <th>강의실</th>
            <th>담당교수</th>
            <th>캠퍼스</th>
            <th>수업유형</th>
            <th>수강안내 및 지정내용</th>

          </tr>

        </thead>

        <tbody>

          {!showTable ? (

            <tr>

              <td
                colSpan="19"
                style={{ height: "60px" }}
              ></td>

            </tr>

          ) : courses === "ALL" ? (

            [...Array(100)].map((_, index) => {

              const number = index + 1;

              const courseNumber =
                `LH000${String(100 + number)
                  .padStart(3, "0")}`;

              const course = {
                no: number,
                department: "AI융합학부",
                code: courseNumber,
                name: `AI융합개론${number}`,
                division: "001",
                type: "핵심전공",
                area: "1영역",
                detail: "",
                credit: "3.0/3.0/0.0",
                capacity: 120,
                cancelSeat: 0,
                time: "목/1-3",
                classroom: "성303",
                professor: "정교수",
                campus: "수정",
                classType: "일반",
                notice: "[1학년 전공탐색]"
              };

              return (

                <tr key={number}>

                  <td>{number}</td>

                  <td>

                    <button
                      className="apply-btn"

                      disabled={
                        !gameStarted || serverDown
                      }

                      onClick={() =>
                        handleEnroll(course)
                      }
                    >
                      신청
                    </button>

                  </td>

                  <td>AI융합학부</td>

                  <td className="red-text">
                    {courseNumber}
                  </td>

                  <td className="blue-text">
                    AI융합개론{number}
                  </td>

                  <td>001</td>

                  <td>핵심전공</td>

                  <td>1영역</td>

                  <td></td>

                  <td>3.0/3.0/0.0</td>

                  <td>120</td>

                  <td>{liveCounts[number]||0}</td>

                  <td className="red-text">
                    0
                  </td>

                  <td>목/1-3</td>

                  <td>성303</td>

                  <td>정교수</td>

                  <td>수정</td>

                  <td>일반</td>

                  <td>[1학년 전공탐색]</td>

                </tr>
              );
            })

          ) : (

            courses
              .filter(
                (course) =>
                  !enrolledCourses.find(
                    (item) =>
                      item.no === course.no
                  )
              )
              .map((course, index) => (

                <tr key={course.no}>

                  <td>
                    {index + 1}
                  </td>

                  <td>

                    <button
                      className="apply-btn"

                      disabled={!gameStarted || serverDown}

                      onClick={() =>
                        handleEnroll(course)
                      }
                    >
                      신청
                    </button>

                  </td>

                  <td>{course.department}</td>

                  <td className="red-text">
                    {course.code}
                  </td>

                  <td className="blue-text">
                    {course.name}
                  </td>

                  <td>{course.division}</td>

                  <td>{course.type}</td>

                  <td>{course.area}</td>

                  <td>{course.detail}</td>

                  <td>{course.credit}</td>

                  <td>{course.capacity}</td>

                  <td>

                    {liveCounts[course.no]||0}

                    </td>
                

                  <td className="red-text">
                    {course.cancelSeat}
                  </td>

                  <td>{course.time}</td>

                  <td>{course.classroom}</td>

                  <td>{course.professor}</td>

                  <td>{course.campus}</td>

                  <td>{course.classType}</td>

                  <td>{course.notice}</td>

                </tr>

              ))

          )}

        </tbody>

          </table>

            {/* 간격 */}
            <div style={{ height: "18px" }}></div>

            {/* 수강신청내역 */}
            <div className="section-header">

                <div className="section-title">
                수강신청내역
                </div>

                <div className="count">
                [ {enrolledCourses.length} ]
                </div>

            </div>

            {/* 두 번째 테이블 */}
            <table className="course-table">

                <thead>

                <tr>

                    <th>No</th>
                    <th>취소</th>
                    <th>개설학과전공</th>
                    <th>학수번호</th>
                    <th>교과목명</th>
                    <th>분반</th>
                    <th>이수구분</th>
                    <th>영역</th>
                    <th>교과세부</th>
                    <th>학점/이론/실습</th>
                    <th>수강정원</th>
                    <th>수강인원</th>
                    <th>취소석</th>
                    <th>요일/교시</th>
                    <th>강의실</th>
                    <th>담당교수</th>
                    <th>캠퍼스</th>
                    <th>수업유형</th>
                    <th>수강안내 및 지정내용</th>

                </tr>

                </thead>

                <tbody>

                {enrolledCourses.length === 0 ? (

                    <tr>

                    <td
                        colSpan="19"
                        style={{ height: "80px" }}
                    ></td>

                    </tr>

                ) : (

                    enrolledCourses.map(
                    (course, index) => (

                        <tr key={course.no}>

                        <td>
                            {index + 1}
                        </td>

                        <td>

                            <button
                            className="cancel-btn"
                            onClick={() =>
                                handleCancel(course.no)
                            }
                            >
                            취소
                            </button>

                        </td>

                        <td>{course.department}</td>

                        <td className="red-text">
                            {course.code}
                        </td>

                        <td className="blue-text">
                            {course.name}
                        </td>

                        <td>{course.division}</td>

                        <td>{course.type}</td>

                        <td>{course.area}</td>

                        <td>{course.detail}</td>

                        <td>{course.credit}</td>

                        <td>{course.capacity}</td>

                        <td>

                            {liveCounts[course.no]||0}

                            </td>

                        <td className="red-text">
                            {course.cancelSeat}
                        </td>

                        <td>{course.time}</td>

                        <td>{course.classroom}</td>

                        <td>{course.professor}</td>

                        <td>{course.campus}</td>

                        <td>{course.classType}</td>

                        <td>{course.notice}</td>

                        </tr>

                    )
                    )

                )}

                </tbody>

            </table>

            </div>
        );
}

export default BattleEnrollment;