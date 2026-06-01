import { useState } from "react";

function Wishlist() {

  /* localStorage에서 관심강좌 불러오기 */
  const [wishlist, setWishlist] = useState(() => {

    const saved =
      sessionStorage.getItem("wishlistCourses");

    return saved ? JSON.parse(saved) : [];
  });

  const [courseType, setCourseType] = useState("");
  const [department, setDepartment] = useState("");

  const [showTable, setShowTable] = useState(false);

  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  /* 조회 */
  const handleSearch = () => {

    if (!courseType) {

      setAlertMessage(
        "과목은 필수입력 항목입니다."
      );

      setShowAlert(true);

      return;
    }

    if (!department) {

      setAlertMessage(
        "개설학과전공은 필수입력 항목입니다."
      );

      setShowAlert(true);

      return;
    }

    setShowTable(true);
  };

  /* 신청 */
  const handleApply = (course) => {

    /* 이미 신청된 경우 */
    if (
      wishlist.find(
        (item) => item.no === course.no
      )
    ) {
      return;
    }

    /* 최대 30학점 */
    if (wishlist.length * 3 >= 30) {

      setAlertMessage(
        "관심강좌는 최대 30학점까지만 신청할 수 있습니다."
      );

      setShowAlert(true);

      return;
    }

    const updatedWishlist = [
      ...wishlist,
      course,
    ];

    setWishlist(updatedWishlist);

    /* localStorage 저장 */
    sessionStorage.setItem(
      "wishlistCourses",
      JSON.stringify(updatedWishlist)
    );

    setAlertMessage(
      "관심강좌가 신청되었습니다."
    );

    setShowAlert(true);
  };

  /* 취소 */
  const handleCancel = (courseNo) => {

    const updatedWishlist =
      wishlist.filter(
        (item) => item.no !== courseNo
      );

    setWishlist(updatedWishlist);

    /* localStorage 저장 */
    sessionStorage.setItem(
      "wishlistCourses",
      JSON.stringify(updatedWishlist)
    );

    setAlertMessage(
      "관심강좌 신청이 취소되었습니다."
    );

    setShowAlert(true);
  };

  /* 전체 강좌 */
  const courses = [...Array(100)].map((_, index) => {

    const number = index + 1;

    return {

      no: number,

      department: "AI융합학부",

      code:
        `LH000${String(
          100 + number
        ).padStart(3, "0")}`,

      name: `AI융합개론${number}`,

      division: String(number).padStart(3, "0"),

      type: "핵심전공",

      area: "1영역",

      credit: "3.0/3.0/0.0",

      capacity: 120,

      current: 45,

      time: "목/1-3",

      room: "성303",

      professor: "정교수",

      campus: "수정",

      classType: "일반",

      info: "[1학년 전공탐색]",
    };
  });

  /* 신청 안된 강좌만 */
  const availableCourses = courses
    .filter(
      (course) =>
        !wishlist.find((item) => item.no === course.no)
    )
    .map((course, index) => ({
      ...course,
      displayNo: index + 1,
    }));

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
          🏷️
        </span>

        <h1 className="page-title">
          관심강좌신청
        </h1>

      </div>

      {/* 검색영역 */}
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

            <option value="전공">
              전공
            </option>

          </select>

          <label>
            개설학과전공
          </label>

          <select
            className="department-select"
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)
            }
          >

            <option value="">
            </option>

            <option value="AI융합학부">
              AI융합학부
            </option>

          </select>

          <label>검색</label>

          <select>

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

      {/* 개설강좌 */}
      <div className="section-header">

        <div className="section-title">
          개설강좌
        </div>

        <div className="count">

          관심강좌(가능/신청)

          <input
            value="30"
            readOnly

            style={{
              width: "40px",
              marginLeft: "8px",
              marginRight: "4px",
              textAlign: "center",
            }}
          />

          /

          <input
            value={wishlist.length * 3}
            readOnly

            style={{
              width: "40px",
              marginLeft: "4px",
              textAlign: "center",
            }}
          />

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
                colSpan="18"
                style={{ height: "330px" }}
              ></td>

            </tr>

          ) : (

            availableCourses.map((course) => (

              <tr key={course.no}>

                <td>{course.displayNo}</td>

                <td>

                  <button
                    className="apply-btn"
                    onClick={() =>
                      handleApply(course)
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

                  <br />

                  (Introduction to AI Convergence)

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

                <td></td>

                <td>
                  {course.credit}
                </td>

                <td>
                  {course.capacity}
                </td>

                <td>
                  {course.current}
                </td>

                <td>
                  {course.time}
                </td>

                <td>
                  {course.room}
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
                  {course.info}
                </td>

              </tr>

            ))
          )}

        </tbody>

      </table>

      {/* 아래 간격 */}
      <div style={{ height: "40px" }}></div>

      {/* 관심강좌신청내역 */}
      <div className="section-header">

        <div className="section-title">
          관심강좌신청내역
        </div>

        <div className="count">
          [{wishlist.length}]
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
            <th>요일/교시</th>
            <th>강의실</th>
            <th>담당교수</th>
            <th>캠퍼스</th>
            <th>수업유형</th>
            <th>폐강여부</th>
            <th>수강안내 및 지정내용</th>
            <th>수강구분</th>

          </tr>

        </thead>

        <tbody>

          {wishlist.length === 0 ? (

            <tr>

              <td
                colSpan="20"
                style={{ height: "80px" }}
              ></td>

            </tr>

          ) : (

            wishlist.map((course,index) => (

              <tr key={course.no}>

                <td>{index+1}</td>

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

                <td></td>

                <td>
                  {course.credit}
                </td>

                <td>
                  {course.capacity}
                </td>

                <td>
                  {course.current}
                </td>

                <td>
                  {course.time}
                </td>

                <td>
                  {course.room}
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

                <td></td>

                <td>
                  {course.info}
                </td>

                <td>
                  관심강좌
                </td>

              </tr>

            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default Wishlist;