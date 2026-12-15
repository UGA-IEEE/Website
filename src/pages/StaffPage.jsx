import { useEffect, useState } from "react";
import LinkedinIcon from "../components/LinkedinIcon";

function MemberHeading({ profile }) {
  return (
    <div className="memberHeading">
      <h3>{profile.name ?? "To be announced"}</h3>
      {profile.linkedin ? (
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${profile.name} LinkedIn`}
          className="memberLinkedin"
        >
          <LinkedinIcon />
        </a>
      ) : (
        <span className="memberLinkedinPlaceholder">
          <LinkedinIcon />
        </span>
      )}
    </div>
  );
}

function MemberGrid({
  members = [],
  showRoles = true,
  centerLastRowOfThree = false,
  centerLastRowOfTwo = false,
  hidePortraits = false,
}) {
  return (
    <div
      className={`execBoardGrid${
        centerLastRowOfThree ? " execBoardGridCenterLastRowOfThree" : ""
      }${
        centerLastRowOfTwo ? " execBoardGridCenterLastRowOfTwo" : ""
      }`}
    >
      {members.map((member) => (
        <article key={member.id ?? member.name} className="memberCard">
          {!hidePortraits ? (
            <div className="memberPortrait">
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="memberImage"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 640px) 90vw, (max-width: 900px) 45vw, 25vw"
                />
              ) : null}
            </div>
          ) : null}

          <MemberHeading profile={member} />

          {showRoles && member.role ? <p className="memberRole">{member.role}</p> : null}
        </article>
      ))}
    </div>
  );
}

function UnavailableYearCard({ label }) {
  return (
    <div className="programCard">
      <p>The {label} role was not available during this year.</p>
    </div>
  );
}

export default function StaffPage({ membersByYear }) {
  const [selectedYear, setSelectedYear] = useState("26-27");
  const members = membersByYear[selectedYear];

  useEffect(() => {
    const scrollToStaffSection = () => {
      const hashValue = window.location.hash.replace(/^#/, "");
      const [, queryString = ""] = hashValue.split("?");
      const sectionId = new URLSearchParams(queryString).get("section");

      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const scrollTimer = window.setTimeout(scrollToStaffSection, 0);
    window.addEventListener("hashchange", scrollToStaffSection);

    return () => {
      window.clearTimeout(scrollTimer);
      window.removeEventListener("hashchange", scrollToStaffSection);
    };
  }, []);

  return (
    <main className="contentPage">
      <section
        className="programSection"
        id="exec-board"
        aria-labelledby="staff-exec-title"
      >
        <div className="staffSectionInner">
          <div className="yearToggle" role="tablist" aria-label="Staff years">
            <button
              type="button"
              role="tab"
              aria-selected={selectedYear === "25-26"}
              className={`yearButton ${
                selectedYear === "25-26" ? "isActive" : ""
              }`}
              onClick={() => setSelectedYear("25-26")}
            >
              &apos;25 - &apos;26
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedYear === "26-27"}
              className={`yearButton ${
                selectedYear === "26-27" ? "isActive" : ""
              }`}
              onClick={() => setSelectedYear("26-27")}
            >
              &apos;26 - &apos;27
            </button>
          </div>
          <div className="programIntro programIntroLeft">
            <h2 id="staff-exec-title">Executive Board</h2>
          </div>
          <MemberGrid members={members.execBoard} />
        </div>
      </section>

      <section
        className="staffScrollSection staffScrollSectionAlt"
        id="technical-teams"
        aria-labelledby="staff-technical-title"
      >
        <div className="staffSectionInner">
          <div className="programIntro programIntroLeft">
            <h2 id="staff-technical-title">Technical Leads</h2>
          </div>
          <MemberGrid members={members.technicalLeads} centerLastRowOfThree />
        </div>
      </section>

      <section
        className="staffScrollSection"
        id="fyc"
        aria-labelledby="staff-fyc-title"
      >
        <div className="staffSectionInner">
          <div className="programIntro programIntroLeft">
            <h2 id="staff-fyc-title">First-Year Council</h2>
          </div>
          <MemberGrid members={members.fyc} centerLastRowOfThree />
        </div>
      </section>

      <section
        className="staffScrollSection"
        id="mm"
        aria-labelledby="staff-mm-title"
      >
        <div className="staffSectionInner">
          <div className="programIntro programIntroLeft">
            <h2 id="staff-mm-title">MicroMouse</h2>
          </div>
          {members.microMouse ? (
            <MemberGrid members={members.microMouse} centerLastRowOfTwo hidePortraits />
          ) : (
            <div className="programCard">
              <h3>Coming soon</h3>
              <p>This section will contain the members of our MicroMouse competition team.</p>
            </div>
          )}
        </div>
      </section>

      <section
        className="staffScrollSection staffScrollSectionAlt"
        id="custom-computing"
        aria-labelledby="staff-custom-computing-title"
      >
        <div className="staffSectionInner">
          <div className="programIntro programIntroLeft">
            <h2 id="staff-custom-computing-title">Custom Computing</h2>
          </div>
          {members.customComputing ? (
            <MemberGrid members={members.customComputing} centerLastRowOfTwo />
          ) : (
            <UnavailableYearCard label="Custom Computing" />
          )}
        </div>
      </section>

    </main>
  );
}
