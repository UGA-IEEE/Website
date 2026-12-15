import { useEffect, useState } from "react";
import "./styles.css";
import AlumniPage from "./pages/AlumniPage";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ContactPage from "./pages/ContactPage";
import GalleryPage from "./pages/GalleryPage";
import HomePage from "./pages/HomePage";
import MemberDirectoryPage from "./pages/MemberDirectoryPage";
import ProgramsPage from "./pages/ProgramsPage";
import StaffPage from "./pages/StaffPage";
import {
  alumniMembers,
  alumniYearOptions,
  execBoardMembers,
  fycMembers,
  galleryYears,
  micromouseGalleryImages,
  programEventSections,
  programFycSections,
  programMicromouseSections,
  programMentorshipSections,
  programRccSections,
  staffMembersByYear,
} from "./data/siteContent";

const DEFAULT_ROUTE = "/";

function getPageFromHash() {
  const [route, query = ""] = window.location.hash.replace(/^#/, "").split("?");
  const legacyGallery = route.match(/^\/gallery-(25-26|26-27)$/);

  if (route === "/gallery" || legacyGallery) {
    const year = legacyGallery?.[1] ?? new URLSearchParams(query).get("year");
    const gallery = galleryYears.find(({ value }) => value === year) ?? galleryYears[0];
    return { route: "/gallery", gallery };
  }

  return { route: route || DEFAULT_ROUTE };
}

function renderRoute({ route, gallery }) {
  switch (route) {
    case "/exec-board":
      return (
        <MemberDirectoryPage
          eyebrow="25' - 26'"
          title="Meet Our Executive Board"
          members={execBoardMembers}
        />
      );
    case "/staff":
      return <StaffPage membersByYear={staffMembersByYear} />;
    case "/technical-teams":
      return <ProgramsPage
        eyebrow="Programs That Build Community And Experience"
        title="Programs"
        eventSections={programEventSections}
        micromouseSections={programMicromouseSections}
        micromouseImages={micromouseGalleryImages}
        fycSections={programFycSections}
        mentorshipSections={programMentorshipSections}
        rccSections={programRccSections}
      />;
    case "/fyc":
      return (
        <MemberDirectoryPage
          eyebrow="'25 - '26"
          title="Meet Our First-Year Council"
          members={fycMembers}
          showRoles={false}
          centerLastRowOfThree
        />
      );
    case "/mentors-mentees":
      return <ProgramsPage
        eyebrow="Programs That Build Community And Experience"
        title="Programs"
        eventSections={programEventSections}
        micromouseSections={programMicromouseSections}
        micromouseImages={micromouseGalleryImages}
        fycSections={programFycSections}
        mentorshipSections={programMentorshipSections}
        rccSections={programRccSections}
      />;
    case "/micromouse":
      return <ProgramsPage
        eyebrow="Programs That Build Community And Experience"
        title="Programs"
        eventSections={programEventSections}
        micromouseSections={programMicromouseSections}
        micromouseImages={micromouseGalleryImages}
        fycSections={programFycSections}
        mentorshipSections={programMentorshipSections}
        rccSections={programRccSections}
      />;
    case "/programs":
      return <ProgramsPage
        eyebrow="Programs That Build Community And Experience"
        title="Programs"
        eventSections={programEventSections}
        micromouseSections={programMicromouseSections}
        micromouseImages={micromouseGalleryImages}
        fycSections={programFycSections}
        mentorshipSections={programMentorshipSections}
        rccSections={programRccSections}
      />;
    case "/alumni":
      return (
        <AlumniPage
          title="Our Alumni"
          yearOptions={alumniYearOptions}
          members={alumniMembers}
        />
      );
    case "/contact":
      return <ContactPage />;
    case "/gallery":
      return <GalleryPage gallery={gallery} />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash);

  // Keep the selected page synchronized with hash navigation.
  useEffect(() => {
    const syncRoute = () => {
      setPage(getPageFromHash());
    };

    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  return (
    <div className="page">
      <Header route={page.route} galleryYear={page.gallery?.value} />
      {renderRoute(page)}
      <Footer />
    </div>
  );
}
