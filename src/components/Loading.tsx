import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const isComplete = percent >= 100;
  useEffect(() => {
    if (!isComplete) return;
    const showWelcome = window.setTimeout(() => setLoaded(true), 600);
    const complete = window.setTimeout(() => setIsLoaded(true), 1600);
    return () => {
      window.clearTimeout(showWelcome);
      window.clearTimeout(complete);
    };
  }, [isComplete]);

  useEffect(() => {
    if (!isLoaded) return;
    const timer = window.setTimeout(() => {
      import("./utils/initialFX")
        .then((module) => module.initialFX())
        .catch((error) => console.error("Unable to start intro animation", error))
        .finally(() => setIsLoading(false));
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          VinceMariano
        </a>
        <div className={`loaderGame ${isLoaded && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>&nbsp; Software Engineer Student &nbsp;</span> <span>&nbsp; Web &amp; Mobile Developer &nbsp;</span>
            <span>&nbsp; Software Engineer Student &nbsp;</span> <span>&nbsp; Web &amp; Mobile Developer &nbsp;</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${isLoaded && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;
