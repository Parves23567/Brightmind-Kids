# Development Roadmap — BrightMind Kids

This roadmap outlines the systematic evolution from initial architecture to future school and national curriculum integrations.

---

### Phase 1: Foundation Setup (Completed)
- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 setup via `@tailwindcss/vite`
- Bilingual dictionary setup (বাংলা default, English switch)
- Git checkpoint and folder architecture

### Phase 2: Design System & Core Child Interface (Completed)
- Child-friendly rounded 3xl cards, pastel palettes, tactile buttons
- Navigation: হোম, শিখি, খেলি, পুরস্কার, আমার পরিচয়
- Daily goal progress tracker and resume learning card

### Phase 3: NCTB Class 1 & International Skills (Completed)
- NCTB subjects: আমার বাংলা বই, English for Today, প্রাথমিক গণিত
- International foundational skills: বিজ্ঞান ও পরিবেশ, সাধারণ জ্ঞান, যুক্তি, আর্ট, জীবন দক্ষতা, কোডিং
- Clear sample labeling to avoid unofficial curriculum hallucination

### Phase 4: Playable Educational Games & Quiz Engine (Completed)
- Real interactive games: Count Safari, Addition Garden, Memory Card Flip, Phonics Balloon Pop, Pattern Quest
- Smart Quiz Engine with audio feedback, hints, explanations, and mistake review

### Phase 5: Parent Portal, Routine Planner & Safety Controls (Completed)
- Arithmetic Parental Gate
- 7-day weekly study planner with bite-sized 10-15 min sessions
- Content CMS with draft-to-published approval status
- Screen time control and high-contrast modes

### Phase 6: PWA, Audio & Firebase Readiness (Completed)
- Service Worker caching for offline functionality
- Web Audio API zero-dependency sound effects
- Graceful Demo Mode when Firebase / AI credentials are absent
- Production-grade Firestore Security Rules

### Phase 7: Future Expansion (Upcoming after user approval)
1. User provides live Firebase Project credentials in `.env` to enable cloud sync.
2. Official NCTB e-textbook JSON integration for chapter-by-chapter exercises.
3. Voice recording and pronunciation assessment using Gemini Multimodal Live API.
