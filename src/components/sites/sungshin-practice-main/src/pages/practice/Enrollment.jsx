import { useState } from "react";

function Enrollment() {

  const [courseType, setCourseType] =
    useState("");

  const [searchType, setSearchType] =
    useState("- 전체 -");

  const [showTable, setShowTable] =
    useState(false);

  const [courses, setCourses] =
    useState([]);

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

  const [alertMessage, setAlertMessage] =
    useState("");

  const [showAlert, setShowAlert] =
    useState(false);

  /* 조회 */
  const handleSearch = () => {

    if (!courseType) {

      setAlertMessage(
        "과목은 필수입력 항목입니다."
      );

      setShowAlert(true);

      return;
    }

    /* 관심강좌 가져오기 */
    const saved =
      sessionStorage.getItem(
        "wishlistCourses"
      );

    const wishlistData =
      saved ? JSON.parse(saved) : [];

    setCourses(wishlistData);

    setShowTable(true);
  };

  /* 수강신청 */
  const handleEnroll = (course) => {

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

  /* 수강취소 */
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

      {/* 알림창 */}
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

      {/* 제목 */}
      <div className="page-header">

        <span className="title-icon">
          📝
        </span>

        <h1 className="page-title">
          수강신청
        </h1>

      </div>

      {/* 검색 영역 */}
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

      {/* 상단 상태바 */}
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

      {/* 개설강좌 */}
      <div className="section-header">

        <div className="section-title">
          개설강좌
        </div>

        <div className="count">
          [
          {
            courses.filter(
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

      {/* 첫 번째 테이블 */}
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
                      onClick={() =>
                        handleEnroll(course)
                      }
                    >
                      신청
                    </button>

                  </td>

                  <td>
                    {course.department}
                  </td>

                  <td className="red-text">
                    {course.code}
                  </td>

                  <td className="blue-text">
                    {course.name}
                  </td>

                  <td>
                    {course.division}
                  </td>

                  <td>
                    {course.type}
                  </td>

                  <td>
                    {course.area}
                  </td>

                  <td>
                    {course.detail}
                  </td>

                  <td>
                    {course.credit}
                  </td>

                  <td>
                    {course.capacity}
                  </td>

                  <td>
                    {course.current}
                  </td>

                  <td className="red-text">
                    {course.cancelSeat}
                  </td>

                  <td>
                    {course.time}
                  </td>

                  <td>
                    {course.classroom}
                  </td>

                  <td>
                    {course.professor}
                  </td>

                  <td>
                    {course.campus}
                  </td>

                  <td>
                    {course.classType}
                  </td>

                  <td>
                    {course.notice}
                  </td>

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

                  <td>
                    {course.department}
                  </td>

                  <td className="red-text">
                    {course.code}
                  </td>

                  <td className="blue-text">
                    {course.name}
                  </td>

                  <td>
                    {course.division}
                  </td>

                  <td>
                    {course.type}
                  </td>

                  <td>
                    {course.area}
                  </td>

                  <td>
                    {course.detail}
                  </td>

                  <td>
                    {course.credit}
                  </td>

                  <td>
                    {course.capacity}
                  </td>

                  <td>
                    {course.current}
                  </td>

                  <td className="red-text">
                    {course.cancelSeat}
                  </td>

                  <td>
                    {course.time}
                  </td>

                  <td>
                    {course.classroom}
                  </td>

                  <td>
                    {course.professor}
                  </td>

                  <td>
                    {course.campus}
                  </td>

                  <td>
                    {course.classType}
                  </td>

                  <td>
                    {course.notice}
                  </td>

                </tr>

              )
            )

          )}

        </tbody>

      </table>

    </div>
  );
}

export default Enrollment;