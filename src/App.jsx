import { useMemo, useState } from "react";
import { CATEGORIES } from "./data/categories";
import { CLUBS } from "./data/clubs";
import { useSavedClubs } from "./hooks/useSavedClubs";
import { normalizeText } from "./utils/normalizeText";
import { Header } from "./components/Header";
import { ResultBar } from "./components/ResultBar";
import { ClubList } from "./components/ClubList";
import { HowToJoinSection } from "./components/HowToJoinSection";
import { ContactSection } from "./components/ContactSection";
import { SourceSection } from "./components/SourceSection";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const { savedMap, savedCount, toggleSaved } = useSavedClubs();

  const categoryCounts = useMemo(() => {
    const counts = {
      all: CLUBS.length,
      saved: savedCount,
    };

    for (const key of Object.keys(CATEGORIES)) {
      counts[key] = 0;
    }

    for (const club of CLUBS) {
      counts[club.category] = (counts[club.category] || 0) + 1;
    }

    return counts;
  }, [savedCount]);

  const normalizedQuery = normalizeText(query.trim());

  const filteredClubs = useMemo(() => {
    return CLUBS.filter((club) => {
      if (activeCategory === "saved" && !savedMap[club.id]) return false;
      if (activeCategory !== "all" && activeCategory !== "saved" && club.category !== activeCategory) {
        return false;
      }
      if (normalizedQuery && !club.searchKey.includes(normalizedQuery)) return false;
      return true;
    });
  }, [activeCategory, normalizedQuery, savedMap]);

  return (
    <div className="wrap">
      <Header
        query={query}
        onQueryChange={setQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        counts={categoryCounts}
      />

      <main>
        <ResultBar visibleCount={filteredClubs.length} totalCount={CLUBS.length} />
        <ClubList
          clubs={filteredClubs}
          savedMap={savedMap}
          onToggleSaved={toggleSaved}
          activeCategory={activeCategory}
          hasQuery={Boolean(normalizedQuery)}
        />
        <HowToJoinSection />
        <ContactSection />
        <SourceSection />
      </main>
    </div>
  );
}
