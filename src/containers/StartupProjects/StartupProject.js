import React, {useContext} from "react";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  const {isDark} = useContext(StyleContext);
  if (!bigProjects.display) {
    return null;
  }
  return (
    <Fade bottom duration={1000} fraction={0} distance="20px">
      <div className="main" id="projects">
        <div>
          <h2 className="skills-heading">{bigProjects.title}</h2>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>

          <div className="projects-container">
            {bigProjects.projects.map((project, i) => {
              return (
                <div
                  key={i}
                  className={
                    isDark
                      ? "dark-mode project-card project-card-dark"
                      : "project-card project-card-light"
                  }
                >
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.projectName}
                        loading="lazy"
                        decoding="async"
                        className="card-image"
                      ></img>
                    </div>
                  ) : null}
                  <div className="project-detail">
                    <h3
                      className={isDark ? "dark-mode card-title" : "card-title"}
                    >
                      {project.projectName}
                    </h3>
                    {project.role ? (
                      <p className="case-role">{project.role}</p>
                    ) : null}
                    <p
                      className={
                        isDark ? "dark-mode card-subtitle" : "card-subtitle"
                      }
                    >
                      {project.projectDesc}
                    </p>
                    {project.sections
                      ? project.sections.map((sec, j) => (
                          <div className="case-section" key={j}>
                            <h4
                              className={
                                isDark ? "dark-mode case-heading" : "case-heading"
                              }
                            >
                              {sec.title}
                            </h4>
                            <ul
                              className={
                                isDark ? "dark-mode case-list" : "case-list"
                              }
                            >
                              {sec.items.map((item, k) => (
                                <li key={k}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))
                      : null}
                    {project.stack ? (
                      <div className="case-stack">
                        {project.stack.map((t, k) => (
                          <span
                            key={k}
                            className={isDark ? "dark-mode case-chip" : "case-chip"}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {project.footerLink ? (
                      <div className="project-card-footer">
                        {project.footerLink.map((link, i) => {
                          return (
                            <a
                              key={i}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={
                                isDark ? "dark-mode project-tag" : "project-tag"
                              }
                            >
                              {link.name}
                            </a>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
