import { useState } from "react";

function CourseSearch() {

  const [organization, setOrganization] = useState("");
  const [semester, setSemester] = useState("");
  const [courseType, setCourseType] = useState("");
  const [targetCourse, setTargetCourse] = useState("");
  const [department, setDepartment] = useState("");

  const [showTable, setShowTable] = useState(false);

  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const handleSearch = () => {

    setShowTable(false);

    if (!organization) {
      setAlertMessage("조직분류는 필수입력 항목입니다.");
      setShowAlert(true);
      return;
    }

    if (!semester) {
      setAlertMessage("학기는 필수입력 항목입니다.");
      setShowAlert(true);
      return;
    }

    if (!courseType) {
      setAlertMessage("과목구분은 필수입력 항목입니다.");
      setShowAlert(true);
      return;
    }

    if (!targetCourse) {
      setAlertMessage("대상과정은 필수입력 항목입니다.");
      setShowAlert(true);
      return;
    }

    if (!department) {
      setAlertMessage("개설학과전공은 필수입력 항목입니다.");
      setShowAlert(true);
      return;
    }

    setShowTable(true);
  };

  return (
    <div>

      {/* 알림창 */}
      {showAlert && (
        <div className="alert-overlay">

          <div className="alert-box">

            <div className="alert-header">

              <span>알림!</span>

              <button
                className="close-btn"
                onClick={() => setShowAlert(false)}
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
                onClick={() => setShowAlert(false)}
              >
                확인
              </button>

            </div>

          </div>

        </div>
      )}

      {/* 페이지 제목 */}
      <div className="page-header">

        <span className="title-icon">
          🔖
        </span>

        <span className="page-title">
          개설강좌조회
        </span>

      </div>

      {/* 검색영역 */}
      <div className="search-area">

        {/* 1줄 */}
        <div className="search-row">

          <label>조직분류</label>

          <select
            value={organization}
            onChange={(e) => {
              setOrganization(e.target.value);
              setTargetCourse("");
              setShowTable(false);
            }}
          >

            <option value=""></option>

            <option value="대학">
              대학
            </option>

          </select>

          <label>학년도</label>

          <input value="2026" readOnly />

          <label>학기</label>

          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >

            <option value=""></option>

            <option value="1학기">
              1학기
            </option>

          </select>

          <label>과목구분</label>

          <select
            value={courseType}
            onChange={(e) => setCourseType(e.target.value)}
          >

            <option value=""></option>

            <option value="전공">
              전공
            </option>

          </select>

          <button
            className="search-btn"
            onClick={handleSearch}
          >
            🔍 조회
          </button>

        </div>

        {/* 2줄 */}
        <div className="search-row">

          <label>대상과정</label>

          <select
            value={targetCourse}
            onChange={(e) => setTargetCourse(e.target.value)}
          >

            <option value=""></option>

            {organization === "대학" && (
              <option value="학사과정">
                학사과정
              </option>
            )}

          </select>

          <label>개설학과전공</label>

          <select
            className="department-select"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >

            <option value=""></option>

            <option value="AI융합학부">
              AI융합학부
            </option>

          </select>

          <label>학수번호/교과목명</label>

          <input type="text" />

        </div>

        {/* 3줄 */}
        <div className="search-row">

          <label>이수구분</label>

          <select defaultValue="- 전체 -">

            <option>- 전체 -</option>

            <option>핵심전공</option>

          </select>

          <label>캠퍼스</label>

          <select defaultValue="수정">

            <option>수정</option>

          </select>

          <label>영역</label>

          <select defaultValue="- 전체 -">

            <option>- 전체 -</option>

            <option>1영역</option>

          </select>

          <label>교양+GeM</label>

          <select defaultValue="- 전체 -">

            <option>- 전체 -</option>

          </select>

        </div>

      </div>

      {/* 개설강좌 헤더 */}
      <div className="section-header">

        <div className="section-title">
          개설강좌
        </div>

        <div className="count">
          [ {showTable ? 100 : 0} ]
        </div>

      </div>

      {/* 테이블 */}
      <table className="course-table">

        <thead>

          <tr>

            <th>No</th>
            <th>개설학과전공</th>
            <th>학수번호</th>
            <th>교과목명</th>
            <th>분반</th>
            <th>이수구분</th>
            <th>영역</th>
            <th>교과세부</th>
            <th>학점/이론/실습</th>
            <th>수강정원</th>
            <th>학점교류</th>
            <th>시간표</th>
            <th>강의실</th>
            <th>담당교수</th>
            <th>캠퍼스</th>
            <th>수업유형</th>
            <th>수강안내 및 지정내용</th>

          </tr>

        </thead>

        <tbody>

          {showTable ? (

            [...Array(100)].map((_, index) => {

              const number = index + 1;

              const courseNumber =
                `LH000${String(100 + number).padStart(3, "0")}`;

              return (

                <tr key={number}>

                  <td>{number}</td>

                  <td>AI융합학부</td>

                  <td className="red-text">
                    {courseNumber}
                  </td>

                  <td className="blue-text">
                    AI융합개론{number}
                    <br />
                    (Introduction to AI Convergence)
                  </td>

                  <td>001</td>

                  <td>
                    핵심전공
                    <br />
                    (Core Major)
                  </td>

                  <td>
                    1영역
                    <br />
                    (1 Division)
                  </td>

                  <td></td>

                  <td>3.0/3.0/0.0</td>

                  <td>120</td>

                  <td></td>

                  <td>목/1-3</td>

                  <td>성303</td>

                  <td>정교수</td>

                  <td>수정</td>

                  <td>
                    일반
                    <br />
                    (General)
                  </td>

                  <td>
                    [1학년 전공탐색]
                    <br />
                    [GeM(공학과기술)]
                  </td>

                </tr>
              );
            })

          ) : (

            <tr>

              <td
                colSpan="17"
                style={{ height: "120px" }}
              >
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default CourseSearch;