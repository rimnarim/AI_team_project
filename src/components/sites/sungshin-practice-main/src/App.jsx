import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";

import { useState } from "react";

/* 홈 */
import Home from "./pages/home/Home";

/* 연습모드 */
import CourseSearch
from "./pages/practice/CourseSearch";

import Wishlist
from "./pages/practice/Wishlist";

import Enrollment
from "./pages/practice/Enrollment";

/* 실전모드 */
import BattleMain
from "./pages/battle/BattleMain";

import BattleEnrollment
from "./pages/battle/BattleEnrollment";

/* 로고 */
import logo from "./assets/logo.png";

function App() {

  /* 로그인 상태 */
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  /* 로그인 팝업 */
  const [showLogin, setShowLogin] =
    useState(false);

  const [wishlistCourses, setWishlistCourses] =
    useState([]);

  const [enrolledCourses, setEnrolledCourses] =
    useState([]);

  return (

    <BrowserRouter>

      <Routes>

        {/* 홈 */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* 연습모드 */}
        <Route
          path="/practice/course"
          element={
            <Layout
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              wishlistCourses={wishlistCourses}
              setWishlistCourses={setWishlistCourses}
              enrolledCourses={enrolledCourses}
              setEnrolledCourses={setEnrolledCourses}
            >
              <CourseSearch />
            </Layout>
          }
        />

        <Route
          path="/practice/wishlist"
          element={
            <Layout
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              wishlistCourses={wishlistCourses}
              setWishlistCourses={setWishlistCourses}
              enrolledCourses={enrolledCourses}
              setEnrolledCourses={setEnrolledCourses}
            >
              <Wishlist />
            </Layout>
          }
        />

        <Route
          path="/practice/enrollment"
          element={
            <Layout
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              wishlistCourses={wishlistCourses}
              setWishlistCourses={setWishlistCourses}
              enrolledCourses={enrolledCourses}
              setEnrolledCourses={setEnrolledCourses}
            >
              <Enrollment />
            </Layout>
          }
        />

        {/* 실전모드 */}
        <Route
          path="/battle"
          element={
            <Layout
              isBattle={true}
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              wishlistCourses={wishlistCourses}
              setWishlistCourses={setWishlistCourses}
              enrolledCourses={enrolledCourses}
              setEnrolledCourses={setEnrolledCourses}
            >
              <BattleMain />
            </Layout>
          }
        />

        <Route
          path="/battle/course"
          element={
            <Layout
              isBattle={true}
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              wishlistCourses={wishlistCourses}
              setWishlistCourses={setWishlistCourses}
              enrolledCourses={enrolledCourses}
              setEnrolledCourses={setEnrolledCourses}
            >
              <CourseSearch />
            </Layout>
          }
        />

        <Route
          path="/battle/wishlist"
          element={
            <Layout
              isBattle={true}
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              wishlistCourses={wishlistCourses}
              setWishlistCourses={setWishlistCourses}
              enrolledCourses={enrolledCourses}
              setEnrolledCourses={setEnrolledCourses}
            >
              <Wishlist />
            </Layout>
          }
        />

        <Route
          path="/battle/enrollment"
          element={
            <Layout
              isBattle={true}
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
              showLogin={showLogin}
              setShowLogin={setShowLogin}
              wishlistCourses={wishlistCourses}
              setWishlistCourses={setWishlistCourses}
              enrolledCourses={enrolledCourses}
              setEnrolledCourses={setEnrolledCourses}
            >
              <BattleEnrollment />
            </Layout>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

/* ========================= */
/* 공통 레이아웃 */
/* ========================= */

function Layout({

  children,
  isBattle,

  isLoggedIn,
  setIsLoggedIn,

  showLogin,
  setShowLogin,

  wishlistCourses,
  setWishlistCourses,

  enrolledCourses,
  setEnrolledCourses,

}) {

  /* 로그인 입력값 */
  const [id, setId] =
    useState("");

  const [pw, setPw] =
    useState("");

  const [userId, setUserId] =
    useState("");

  /* 강제 튕김 오류 */
  const [fatalError, setFatalError] =
    useState(false);

  /* 로그인 */
  const handleLogin = () => {

    if (
      id.trim() === "" ||
      pw.trim() === ""
    ) {

      alert(
        "ID/비밀번호는 필수 입력 항목입니다."
      );

      return;
    }

    setIsLoggedIn(true);

    setUserId(id);

    setShowLogin(false);

    setId("");

    setPw("");
  };

  /* 랜덤 서버 튕김 */
  const randomCrash = () => {

    const chance = Math.random();

    /* 1% 확률 */
    if (chance < 0.01) {

      setFatalError(true);

      setIsLoggedIn(false);

      setUserId("");

      setWishlistCourses([]);

      setEnrolledCourses([]);

      sessionStorage.removeItem(
        "wishlistCourses"
      );

      sessionStorage.removeItem(
        "enrolledCourses"
      );
    }
  };

  return (

    <div className="app">

      {/* 치명적 오류 */}
      {fatalError && (

        <div className="server-down-overlay">

          <div className="server-down-box">

            <div className="server-error-title">
              시스템 오류 발생
            </div>

            <div className="server-error-text">

              서버 연결이 끊어졌습니다.
              <br />
              다시 로그인해주세요.

            </div>

            <button
              className="confirm-btn"
              onClick={() => {

                setFatalError(false);

                window.location.href = "/";
              }}
            >
              확인
            </button>

          </div>

        </div>

      )}

      {/* 로그인 팝업 */}
      {showLogin && (

        <div className="login-overlay">

          <div className="login-page">

            <div className="login-page-title">
              LOGIN
            </div>

            <div className="login-container">

              <div className="login-guide">

                성신인(재학생, 교직원)은 성신 포탈 시스템
                ID/PW로 로그인해 주세요.
                <br />
                예비학부생 ID는 수험번호이며 비밀번호는
                주민등록번호 뒤 7자리입니다.

              </div>

              <div className="login-form-wrap">

                <div className="login-inputs">

                  <input
                    type="text"
                    placeholder="아이디를 입력하세요."
                    value={id}
                    onChange={(e) =>
                      setId(e.target.value)
                    }
                    onKeyDown={(e) => {

                      if (e.key === "Enter") {
                        handleLogin();
                      }
                    }}
                  />

                  <input
                    type="password"
                    placeholder="비밀번호를 입력하세요."
                    value={pw}
                    onChange={(e) =>
                      setPw(e.target.value)
                    }
                    onKeyDown={(e) => {

                      if (e.key === "Enter") {
                        handleLogin();
                      }
                    }}
                  />

                </div>

                <button
                  className="big-login-btn"
                  onClick={handleLogin}
                >
                  로그인
                </button>

              </div>

              <button
                className="go-main-btn"
                onClick={() => {

                  setShowLogin(false);

                  window.location.href =
                    isBattle
                      ? "/battle/course"
                      : "/practice/course";
                }}
              >
                초기화면으로 이동
              </button>

            </div>

          </div>

        </div>

      )}

      {/* 상단바 */}
      <header className="topbar">

        <div className="top-left">

          <img
            src={logo}
            alt="성신여대 로고"
            className="school-logo"
          />

          {!isLoggedIn ? (

            <button
              className="login-mini-btn"
              onClick={() =>
                setShowLogin(true)
              }
            >
              로그인
            </button>

          ) : (

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >

              <div
                style={{
                  color: "white",
                  fontSize: "13px",
                }}
              >
                {userId}님
              </div>

              <button
                className="logout-btn"
                onClick={() => {

                  setIsLoggedIn(false);

                  setUserId("");

                  setWishlistCourses([]);

                  setEnrolledCourses([]);

                  sessionStorage.removeItem(
                    "wishlistCourses"
                  );

                  sessionStorage.removeItem(
                    "enrolledCourses"
                  );
                }}
              >
                로그아웃
              </button>

            </div>

          )}

        </div>

      </header>

      {/* 전체 내용 */}
      <div className="content">

        {/* 사이드바 */}
        <aside className="sidebar">

          {!isBattle ? (

            <>
              <NavLink
                end
                to="/practice/course"
                className={({ isActive }) =>
                  isActive
                    ? "menu active-menu"
                    : "menu"
                }
              >
                개설강좌조회
              </NavLink>

              <NavLink
                end
                to={
                  isLoggedIn
                    ? "/practice/wishlist"
                    : "/practice/course"
                }
                onClick={(e) => {

                  if (!isLoggedIn) {

                    e.preventDefault();

                    setShowLogin(true);
                  }

                  randomCrash();
                }}
                className={({ isActive }) =>
                  isActive
                    ? "menu active-menu"
                    : "menu"
                }
              >
                관심강좌신청
              </NavLink>

              <NavLink
                end
                to={
                  isLoggedIn
                    ? "/practice/enrollment"
                    : "/practice/course"
                }
                onClick={(e) => {

                  if (!isLoggedIn) {

                    e.preventDefault();

                    setShowLogin(true);
                  }

                  randomCrash();
                }}
                className={({ isActive }) =>
                  isActive
                    ? "menu active-menu"
                    : "menu"
                }
              >
                수강신청
              </NavLink>
            </>

          ) : (

            <>
              <NavLink
                end
                to="/battle/course"
                className={({ isActive }) =>
                  isActive
                    ? "menu active-menu"
                    : "menu"
                }
              >
                개설강좌조회
              </NavLink>

              <NavLink
                end
                to={
                  isLoggedIn
                    ? "/battle/wishlist"
                    : "/battle/course"
                }
                onClick={(e) => {

                  if (!isLoggedIn) {

                    e.preventDefault();

                    setShowLogin(true);
                  }

                  randomCrash();
                }}
                className={({ isActive }) =>
                  isActive
                    ? "menu active-menu"
                    : "menu"
                }
              >
                관심강좌신청
              </NavLink>

              <NavLink
                end
                to={
                  isLoggedIn
                    ? "/battle/enrollment"
                    : "/battle/course"
                }
                onClick={(e) => {

                  if (!isLoggedIn) {

                    e.preventDefault();

                    setShowLogin(true);
                  }

                  randomCrash();
                }}
                className={({ isActive }) =>
                  isActive
                    ? "menu active-menu"
                    : "menu"
                }
              >
                수강신청연습
              </NavLink>
            </>

          )}

          <NavLink
            end
            to="/"
            className="menu"
          >
            홈으로
          </NavLink>

        </aside>

        {/* 메인 */}
        <main className="main">

          {children}

        </main>

      </div>

    </div>
  );
}

export default App;