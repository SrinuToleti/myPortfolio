import React from "react";

function Hero() {
  return (
    <section className="d-flex flex-column justify-content-center align-items-center text-center vh-100 bg-dark text-white">
      <div className="container">
        <h1 className="display-3 fw-bold mb-3">
          Hi, I'm <span className="text-primary">Madhava</span>
        </h1>
        <p className="lead text-muted mb-4">
          A passionate <span className="text-info fw-semibold">Full Stack Developer</span> building modern, scalable apps.
        </p>
        <a href="#projects" className="btn btn-primary btn-lg shadow-lg">View My Work</a>
      </div>
    </section>
  );
}

export default Hero;
