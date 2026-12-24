import { Suspense, useState } from "react";
import ClassTimer from "./components/ClassTimer";
import FunctionTimer from "./components/FunctionTimer";
import Stopwatch from "./components/Stopwatch";
import TodoList from "./components/TodoList";
import LocalStorage from "./LocalStorage";
import Debounce from "./components/Debounce";
import WindowSize from "./components/WindowSize";
import ThemeSwitcher from "./components/ThemeSwitcher";
import ScrollToTop from "./components/ScrollToTop";
import FormValidation from "./components/FormValidation";
import ClickError from "./components/ClickError";
import ErrorBoundary from "./components/ErrorBoundary";
import WidgetOne from "./components/WidgetOne";
import WidgetTwo from "./components/WidgetTwo";
import WidgetThree from "./components/WidgetThree";
import Skeleton from "./components/Skeleton";
import HeavyComponent from "./components/HeavyComponent";
import PortalExample from "./components/PortalExample";
import NoCleanup from "./components/NoCleanup";
import Dashboard from "./components/Dashboard";

function App() {
  const [showClass, setShowClass] = useState(true);
  const [showFunction, setShowFunction] = useState(true);

  return (
    <div>
      <div className="container mt-5">
        <h1 className="text-center text-primary">
          React Timer Project
        </h1>
        <div className="text-center mt-4">
          <button
            className="btn btn-success me-2"
            onClick={() => setShowClass(!showClass)}
          >
            Toggle Class Timer
          </button>
          <button
            className="btn btn-warning"
            onClick={() => setShowFunction(!showFunction)}
          >
            Toggle Function Timer
          </button>
        </div>

        {showClass && <ClassTimer />}
        {showFunction && <FunctionTimer />}

      </div>
      <hr />
      <div className="container py-5">
        <h1 className="text-center text-primary fw-bold mb-2">
          React Hooks Projects
        </h1>
        <p className="text-center text-muted mb-5">
          Stopwatch and To-Do List
        </p>
        <div className="row justify-content-center">

          <div className="col-lg-6 mb-4">
            <Stopwatch />
          </div>

          <div className="col-lg-6 mb-4">
            <TodoList />
          </div>

        </div>
      </div>
      <hr />
      <div className="container py-5">
        <h1 className="text-center text-primary fw-bold">
          Custom Hooks Projects
        </h1>

        <div className="row mt-4">

          <div className="col-lg-4 mb-4">
            <LocalStorage />
          </div>

          <div className="col-lg-4 mb-4">
            <Debounce />
          </div>

          <div className="col-lg-4 mb-4">
            <WindowSize />
          </div>

        </div>
      </div>

      <hr />

      <div className="container py-5">
        <h1 className="text-center text-primary fw-bold mb-4">
          Light & Dark Theme Project
        </h1>
        <ThemeSwitcher />
      </div>
      <hr />

      <FormValidation />
      <hr />

      <div className="container py-5">
        <h2 className="text-center text-primary">
          Scroll To Top Project
        </h2>

        <p className="text-center">
          Scroll down the page to see the button.
        </p>

        <div style={{ height: "200px" }}>
          <h4 className="text-center mt-5">
            Scroll down to see the Top button!
          </h4>
        </div>
      </div>
      <ScrollToTop />

      <div className="container py-5">

        <h1 className="text-center text-primary mb-4">
          React Error Boundary Project
        </h1>

        <ErrorBoundary name="Widget One">
          <WidgetOne />
        </ErrorBoundary>

        <ErrorBoundary name="Widget Two">
          <WidgetTwo />
        </ErrorBoundary>

        <ErrorBoundary name="Widget Three">
          <WidgetThree />
        </ErrorBoundary>



        <ClickError />

      </div>
      <hr />

      <div className="container py-5">

        <h1 className="text-center text-primary mb-4">
          Lazy Loading Project
        </h1>

        <Suspense fallback={<Skeleton />}>
          <HeavyComponent />
        </Suspense>

      </div>

      <hr />

      <PortalExample />

      <hr />

      <NoCleanup />

      <hr />

      <Dashboard />







    </div>
  );
}

export default App;
