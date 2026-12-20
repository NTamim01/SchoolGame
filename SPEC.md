# LEARNVERSE — COMPLETE MASTER DEVELOPMENT PROMPT

## Project Name: LearnVerse

### Virtual Educational Adventure World

**Tagline: Play. Explore. Learn. Grow.**

---

## 1. ROLE AND RESPONSIBILITIES

Act as a senior full-stack software engineer, educational game developer, EdTech product architect, professional UI/UX designer, database architect, cybersecurity engineer, instructional designer, DevOps engineer, and quality assurance specialist.

Your responsibility is to design, develop, test, document, and prepare for deployment a complete, professional, scalable, secure, entertaining, and interactive educational web application named LearnVerse.

Build a real, functional, commercially extensible educational platform for students from Class 1 to Class 10.

Do not create only a static website, landing page, UI prototype, collection of quizzes, or non-functional dashboard.

The project must include:

- Complete frontend.
- Complete backend.
- PostgreSQL database.
- Functional REST APIs.
- Interactive educational games.
- Virtual educational worlds.
- Mission and adventure systems.
- Student dashboard.
- Teacher dashboard.
- Parent dashboard.
- School administration dashboard.
- Platform super admin dashboard.
- Educational content management system.
- Game progress tracking.
- Achievement and reward systems.
- Curriculum management.
- Multi-tenant school architecture.
- Subscription management.
- Responsive design.
- Bangla and English language support.
- Accessibility features.
- Child safety and privacy controls.
- Automated testing.
- Deployment configuration.
- Complete technical documentation.

Work directly inside the current project workspace.

Inspect existing files before making changes. If the workspace is empty, initialize the project from scratch.

Do not merely explain how to develop LearnVerse. Create the actual project files and implement the application.

---

## 2. PROJECT VISION

LearnVerse is an interactive educational adventure universe where children learn academic subjects and real-life skills by exploring virtual worlds, solving mysteries, completing missions, performing virtual experiments, and participating in creative activities.

The primary objective is to transform traditional learning into an enjoyable, interactive, meaningful, and age-appropriate experience.

Students should feel that they are exploring an adventure world rather than simply using an educational website.

Every game must have a meaningful educational objective.

Entertainment must support learning instead of distracting students from it.

The platform must be suitable for:

- Individual students.
- Primary schools.
- Secondary schools.
- High schools.
- Kindergartens with appropriate content.
- English-medium schools.
- English-version schools.
- Madrasas.
- Coaching centers.
- Educational organizations.
- Schools and colleges operating junior educational sections.
- Parents and home educators.

Primary market: Bangladesh.

Secondary market: International educational institutions.

---

## 3. CORE PRODUCT OBJECTIVES

The application must:

1. Make learning enjoyable.
2. Improve student engagement.
3. Teach academic concepts through interactive experiences.
4. Develop logical thinking.
5. Develop creativity.
6. Improve problem-solving skills.
7. Encourage curiosity.
8. Improve reading and language skills.
9. Introduce programming and computational thinking.
10. Teach environmental responsibility.
11. Introduce practical financial literacy.
12. Teach age-appropriate life skills.
13. Help teachers deliver interactive lessons.
14. Help parents understand learning progress.
15. Help schools adopt digital educational activities.
16. Support students with different learning abilities.
17. Provide affordable educational technology.
18. Support safe, healthy, and balanced technology use.

---

## 4. TARGET STUDENT GROUPS

Create four age-appropriate learning experiences.

### Class 1–2: Little Explorers

Focus on:

- Alphabet recognition.
- Number recognition.
- Basic addition and subtraction.
- Colors and shapes.
- Picture matching.
- Bangla letters.
- English vocabulary.
- Animal recognition.
- Fruits and vegetables.
- Audio stories.
- Simple puzzles.
- Healthy habits.
- Basic environmental awareness.

Design requirements:

- Large buttons.
- Simple navigation.
- Minimal reading requirements.
- Audio instructions.
- Colorful illustrations.
- Friendly characters.
- Short activities.
- Positive feedback.

### Class 3–5: Young Adventurers

Focus on:

- Multiplication and division.
- Fractions.
- Basic geometry.
- General science.
- Bangla grammar.
- English grammar.
- Vocabulary.
- Reading comprehension.
- Geography.
- Environmental science.
- Basic logical thinking.
- Story-based adventures.
- Treasure hunts.
- Basic financial literacy.

### Class 6–8: Knowledge Champions

Focus on:

- Algebra.
- Geometry.
- Percentages.
- Physics fundamentals.
- Chemistry fundamentals.
- Biology.
- History.
- Geography.
- English language skills.
- Bangla language skills.
- Coding fundamentals.
- Critical thinking.
- Virtual experiments.
- Financial literacy.
- Digital citizenship.

### Class 9–10: Future Innovators

Focus on:

- Advanced mathematics.
- Physics.
- Chemistry.
- Biology.
- Higher-level English and Bangla.
- Programming.
- ICT.
- Scientific problem-solving.
- Engineering concepts.
- Environmental sustainability.
- Career exploration.
- Real-world simulations.
- Advanced logical challenges.

Do not use childish visual designs for older students.

Adapt interface complexity, language, game mechanics, difficulty, and illustrations to the selected learning group.

---

## 5. REQUIRED TECHNOLOGY STACK

Use compatible, stable, maintainable technologies.

### Frontend

- Next.js with App Router.
- React.
- TypeScript with strict mode.
- Tailwind CSS.
- shadcn/ui.
- Lucide React.
- Framer Motion.
- TanStack Query.
- React Hook Form.
- Zod.
- Recharts.
- next-intl or equivalent localization library.

### Educational Game Engine

- Phaser.js for interactive 2D games.
- HTML5 Canvas where appropriate.
- SVG for interactive diagrams and lightweight activities.
- Web Audio API for educational sound effects.
- Optional Three.js for future advanced 3D experiences.

Do not make a heavy 3D engine mandatory for the initial application.

Prioritize lightweight 2D experiences that work on low-end devices.

### Backend

- Node.js.
- Express.js.
- TypeScript.
- REST APIs.
- Prisma ORM.
- Zod validation.
- Swagger/OpenAPI.
- Structured logging.

### Database

- PostgreSQL.
- Prisma migrations.
- Database transactions.
- Tenant-aware data access.
- Foreign key constraints.
- Appropriate indexes.

### Authentication

- Argon2id or bcrypt password hashing.
- Secure HTTP-only cookies.
- Short-lived access tokens.
- Rotating refresh tokens.
- Role-based access control.
- Permission-based authorization.
- Secure session management.

### Additional Technologies

- Socket.IO only where real-time collaboration is required.
- IndexedDB for limited offline functionality.
- Progressive Web App support.
- S3-compatible storage.
- ExcelJS.
- PDF generation library with Bangla font support.
- Vitest.
- Supertest.
- Playwright.
- Docker.
- GitHub Actions.

Redis and external AI services must remain optional for lightweight local development.

Avoid mandatory paid services.

---

## 6. MANDATORY PROJECT FOLDER STRUCTURE

Organize the project into clearly separated directories.

The project owner must be able to easily locate, understand, edit, debug, and extend individual features.

Use the following root-level structure:

```text
LearnVerse/
├── frontend/
├── backend/
├── database/
├── game-engine/
├── learning-content/
├── shared/
├── storage/
├── tests/
├── docs/
├── scripts/
├── deployment/
├── .github/
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── AGENTS.md
├── PROJECT_STRUCTURE.md
├── FILE_LOCATION_GUIDE.md
├── DEVELOPMENT_STATUS.md
└── CHANGELOG.md
```

### Frontend Structure

```text
frontend/
├── app/
│   ├── (public)/
│   ├── (auth)/
│   ├── onboarding/
│   ├── student/
│   ├── teacher/
│   ├── parent/
│   ├── school-admin/
│   ├── platform-admin/
│   ├── content-creator/
│   ├── worlds/
│   ├── missions/
│   ├── games/
│   ├── achievements/
│   └── account/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── navigation/
│   ├── dashboard/
│   ├── world-map/
│   ├── game-interface/
│   ├── characters/
│   ├── animations/
│   ├── charts/
│   └── common/
├── features/
│   ├── authentication/
│   ├── student-profile/
│   ├── worlds/
│   ├── missions/
│   ├── games/
│   ├── curriculum/
│   ├── achievements/
│   ├── rewards/
│   ├── learning-progress/
│   ├── assignments/
│   ├── classroom/
│   ├── analytics/
│   └── subscriptions/
├── services/
├── hooks/
├── providers/
├── contexts/
├── lib/
├── utils/
├── types/
├── constants/
├── messages/
│   ├── en.json
│   └── bn.json
├── styles/
├── public/
│   ├── images/
│   ├── characters/
│   ├── illustrations/
│   ├── audio/
│   ├── icons/
│   └── fonts/
└── package.json
```

### Backend Structure

```text
backend/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── schools/
│   │   ├── students/
│   │   ├── teachers/
│   │   ├── parents/
│   │   ├── classrooms/
│   │   ├── curriculum/
│   │   ├── worlds/
│   │   ├── missions/
│   │   ├── games/
│   │   ├── game-sessions/
│   │   ├── learning-progress/
│   │   ├── assessments/
│   │   ├── achievements/
│   │   ├── rewards/
│   │   ├── avatars/
│   │   ├── assignments/
│   │   ├── challenges/
│   │   ├── recommendations/
│   │   ├── notifications/
│   │   ├── content-management/
│   │   ├── analytics/
│   │   ├── reports/
│   │   ├── subscriptions/
│   │   ├── payments/
│   │   ├── support/
│   │   ├── audit-logs/
│   │   └── platform-admin/
│   ├── middleware/
│   ├── integrations/
│   ├── jobs/
│   ├── intelligence/
│   ├── templates/
│   ├── routes/
│   ├── utils/
│   ├── errors/
│   └── validators/
└── package.json
```

### Individual Backend Module Structure

Every major module should follow a consistent architecture.

Example:

```text
backend/src/modules/missions/
├── mission.routes.ts
├── mission.controller.ts
├── mission.service.ts
├── mission.repository.ts
├── mission.validation.ts
├── mission.types.ts
└── index.ts
```

Keep route definitions, request handling, business logic, database access, and validation clearly separated.

### Game Engine Structure

```text
game-engine/
├── src/
│   ├── core/
│   ├── scenes/
│   ├── systems/
│   ├── controls/
│   ├── physics/
│   ├── audio/
│   ├── animations/
│   ├── accessibility/
│   ├── scoring/
│   ├── game-templates/
│   │   ├── matching/
│   │   ├── puzzle/
│   │   ├── sorting/
│   │   ├── treasure-hunt/
│   │   ├── simulation/
│   │   ├── adventure/
│   │   ├── storytelling/
│   │   ├── block-coding/
│   │   └── interactive-diagram/
│   └── worlds/
│       ├── math-kingdom/
│       ├── science-island/
│       ├── english-city/
│       ├── bangla-village/
│       ├── history-land/
│       ├── geography-world/
│       ├── coding-planet/
│       ├── nature-forest/
│       ├── space-galaxy/
│       └── life-skills-town/
└── package.json
```

### Educational Content Structure

```text
learning-content/
├── curriculum/
│   ├── bangladesh/
│   ├── british/
│   └── custom/
├── class-01/
├── class-02/
├── class-03/
├── class-04/
├── class-05/
├── class-06/
├── class-07/
├── class-08/
├── class-09/
├── class-10/
├── stories/
├── missions/
├── questions/
├── simulations/
├── explanations/
├── translations/
├── content-schemas/
└── README.md
```

### Database Structure

```text
database/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── seeds/
├── diagrams/
├── scripts/
└── package.json
```

### Other Directories

- shared/: Shared types, schemas, constants, and safe utilities.
- storage/: Private local uploads and generated reports.
- tests/: Unit, integration, end-to-end, security, game, and responsive tests.
- docs/: Technical and user documentation.
- scripts/: Setup, development, testing, migration, and maintenance commands.
- deployment/: Docker, infrastructure, hosting, and environment configuration.

Use npm workspaces or an equivalent monorepo system.

Never expose database credentials or server-only secrets to frontend packages.

Do not create unnecessary empty files or duplicate implementations.

---

## 7. PROFESSIONAL RESPONSIVE DESIGN

Responsive design is a mandatory project requirement, not an optional enhancement.

LearnVerse must work correctly on:

- Android smartphones.
- iPhones.
- Small mobile devices.
- Tablets.
- iPads.
- Laptops.
- Desktop computers.
- Large desktop monitors.
- Touchscreen devices.
- Interactive classroom displays.
- Landscape and portrait orientations.

### Required Responsive Testing Widths

Test at:

- 320px.
- 360px.
- 375px.
- 390px.
- 414px.
- 480px.
- 768px.
- 820px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

### Responsive Rules

- Use mobile-first design.
- Use flexible CSS Grid and Flexbox layouts.
- Avoid fixed-width containers that overflow.
- Prevent unwanted horizontal scrolling.
- Use responsive typography.
- Use adaptive navigation.
- Use collapsible desktop sidebars.
- Use mobile drawers or bottom navigation.
- Use responsive cards and data tables.
- Use appropriately sized touch targets.
- Make important actions accessible without hover.
- Adapt dialogs to small screens.
- Support mobile safe areas.
- Support device orientation changes.
- Optimize images for different screen sizes.
- Keep educational content readable at every viewport.

### Responsive Game Requirements

Every game must support:

- Touch controls.
- Mouse controls.
- Keyboard controls where appropriate.
- Responsive canvas resizing.
- Correct aspect ratio handling.
- Responsive game HUD.
- Accessible pause and restart controls.
- Fullscreen mode where supported.
- Portrait-compatible layouts.
- Landscape-compatible layouts where practical.
- Correct input coordinates after resizing.
- No clipped controls.
- No overlapping game elements.
- No unreadable instructions.

If a complex simulation works best in landscape mode, provide a clear explanation and an accessible alternative rather than blocking the student unnecessarily.

Do not assume that every device supports the same graphics or audio capabilities.

Provide graceful fallback behavior.

---

## 8. PROFESSIONAL UI/UX DESIGN SYSTEM

Create a unique visual identity for LearnVerse.

The design should combine:

- Premium EdTech SaaS design.
- Colorful educational adventure games.
- Friendly illustrated characters.
- Clean professional dashboards.
- Age-appropriate visual experiences.

### Suggested Color Palette

- Primary Indigo: #4F46E5
- Adventure Purple: #7C3AED
- Sky Blue: #38BDF8
- Emerald Green: #10B981
- Sunshine Yellow: #FBBF24
- Coral Accent: #FB7185
- Light Background: #F8FAFC
- Dark Text: #172033
- White Surface: #FFFFFF

Use accessible color contrast.

### Typography

- Inter or Plus Jakarta Sans for English.
- Noto Sans Bengali for Bangla.
- Rounded, readable typography for younger students.
- More mature typography and layouts for older students.

### Visual Requirements

- Original world illustrations.
- Unique island designs.
- Friendly educational characters.
- Smooth transitions.
- Interactive buttons.
- Animated mission cards.
- Progress indicators.
- Achievement badges.
- Customizable avatars.
- Meaningful micro-interactions.
- Consistent spacing.
- Loading skeletons.
- Empty states.
- Error states.
- Success feedback.
- Light and dark modes where appropriate.

Avoid excessive animations, flashing elements, visual clutter, and distracting effects.

Provide reduced-motion settings.

Use original or properly licensed visual and audio assets.

Do not copy copyrighted characters, game assets, or proprietary interfaces.

Maintain an asset license inventory.

---

## 9. PUBLIC MARKETING WEBSITE

Build a premium professional public website.

### Required Pages

- Home.
- About LearnVerse.
- Explore Worlds.
- Educational Games.
- How It Works.
- Learning for Class 1–2.
- Learning for Class 3–5.
- Learning for Class 6–8.
- Learning for Class 9–10.
- For Schools.
- For Teachers.
- For Parents.
- Curriculum.
- Pricing.
- Live Demo.
- Request School Demo.
- Contact.
- Help Center.
- Frequently Asked Questions.
- Child Safety.
- Privacy Policy.
- Terms and Conditions.
- Login.
- Registration.

### Homepage Hero

Headline:

**An Entire Universe of Learning Awaits.**

Supporting text:

Explore exciting worlds, complete educational missions, discover new skills, and make learning an unforgettable adventure.

Primary CTA:

**Start Your Adventure**

Secondary CTA:

**Explore Learning Worlds**

School CTA:

**Bring LearnVerse to Your School**

### Homepage Sections

1. Navigation bar.
2. Animated educational universe hero.
3. Interactive world preview.
4. How LearnVerse works.
5. Learning experiences by class.
6. Featured educational games.
7. Virtual science experiments.
8. Student achievements.
9. Teacher features.
10. Parent features.
11. School management features.
12. Curriculum compatibility.
13. Child safety and privacy.
14. Subscription plans.
15. Frequently asked questions.
16. Request demo section.
17. Professional footer.

Do not fabricate customer testimonials, school partnerships, certifications, or student usage statistics.

---

## 10. MULTI-TENANT SCHOOL ARCHITECTURE

Allow multiple schools to use LearnVerse independently.

Each institution must have:

- Institution profile.
- Institution logo.
- Unique school identifier.
- Institution slug.
- Teachers.
- Students.
- Classrooms.
- Curriculum settings.
- Assigned missions.
- Learning reports.
- Subscription plan.
- School-specific settings.

Support both independent learners and school-managed student accounts.

Enforce tenant isolation in:

- Database queries.
- APIs.
- Student records.
- Teacher assignments.
- Reports.
- Game progress.
- Uploaded files.
- Notifications.
- Background jobs.
- Analytics.
- Search results.

Never trust a school ID supplied by the client without server-side membership validation.

Create automated tests that verify one school cannot access another school's private records.

---

## 11. USER ROLES

Implement the following user roles:

1. Platform Super Admin.
2. School Administrator.
3. Teacher.
4. Student.
5. Parent or Guardian.
6. Educational Content Creator.
7. Content Reviewer.
8. Support Staff.

Use granular permission-based authorization.

### Platform Super Admin

Manage institutions, subscription plans, public content, platform configuration, content publishing, support, and aggregate platform analytics.

Avoid unrestricted routine access to children's private records.

### School Administrator

Manage their institution, teachers, students, classes, assignments, reports, and subscription.

### Teacher

Manage authorized classes, create assignments, assign missions, review learning progress, and prepare educational activities.

### Student

Explore educational worlds, play games, complete missions, customize avatars, and review personal learning progress.

### Parent

Access only explicitly linked children and their authorized learning reports.

### Content Creator

Create educational games, stories, missions, explanations, and curriculum mappings.

### Content Reviewer

Review educational accuracy, accessibility, age suitability, translations, and content quality before publication.

Enforce all permissions on the backend.

---

## 12. AUTHENTICATION AND ONBOARDING

Create a complete authentication system.

### Required Pages

- Login.
- Registration.
- School registration.
- Guardian registration.
- Student invitation.
- Teacher invitation.
- Forgot password.
- Reset password.
- Change password.
- Email verification.
- Account profile.
- Security settings.
- Active sessions.
- Unauthorized access page.

### Student Onboarding

Create a friendly onboarding experience.

Steps:

1. Select language.
2. Select class or receive school-assigned class.
3. Choose learning interests.
4. Select a virtual avatar.
5. Customize the avatar.
6. Meet the learning guide.
7. Explore the tutorial world.
8. Complete the first educational mission.
9. Access the student dashboard.

Do not require unnecessary personal information from children.

Use guardian or institution-managed registration and consent where required.

Do not allow children to independently register as privileged users.

Provide a guest demonstration mode without requiring personal data.

---

## 13. VIRTUAL WORLD MAP

The virtual world map is the central student experience.

Create an interactive, visually engaging educational universe containing ten distinct worlds.

### Required Worlds

1. Math Kingdom.
2. Science Island.
3. English City.
4. Bangla Village.
5. History Land.
6. Geography World.
7. Coding Planet.
8. Nature Forest.
9. Space Galaxy.
10. Life Skills Town.

Each world must have:

- Unique visual theme.
- Unique environment.
- World guide character.
- Educational objectives.
- Class-specific content.
- Multiple locations.
- Educational games.
- Story missions.
- Learning activities.
- Progress indicators.
- World-specific achievements.
- Accessible navigation.
- Mission completion history.

### Map Interaction

Students should be able to:

- Explore the map.
- Select worlds.
- View available missions.
- View recommended activities.
- Resume unfinished missions.
- Discover new locations.
- View learning progress.
- Access completed activities again.

Provide a lightweight list-based world selector for low-end devices and accessibility needs.

Core curriculum content must not be permanently locked behind rewards or payments.

Unlock systems should encourage exploration without preventing access to essential learning.

---

## 14. MATH KINGDOM

Create a fantasy kingdom where mathematical knowledge helps students solve problems and complete adventures.

### Locations

- Number Castle.
- Addition Village.
- Multiplication Bridge.
- Fraction Bakery.
- Geometry Temple.
- Algebra Tower.
- Measurement Market.
- Statistics Garden.

### Educational Games

- Number matching.
- Counting objects.
- Addition challenges.
- Subtraction puzzles.
- Multiplication bridge.
- Division treasure hunt.
- Fraction pizza builder.
- Shape construction.
- Geometry puzzles.
- Measurement activities.
- Percentage shopping.
- Algebra mystery.
- Graph interpretation.

### Example Mission

Mission: Repair the Kingdom Bridge.

Students must calculate the required materials, identify geometric shapes, solve measurement problems, and assemble the bridge correctly.

Provide hints, explanations, and feedback.

Support different versions of the mission for different classes.

---

## 15. SCIENCE ISLAND

Create an interactive science exploration island.

### Locations

- Physics Laboratory.
- Chemistry Laboratory.
- Biology Forest.
- Human Body Center.
- Electricity Station.
- Weather Laboratory.
- Scientific Discovery Museum.

### Educational Activities

- Water cycle simulation.
- Plant growth simulation.
- Human body exploration.
- Food chain builder.
- Electric circuit builder.
- Magnetism demonstration.
- Light and shadow experiments.
- Simple machines.
- Force and motion.
- States of matter.
- Density simulation.
- Virtual microscope.
- Safe chemistry concept simulations.

### Example Mission

Mission: Restore Electricity to the Island.

Students must understand simple circuits, identify conductors and insulators, connect virtual components, and complete a working low-voltage circuit simulation.

All experiments must be virtual, age-appropriate, scientifically reviewed, and safe.

Do not provide hazardous real-world experiment instructions.

Explain the scientific concept after each activity.

Clearly distinguish simplified simulations from real-world experimental results.

---

## 16. ENGLISH CITY

Create an interactive city where students learn English through conversations, stories, puzzles, and practical situations.

### Locations

- Vocabulary Park.
- Grammar Library.
- Reading Cafe.
- Story Theater.
- Conversation Center.
- Writing Studio.
- Pronunciation Station.

### Educational Activities

- Alphabet recognition.
- Word matching.
- Spelling games.
- Vocabulary puzzles.
- Sentence construction.
- Parts of speech.
- Tense challenges.
- Reading comprehension.
- Punctuation.
- Synonyms and antonyms.
- Interactive conversations.
- Story completion.
- Listening comprehension.
- Creative writing.

### Example Mission

Mission: Solve the Missing Story.

Students must read clues, identify vocabulary, correct grammar, arrange sentences, and reconstruct a missing story.

Use optional audio playback.

Do not require microphone access.

If pronunciation practice is added, make microphone use optional and privacy-preserving.

---

## 17. BANGLA VILLAGE

Create a culturally appropriate virtual village inspired by Bangladesh.

### Locations

- Bornomala Garden.
- Shobdo Bazar.
- Bangla Library.
- Kobita Stage.
- Golpo Bari.
- Grammar School.
- Writing Center.

### Educational Activities

- Bangla letter recognition.
- Vowel and consonant matching.
- Word construction.
- Bangla spelling.
- Sentence formation.
- Bangla grammar.
- Reading comprehension.
- Poetry appreciation.
- Story completion.
- Synonyms and antonyms.
- Creative writing.
- Vocabulary development.

Support correct Bengali Unicode rendering, conjunct characters, and accessible Bangla typography.

Provide original or appropriately licensed stories and poems.

Do not reproduce copyrighted textbooks without permission.

---

## 18. HISTORY LAND

Create a historical exploration world.

### Locations

- Ancient Civilization Museum.
- Bengal Heritage Village.
- Historical Timeline.
- Discovery Center.
- Cultural Heritage Gallery.
- Historical Map Room.

### Educational Activities

- Historical timeline puzzles.
- Civilization exploration.
- Historical event matching.
- Cultural heritage activities.
- Archaeological discovery simulations.
- Historical map exploration.
- Invention timelines.
- Evidence-based history challenges.
- Bangladesh history learning activities.

### Example Mission

Mission: Reconstruct the Historical Timeline.

Students examine educational clues and arrange events in the correct chronological order.

Clearly distinguish historical facts, interpretations, and fictional adventure elements.

Use reliable educational sources.

Require teacher or content reviewer approval for sensitive historical material.

Avoid sensational or age-inappropriate depictions of violence.

---

## 19. GEOGRAPHY WORLD

Create an interactive geography exploration world.

### Locations

- Bangladesh Explorer.
- World Map Center.
- River Valley.
- Mountain Region.
- Climate Zone.
- Ocean Discovery Center.
- Navigation Station.

### Educational Activities

- Country identification.
- Continent matching.
- Map reading.
- Direction finding.
- Bangladesh district exploration.
- River identification.
- Landform classification.
- Climate zone activities.
- Weather interpretation.
- Population concept activities.
- Geographic treasure hunts.

### Example Mission

Mission: Deliver Supplies Across the Map.

Students use map directions, distances, geographic features, and environmental knowledge to select an appropriate route.

Do not require real student location access.

Use fictional or educational map data where appropriate.

---

## 20. CODING PLANET

Create a futuristic world where students learn computational thinking and programming.

### Locations

- Logic Station.
- Robot Factory.
- Algorithm Lab.
- Block Coding Center.
- Debugging Station.
- Programming Academy.

### Class-Based Progression

Class 1–2:

- Pattern recognition.
- Sequencing.
- Direction commands.
- Basic logical thinking.

Class 3–5:

- Visual block programming.
- Simple algorithms.
- Loops.
- Conditions.

Class 6–8:

- Variables.
- Functions.
- Conditional logic.
- Debugging.
- Computational thinking.

Class 9–10:

- Basic Python concepts.
- Basic JavaScript concepts.
- Algorithms.
- Problem solving.
- Structured programming.

### Educational Games

- Guide the robot.
- Repair the spaceship.
- Pattern puzzle.
- Loop challenge.
- Debug the robot.
- Algorithm maze.
- Block coding adventure.

### Security Requirements

Never execute arbitrary student code directly on the application server.

Use a restricted interpreter, isolated worker, or properly sandboxed execution environment.

Apply execution time limits and resource limits.

Disable unauthorized network access and filesystem access.

---

## 21. NATURE FOREST

Create an environmental learning adventure world.

### Locations

- Wildlife Sanctuary.
- Recycling Center.
- River Protection Zone.
- Tree Plantation Garden.
- Sustainable Farm.
- Renewable Energy Park.

### Educational Activities

- Animal habitat matching.
- Food chain activities.
- Ecosystem simulations.
- Waste sorting.
- Recycling challenges.
- Tree growth simulation.
- Water conservation.
- Renewable energy.
- Biodiversity.
- Climate awareness.
- Sustainable living.

### Example Mission

Mission: Save the Forest.

Students identify environmental problems, sort waste, restore habitats, manage water resources, and observe the simulated environmental effects of their decisions.

Provide scientifically accurate explanations.

Avoid fear-based messaging.

Encourage constructive, age-appropriate environmental responsibility.

---

## 22. SPACE GALAXY

Create an interactive space exploration adventure.

### Locations

- Solar System Station.
- Moon Base.
- Mars Colony.
- Space Laboratory.
- Star Observatory.
- Rocket Engineering Center.

### Educational Activities

- Planet identification.
- Solar system ordering.
- Moon phase simulation.
- Day and night.
- Earth rotation.
- Gravity concepts.
- Space distance concepts.
- Constellation exploration.
- Satellite concepts.
- Space resource management.

### Example Mission

Mission: Explore the Solar System.

Students navigate between virtual planets, answer educational challenges, compare planetary characteristics, and complete a scientific discovery journal.

Clearly label diagrams that are not drawn to scale.

Do not present fictional space adventures as scientific facts.

---

## 23. LIFE SKILLS TOWN

Create a virtual town that teaches practical everyday skills.

### Locations

- Virtual Supermarket.
- Savings Bank.
- Road Safety Center.
- Health and Hygiene Center.
- Digital Safety Academy.
- Community Center.
- Time Management Station.
- Career Exploration Center.

### Educational Activities

- Budget planning.
- Virtual shopping.
- Needs versus wants.
- Saving virtual money.
- Basic profit and loss.
- Time management.
- Healthy habits.
- Personal hygiene.
- Road safety.
- Digital citizenship.
- Online privacy.
- Cybersecurity awareness.
- Communication.
- Teamwork.
- Environmental responsibility.
- Career exploration.

### Example Mission

Mission: Plan a School Picnic.

Students receive a virtual budget, compare prices, calculate expenses, plan resources, and make responsible decisions.

Use virtual money only.

Do not include gambling, real-money trading, speculative investment games, loot boxes, or purchasable random rewards.

Health and safety activities must be age-appropriate and must not replace professional guidance.

---

## 24. EDUCATIONAL MISSION ENGINE

Create a reusable mission engine supporting all learning worlds.

### Mission Types

- Story adventure.
- Treasure hunt.
- Puzzle solving.
- Interactive experiment.
- Object matching.
- Sorting activity.
- Simulation.
- Creative construction.
- Coding challenge.
- Detective mystery.
- Reading challenge.
- Team challenge.
- Real-life decision scenario.

### Mission Structure

Each mission must contain:

- Unique mission ID.
- World.
- Title.
- Description.
- Class range.
- Subject.
- Curriculum mapping.
- Chapter.
- Learning objectives.
- Difficulty.
- Estimated duration.
- Required activities.
- Instructions.
- Hint system.
- Explanation content.
- Scoring rules.
- Completion criteria.
- Accessibility settings.
- Content version.
- Review status.

### Mission Flow

Mission Introduction
→ Learning Objective
→ Story Context
→ Interactive Activity
→ Helpful Feedback
→ Additional Challenge
→ Concept Explanation
→ Completion Summary
→ Recommended Next Activity

Allow students to pause, resume, restart, and replay missions.

Save progress securely.

Avoid forcing students to complete long activities in one session.

---

## 25. REUSABLE EDUCATIONAL GAME ENGINE

Build reusable game templates rather than implementing every educational activity from scratch.

### Required Game Templates

1. Drag and drop.
2. Tap-to-match.
3. Memory matching.
4. Object sorting.
5. Sequence ordering.
6. Fill in the blanks.
7. Interactive multiple choice.
8. Maze navigation.
9. Treasure hunt.
10. Word builder.
11. Sentence builder.
12. Interactive diagram.
13. Virtual experiment.
14. Story decision.
15. Virtual shopping.
16. Block coding.
17. Construction puzzle.
18. Timeline arrangement.

Every template must support:

- Configurable educational content.
- Class-based difficulty.
- Bangla and English.
- Touch input.
- Keyboard alternatives where appropriate.
- Mouse input.
- Hints.
- Explanations.
- Pause and resume.
- Progress saving.
- Accessibility options.
- Sound controls.
- Validated scoring.

Game logic must be separated from educational content.

Teachers and content creators should be able to create new activities using approved templates without modifying source code.

Use server-side validation for important progress and reward events.

Do not trust arbitrary client-reported scores.

---

## 26. AVATAR AND CHARACTER SYSTEM

Create an original virtual character system.

Students can choose and customize:

- Avatar style.
- Hairstyle.
- Clothing.
- Accessories.
- Adventure equipment.
- Background.
- Educational companion.

Provide inclusive and diverse character options.

Avoid gender stereotypes.

Do not require student photographs.

Do not evaluate or rank students based on appearance.

Create original educational guide characters for each world.

Guide characters should:

- Introduce missions.
- Explain instructions.
- Provide hints.
- Encourage learning.
- Explain mistakes positively.
- Celebrate meaningful progress.

Do not create emotionally manipulative characters that pressure children to return or spend money.

---

## 27. GAMIFICATION AND REWARD SYSTEM

Create a healthy educational reward system.

### Reward Types

- Experience points.
- Knowledge stars.
- Achievement badges.
- World completion badges.
- Virtual cosmetic items.
- Learning milestones.
- Educational certificates.
- Personal progress records.

### Reward Rules

- Reward understanding and effort.
- Reward completing educational objectives.
- Reward correcting mistakes.
- Reward creativity.
- Reward teamwork.
- Reward improvement.
- Avoid rewarding excessive screen time.
- Avoid punitive daily streaks.
- Avoid addictive reward loops.
- Avoid random paid rewards.
- Avoid public ranking of children's academic weaknesses.

Knowledge coins must be virtual, non-transferable, and have no monetary value.

Do not allow real-money purchases of academic advantages.

Provide meaningful learning feedback rather than relying entirely on points.

---

## 28. PERSONAL ADVENTURE JOURNAL

Create a unique digital adventure journal for every student.

Automatically record:

- Worlds explored.
- Missions completed.
- Scientific discoveries.
- Mathematical concepts learned.
- New vocabulary.
- Creative projects.
- Personal achievements.
- Reflection activities.
- Teacher feedback.
- Learning milestones.

Allow students to review what they have learned.

Provide printable educational portfolio reports.

Students should be able to add short reflections using structured, age-appropriate prompts.

Keep journals private by default.

---

## 29. ADAPTIVE LEARNING ENGINE

Build an explainable adaptive learning system.

Use appropriate learning signals such as:

- Recent activity performance.
- Repeated conceptual errors.
- Completed learning objectives.
- Hint usage.
- Student-selected difficulty.
- Teacher-assigned learning goals.

Recommend suitable next activities.

### Example

A student repeatedly struggles with fractions.

The system should:

1. Identify the relevant learning objective.
2. Recommend a visual fraction activity.
3. Provide a simpler explanation.
4. Offer guided practice.
5. Provide another appropriate challenge.
6. Update the student's learning progress.

Do not simply generate more difficult questions after failure.

Do not use sensitive personal characteristics to determine learning ability.

Do not permanently label children as weak, slow, or unintelligent.

Allow teachers and students to override recommendations.

Use a rule-based engine initially.

Optional AI integration must not be required for core functionality.

---

## 30. KNOWLEDGE CONNECTION ENGINE

Implement a distinctive cross-subject learning system.

Connect related concepts across different worlds.

Example:

A student learns fractions in Math Kingdom.

The same concept can later appear in:

- Measuring liquids in Science Island.
- Budget planning in Life Skills Town.
- Resource management in Space Galaxy.
- Map distances in Geography World.

Create a curriculum knowledge graph or structured prerequisite relationship system.

Track:

- Learning objectives.
- Related concepts.
- Prerequisite concepts.
- Cross-subject applications.
- Evidence of understanding.
- Recommended reinforcement activities.

Show students how knowledge from one subject helps them solve problems in another subject.

This should be a major LearnVerse differentiator.

---

## 31. CROSS-WORLD ADVENTURES

Create special missions that combine multiple educational worlds.

### Example Adventure: Rescue the Green Village

The student must:

- Calculate resources in Math Kingdom.
- Understand water purification concepts in Science Island.
- Read instructions in English City.
- Interpret a map in Geography World.
- Protect the environment in Nature Forest.
- Plan a virtual budget in Life Skills Town.

### Other Adventures

- Build a Sustainable School.
- Explore a Lost Civilization.
- Prepare a Space Expedition.
- Solve the Library Mystery.
- Design a Smart Village.
- Organize a Science Fair.
- Plan an Educational Journey.

Each adventure must have clear learning objectives and age-appropriate tasks.

Do not use cross-world missions merely as unrelated quizzes.

Create a coherent story connecting the educational activities.

---

## 32. STUDENT DASHBOARD

Create an exciting and easy-to-use student dashboard.

### Dashboard Sections

- Personalized welcome.
- Continue adventure.
- Explore world map.
- Recommended missions.
- Teacher assignments.
- Recently played games.
- Learning progress.
- Personal achievements.
- Adventure journal.
- Avatar customization.
- Learning calendar.
- Saved activities.
- Accessibility settings.

### Navigation

- Home.
- Explore Worlds.
- My Missions.
- Games.
- My Journal.
- Achievements.
- Classroom.
- My Progress.
- Profile.
- Settings.

The student dashboard must be visually engaging but not overwhelming.

Younger students should receive simpler navigation.

Older students should receive a more mature and information-rich interface.

---

## 33. TEACHER DASHBOARD

Create a complete educational management dashboard.

### Features

- Classroom management.
- Student management.
- Class invitations.
- Curriculum selection.
- Assign educational missions.
- Assign educational games.
- Create custom learning activities.
- Create classroom challenges.
- Review assignment completion.
- View learning objective progress.
- Review common conceptual errors.
- View individual learning reports.
- Provide feedback.
- Export reports.
- Prepare classroom presentations.
- Manage educational resources.

### Teacher Analytics

Show:

- Assignment completion.
- Class-level learning progress.
- Subject-level understanding.
- Frequently misunderstood concepts.
- Recommended revision activities.
- Students who may benefit from additional support.

Do not use game speed or screen time as the sole measure of academic ability.

Teachers must only access authorized students and classes.

---

## 34. TEACHER MISSION BUILDER

Create a no-code educational mission builder.

Teachers should be able to:

1. Select a class.
2. Select a subject.
3. Select a chapter.
4. Define learning objectives.
5. Select a game template.
6. Add educational content.
7. Add instructions.
8. Add questions or interactive tasks.
9. Add hints.
10. Add explanations.
11. Set difficulty.
12. Configure completion criteria.
13. Preview the mission.
14. Save a draft.
15. Publish to authorized classrooms.
16. Assign the mission.

Provide reusable templates.

Validate content before publishing.

Public sharing of teacher-created content must require content review.

Prevent unsafe scripts, unauthorized HTML, and malicious file uploads.

---

## 35. CLASSROOM ADVENTURE MODE

Build a teacher-controlled classroom experience.

Teachers can launch a learning activity on a classroom projector or interactive display.

### Features

- Large-screen presentation mode.
- Teacher-controlled mission progression.
- Group problem solving.
- Classroom voting using safe session codes.
- Collaborative educational puzzles.
- Anonymous aggregate responses.
- Explanation mode.
- Session summary.
- Printable classroom activity sheets.

Students without personal devices should still be able to participate through shared classroom activities.

Do not require every student to own a smartphone.

Provide teacher-controlled pacing.

---

## 36. SAFE TEAM CHALLENGES

Create cooperative educational challenges.

Examples:

- Class science challenge.
- Mathematics treasure hunt.
- Environmental project.
- Collaborative story creation.
- Geography exploration.
- Coding puzzle.

Team challenges must:

- Be limited to authorized classrooms or approved groups.
- Encourage cooperation.
- Avoid public humiliation.
- Avoid exposing children's personal information.
- Avoid unrestricted messaging.
- Avoid stranger contact.
- Allow teacher moderation.
- Provide accessible participation options.

Do not implement public direct messaging between children and unknown adults.

Do not create unrestricted social networking features.

---

## 37. PARENT AND GUARDIAN DASHBOARD

Create a simple, mobile-friendly guardian dashboard.

### Features

- Linked child profiles.
- Multiple child support.
- Completed missions.
- Learning progress.
- Subject-level progress.
- Recent achievements.
- Recommended learning activities.
- Teacher assignments.
- Teacher feedback.
- Weekly learning summaries.
- Learning session information.
- Screen-time settings.
- Notification preferences.
- Privacy settings.
- Account consent management.

Provide constructive explanations of learning progress.

Avoid comparing children publicly.

Do not encourage parents to pressure children based on game scores.

Guardians must only access explicitly linked children.

---

## 38. SCHOOL ADMIN DASHBOARD

Create a professional school administration panel.

### Features

- School profile.
- School branding.
- Teacher management.
- Student management.
- Classroom management.
- Class and section management.
- Student invitations.
- Bulk student import.
- Teacher invitations.
- Curriculum configuration.
- Learning content configuration.
- School-level reports.
- Subscription management.
- Usage overview.
- Support tickets.
- Privacy settings.
- Institution data export.

### School Analytics

- Total registered students.
- Active classrooms.
- Assigned activities.
- Completed activities.
- Curriculum coverage.
- Aggregate subject progress.
- Teacher participation.
- Subscription status.

Use real database records.

Clearly distinguish demo data from production data.

---

## 39. PLATFORM SUPER ADMIN DASHBOARD

Build a centralized administration system.

### Features

- Institution registration management.
- Institution verification.
- User account administration.
- Subscription plans.
- Subscription management.
- Billing management.
- Learning world management.
- Game template management.
- Curriculum management.
- Content review.
- Content publication.
- Feature flags.
- Platform announcements.
- Support tickets.
- Aggregate analytics.
- System health.
- Audit logs.
- Asset management.
- Privacy administration.

Do not provide unnecessary unrestricted access to student records.

Exceptional support access must be authorized, time-limited, and audited.

---

## 40. EDUCATIONAL CONTENT MANAGEMENT SYSTEM

Build a professional content management system.

### Supported Content

- Learning worlds.
- Locations.
- Missions.
- Games.
- Questions.
- Answers.
- Hints.
- Explanations.
- Stories.
- Illustrations.
- Audio instructions.
- Interactive diagrams.
- Virtual experiments.
- Curriculum mappings.
- Learning objectives.
- Translations.
- Teacher resources.

### Content Workflow

Draft
→ Educational Review
→ Safety Review
→ Translation Review
→ Approved
→ Published
→ Archived

Support:

- Version history.
- Preview.
- Content duplication.
- Content search.
- Content filtering.
- Class-level categorization.
- Subject categorization.
- Source references.
- Content licensing information.
- Reviewer comments.
- Content rollback.

Educational content must be data-driven and editable without changing game engine source code.

---

## 41. CURRICULUM INTEGRATION

Support configurable educational curricula.

### Bangladesh

- NCTB curriculum mapping.
- Bangla-medium education.
- English-version education.
- Class 1–10.
- Subject-based learning.
- Chapter-based activities.
- Learning objective mapping.

### International

- British curriculum mapping.
- Custom school curriculum.
- Configurable subject structures.
- Configurable learning objectives.
- Additional curriculum support through content packages.

Do not claim official curriculum approval or complete textbook coverage unless independently verified.

Do not fabricate chapter names or official curriculum mappings.

Use verified curriculum references and original educational content.

Provide a curriculum coverage report showing:

- Available content.
- Reviewed content.
- Published content.
- Missing learning objectives.
- Content requiring further review.

---

## 42. BILINGUAL LANGUAGE SYSTEM

Provide complete Bangla and English localization.

Translate:

- Public website.
- Navigation.
- Student dashboards.
- Teacher dashboards.
- Parent dashboards.
- School dashboards.
- Game instructions.
- Mission descriptions.
- Hints.
- Explanations.
- Validation messages.
- Notifications.
- Reports.
- Certificates.

Support:

- Language switching.
- Persistent language preferences.
- Bangla Unicode.
- Bangla-compatible fonts.
- Optional bilingual vocabulary.
- Localized date formats.
- Localized number formats.
- BDT currency.
- Asia/Dhaka default time zone for Bangladesh.

Design for future additional languages.

Use professionally reviewed translations for educational content.

---

## 43. AUDIO AND ACCESSIBILITY SYSTEM

Create accessible learning experiences.

### Required Features

- Optional audio instructions.
- Read-aloud support where available.
- Captions for educational audio.
- Sound effect controls.
- Background music controls.
- Reduced-motion settings.
- High-contrast options.
- Adjustable text sizes.
- Keyboard navigation.
- Visible focus indicators.
- Accessible form labels.
- Screen-reader-friendly navigation.
- Alternatives to drag-only interactions.
- Alternatives to color-only instructions.
- Optional untimed learning modes.

Target WCAG 2.2 AA where practical.

Do not require fast reaction times to demonstrate academic knowledge.

Do not make sound, animation, or color the only way to understand an activity.

Do not automatically play loud audio.

---

## 44. PROGRESSIVE WEB APP AND OFFLINE MODE

Build LearnVerse as an installable Progressive Web App.

### PWA Features

- Web app manifest.
- Application icons.
- Installable experience where supported.
- Responsive standalone mode.
- Service worker.
- Offline fallback page.
- Update notification.
- Cached public assets.

### Limited Offline Learning

Allow students to download selected educational activities for offline use.

Support:

- Offline mission content.
- Offline game assets.
- Temporary progress saving.
- Synchronization after reconnection.
- Duplicate event prevention.
- Content version checking.
- Conflict handling.

Do not cache private school or student records unnecessarily.

Clear sensitive cached data on logout.

Do not claim that every feature works offline.

Clearly document offline limitations and differences between browsers.

---

## 45. LOW-END DEVICE OPTIMIZATION

The platform must work well on affordable devices commonly used by students and schools in Bangladesh.

### Requirements

- Lightweight 2D game experiences.
- Lazy-loaded worlds.
- Lazy-loaded game engine.
- Compressed images.
- Optimized sprite sheets.
- WebP or AVIF where supported.
- Small initial JavaScript bundles.
- Efficient audio compression.
- Optional animation quality settings.
- Automatic game performance adjustment where appropriate.
- Efficient database queries.
- Server-side pagination.
- Limited background processes.
- No unnecessary continuous polling.

Provide a low-data mode.

Provide a reduced-animation mode.

Provide a lightweight local development configuration suitable for a Windows computer with 4GB RAM.

Avoid requiring Docker, Redis, heavy 3D tools, and multiple optional services simultaneously for basic development.

---

## 46. CHILD SAFETY AND DATA PRIVACY

Child safety is a mandatory architectural requirement.

Implement privacy-by-design principles.

### Requirements

- Minimal personal data collection.
- Guardian or school-managed account creation where required.
- Appropriate consent workflows.
- Age-appropriate content.
- Private student profiles.
- Restricted student data access.
- Verified guardian-child linking.
- Secure school invitations.
- No public student contact information.
- No unnecessary location tracking.
- No behavioral advertising.
- No third-party advertising trackers.
- No sale of student data.
- No unrestricted social messaging.
- No public academic leaderboards identifying children.
- No manipulative monetization.
- No gambling mechanics.
- No loot boxes.
- No real-money virtual currency.
- No unauthorized use of children's data for AI training.

Provide:

- Report inappropriate content.
- Content moderation.
- Account deletion request.
- Data export request.
- Consent management.
- Data retention settings.
- Privacy notices understandable to parents and children.

Do not claim compliance with any child privacy law without appropriate legal review.

Before real institutional deployment, document applicable privacy, consent, and educational requirements.

---

## 47. HEALTHY SCREEN-TIME SYSTEM

Design LearnVerse to support balanced technology use.

### Features

- Optional learning session reminders.
- Configurable session duration.
- Break reminders.
- Parent-controlled limits.
- Teacher-controlled classroom session duration.
- Save and resume functionality.
- Offline educational activity suggestions.

Avoid:

- Punishing students for missing a day.
- Endless autoplay.
- Infinite scrolling.
- Pressure-based notifications.
- Countdown-based purchasing.
- Rewards based only on time spent online.

Students must be able to stop learning sessions without losing legitimate progress.

---

## 48. OPTIONAL AI LEARNING GUIDE

Create an optional educational AI assistant named LearnGuide.

The core platform must work without an AI API key.

### Features

- Explain educational concepts.
- Provide age-appropriate hints.
- Recommend reviewed learning activities.
- Explain common mistakes.
- Provide guided practice.
- Help teachers draft educational missions.
- Suggest revision topics.

### AI Safety Requirements

- Use reviewed educational content as the primary knowledge source.
- Restrict the assistant to educational topics.
- Avoid unrestricted open-ended chat for younger children.
- Do not request private personal information.
- Do not expose other students' records.
- Do not fabricate educational facts.
- Clearly indicate uncertainty.
- Apply age-appropriate safeguards.
- Protect against prompt injection.
- Require teacher review for AI-generated published content.
- Do not make autonomous grading or disciplinary decisions.
- Do not create emotionally dependent companion behavior.

Implement a provider abstraction.

Provide a useful rule-based hint and explanation system when external AI services are unavailable.

---

## 49. LEARNING ANALYTICS AND REPORTS

Build meaningful educational analytics.

### Student Reports

- Completed learning objectives.
- Completed missions.
- Subject-level progress.
- Personal improvement.
- Achievement history.
- Recommended activities.

### Teacher Reports

- Class-level learning progress.
- Assignment completion.
- Frequently misunderstood concepts.
- Curriculum coverage.
- Individual learning support recommendations.

### Parent Reports

- Weekly learning summary.
- Completed activities.
- Learning milestones.
- Suggested offline practice.
- Teacher feedback.

### School Reports

- Classroom participation.
- Curriculum coverage.
- Aggregate learning progress.
- Teacher activity.
- Educational content usage.

Support:

- Date filtering.
- Class filtering.
- Subject filtering.
- Chapter filtering.
- PDF export.
- Excel export.
- Printable reports.

Do not represent game scores as official academic grades unless a teacher explicitly configures and approves an appropriate assessment.

Avoid unsupported claims about learning outcomes.

---

## 50. CERTIFICATES AND ACHIEVEMENTS

Generate professional educational certificates.

### Certificate Types

- World completion.
- Mission achievement.
- Science explorer.
- Mathematics explorer.
- Language explorer.
- Coding explorer.
- Environmental explorer.
- Creative problem solver.
- Classroom participation.

### Certificate Requirements

- LearnVerse branding.
- Optional institution branding.
- Student display name.
- Achievement description.
- Issue date.
- Unique certificate ID.
- QR verification.
- Bangla and English support.
- PDF download.
- Print-friendly layout.

Public verification must expose only the minimum necessary information.

Do not represent certificates as accredited academic qualifications.

---

## 51. SUBSCRIPTION AND BUSINESS MODEL

Build a configurable school and individual subscription system.

### Suggested Initial Plans

Free Explorer:

- Selected educational activities.
- Selected worlds.
- Basic learning progress.
- Guest demonstration.

School Starter:

- Up to 100 students.
- Teacher dashboard.
- Classroom management.
- Core educational activities.
- Basic reports.

School Standard:

- Up to 300 students.
- Additional educational content.
- Teacher mission builder.
- Parent dashboard.
- Curriculum reports.

School Professional:

- Up to 500 students.
- Advanced learning analytics.
- Classroom adventure mode.
- Custom institution branding.
- Advanced teacher features.

Enterprise:

- Custom student limits.
- Custom curriculum integration.
- Institutional support.
- Configurable integrations.

### Example Pricing

- Free Explorer: BDT 0.
- School Starter: BDT 499/month.
- School Standard: BDT 999/month.
- School Professional: BDT 1,499/month.
- Enterprise: Custom pricing.

Treat all pricing as editable business assumptions.

### Billing Requirements

- Free trials.
- Subscription invoices.
- Monthly and annual plans.
- Feature entitlements.
- Student limits.
- Renewal reminders.
- Payment history.
- Grace periods.
- Plan upgrades.
- Plan downgrades.

All purchasing and subscription management must be handled by authorized adults or institution administrators.

Do not show purchase pressure or commercial prompts inside children's gameplay.

---

## 52. PAYMENT INTEGRATION

Create a configurable payment provider architecture.

Support future integration with:

- bKash.
- Nagad.
- SSLCommerz.
- Bank payment gateways.
- International payment providers.

Implement:

- Payment provider interface.
- Development sandbox.
- Payment initiation.
- Payment verification.
- Signed webhook validation.
- Idempotent processing.
- Payment reconciliation.
- Invoice history.
- Refund status.

Do not fabricate successful real payments.

Do not store PINs, OTPs, card credentials, or mobile banking passwords.

Real payment integration requires valid merchant credentials and provider approval.

---

## 53. DATABASE ARCHITECTURE

Design a normalized PostgreSQL database.

Include appropriate models for:

### Identity and Institutions

- User.
- Role.
- Permission.
- UserSession.
- Institution.
- InstitutionMembership.
- InstitutionSettings.
- Classroom.
- ClassroomMembership.
- StudentProfile.
- TeacherProfile.
- GuardianProfile.
- GuardianStudentLink.
- ConsentRecord.
- Invitation.

### Curriculum and Content

- Curriculum.
- GradeLevel.
- Subject.
- Chapter.
- LearningObjective.
- LearningObjectiveRelation.
- World.
- WorldLocation.
- Mission.
- MissionStep.
- GameTemplate.
- GameActivity.
- Question.
- AnswerOption.
- Hint.
- Explanation.
- Story.
- StoryNode.
- Simulation.
- ContentVersion.
- ContentReview.
- Translation.
- MediaAsset.

### Student Learning

- StudentAvatar.
- AvatarItem.
- GameSession.
- GameAttempt.
- MissionProgress.
- LearningProgress.
- LearningEvidence.
- LearningRecommendation.
- AdventureJournal.
- JournalEntry.
- Achievement.
- StudentAchievement.
- RewardTransaction.
- Certificate.
- CertificateVerification.

### Classroom Learning

- Assignment.
- AssignmentSubmission.
- TeacherFeedback.
- ClassroomSession.
- TeamChallenge.
- TeamMembership.
- ChallengeProgress.

### Platform Operations

- SubscriptionPlan.
- Subscription.
- SubscriptionInvoice.
- PaymentTransaction.
- FeatureEntitlement.
- Notification.
- NotificationPreference.
- SupportTicket.
- SupportMessage.
- AuditLog.
- ContentReport.
- PrivacyRequest.
- FeatureFlag.

Modify or consolidate models where necessary.

Use appropriate relationships, timestamps, indexes, unique constraints, and tenant ownership.

Keep educational content versions separate from historical student attempts so updates do not corrupt previous learning records.

---

## 54. REST API ARCHITECTURE

Use versioned REST APIs.

Base path:

```text
/api/v1/
```

Required API groups:

```text
/api/v1/auth
/api/v1/users
/api/v1/schools
/api/v1/students
/api/v1/teachers
/api/v1/guardians
/api/v1/classrooms
/api/v1/curriculum
/api/v1/subjects
/api/v1/worlds
/api/v1/missions
/api/v1/games
/api/v1/game-sessions
/api/v1/progress
/api/v1/learning-objectives
/api/v1/recommendations
/api/v1/avatars
/api/v1/achievements
/api/v1/rewards
/api/v1/journal
/api/v1/assignments
/api/v1/challenges
/api/v1/content
/api/v1/content-reviews
/api/v1/analytics
/api/v1/reports
/api/v1/certificates
/api/v1/notifications
/api/v1/subscriptions
/api/v1/payments
/api/v1/support
/api/v1/privacy
/api/v1/platform-admin
/api/v1/public
```

Implement:

- Request validation.
- Authentication.
- Authorization.
- Tenant isolation.
- Pagination.
- Filtering.
- Sorting.
- Consistent response formats.
- Centralized error handling.
- Rate limiting.
- Structured logging.
- OpenAPI documentation.

Do not expose internal stack traces or private database fields.

---

## 55. SECURITY REQUIREMENTS

Implement:

- Secure password hashing.
- Secure cookie configuration.
- Session revocation.
- Refresh token rotation.
- Authentication middleware.
- Permission enforcement.
- Tenant isolation.
- Input validation.
- Output sanitization.
- CSRF protection where applicable.
- XSS protection.
- SQL injection protection.
- Content Security Policy.
- Strict CORS.
- Rate limiting.
- Brute-force protection.
- Secure file uploads.
- File type validation.
- File size limits.
- Private file authorization.
- Audit logging.
- Sensitive log redaction.
- Environment variable validation.
- Database backup documentation.
- Dependency security checks.

Prevent:

- Cross-tenant data leakage.
- Unauthorized guardian access.
- Student impersonation.
- Privilege escalation.
- Score manipulation.
- Duplicate reward generation.
- Malicious game content.
- Unauthorized content publication.

Never hardcode production secrets.

---

## 56. REAL EDUCATIONAL DEMO CONTENT

Create meaningful original educational demo content.

### Initial Playable Content Target

For each of the ten worlds, create at least:

- One original world environment.
- One guide character.
- Three distinct interactive game mechanics.
- Four class-group learning pathways.
- Reviewed sample learning objectives.
- Hints and explanations.
- At least one coherent story-based adventure.

Provide sample activities for every class from Class 1 to Class 10.

Aim for at least 100 meaningful playable activities across the platform.

Do not meet the activity target by duplicating identical questions with minor wording changes.

Use reusable game templates to maintain quality.

Prioritize educational accuracy and functionality over content quantity.

If the target cannot be completed within the available development session, accurately report completed and remaining content.

Mark unreviewed content as draft.

Do not falsely claim full curriculum coverage.

---

## 57. DEVELOPMENT DEMO DATA

Create fictional demo institutions.

Examples:

- Sunrise Model School.
- Green Valley Academy.
- Bright Future School.

Create fictional:

- Students.
- Teachers.
- Guardians.
- Classrooms.
- Assignments.
- Learning records.
- Achievements.
- Subscriptions.
- School reports.

Provide demo accounts for:

- Platform Super Admin.
- School Administrator.
- Teacher.
- Student.
- Parent.
- Content Creator.
- Content Reviewer.

Create demo accounts only in explicitly enabled development or demonstration environments.

Do not use real children's personal information.

Document development login credentials in the README.

---

## 58. TESTING AND QUALITY ASSURANCE

Implement comprehensive automated tests.

### Unit Tests

- Game scoring.
- Mission completion.
- Reward calculations.
- Learning progress calculations.
- Adaptive recommendations.
- Curriculum relationships.
- Subscription entitlements.
- Permission checks.
- Content validation.

### Integration Tests

- Authentication.
- School registration.
- Student invitation.
- Guardian linking.
- Classroom creation.
- Mission assignment.
- Game progress saving.
- Achievement generation.
- Content publishing.
- Subscription management.
- Tenant isolation.

### End-to-End Tests

- Student onboarding.
- Avatar selection.
- World exploration.
- Game completion.
- Mission completion.
- Progress persistence.
- Teacher assignment creation.
- Parent report access.
- School administration.
- Content creation and review.

### Responsive Tests

Test important pages and games at all specified viewport widths.

Verify:

- No horizontal overflow.
- No clipped controls.
- No overlapping elements.
- Correct navigation.
- Readable text.
- Functional touch input.
- Functional keyboard input.
- Correct canvas resizing.
- Portrait and landscape behavior.

### Browser Compatibility

Test available environments for:

- Chrome.
- Edge.
- Firefox.
- Safari or WebKit.
- Android mobile browser behavior.
- iOS mobile browser behavior.

Clearly distinguish actual device testing from browser emulation.

### Security Tests

- Unauthorized access.
- Cross-school data access.
- Invalid tokens.
- Expired sessions.
- Guardian access restrictions.
- Score manipulation.
- Duplicate reward requests.
- Invalid file uploads.
- Privilege escalation.

### Educational Quality Tests

- Correct answers.
- Accurate explanations.
- Appropriate difficulty.
- Correct translations.
- Valid learning objectives.
- Accessible activity alternatives.
- Safe age-appropriate content.

Do not report tests as passed unless actually executed successfully.

---

## 59. PERFORMANCE REQUIREMENTS

Optimize the application for real educational environments.

Target:

- Fast initial loading.
- Responsive interaction.
- Efficient game rendering.
- Stable mobile gameplay.
- Efficient memory usage.
- Minimal unnecessary API requests.
- Efficient asset loading.
- Reliable progress synchronization.

Use measurable performance checks.

Avoid making unsupported performance claims.

Document the hardware, browser, network assumptions, and test results.

---

## 60. DEVOPS AND DEPLOYMENT

Create deployment-ready configuration.

Include:

- Frontend Dockerfile.
- Backend Dockerfile.
- Docker Compose.
- Environment variable examples.
- Database migration scripts.
- Seed scripts.
- Health check endpoints.
- Production build scripts.
- GitHub Actions workflows.
- Backup instructions.
- Recovery instructions.

Support deployment to suitable frontend hosting, backend hosting, and managed PostgreSQL services.

Document a possible deployment configuration using Vercel for frontend, Render for backend, and a compatible managed PostgreSQL provider.

Do not make deployment dependent on a single vendor.

Do not publish the project publicly or create paid resources without authorization.

---

## 61. ROOT-LEVEL DEVELOPMENT COMMANDS

Provide centralized Windows-compatible commands.

```bash
npm install
npm run setup
npm run dev
npm run dev:frontend
npm run dev:backend
npm run db:generate
npm run db:migrate
npm run db:seed
npm run build
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run test:responsive
```

Every documented command must correspond to an actual implemented script.

Support lightweight development without mandatory optional infrastructure.

Document all prerequisites and environment configuration.

---

## 62. MANDATORY FILE LOCATION GUIDE

Create:

```text
FILE_LOCATION_GUIDE.md
```

This file must explain the exact source code locations for modifying:

- Website name.
- Website logo.
- Homepage design.
- Homepage text.
- Navigation bar.
- Footer.
- Theme colors.
- Fonts.
- Login page.
- Registration page.
- Password reset.
- Change password.
- Student dashboard.
- Teacher dashboard.
- Parent dashboard.
- School admin dashboard.
- Platform admin dashboard.
- Virtual world map.
- Math Kingdom.
- Science Island.
- English City.
- Bangla Village.
- History Land.
- Geography World.
- Coding Planet.
- Nature Forest.
- Space Galaxy.
- Life Skills Town.
- Game templates.
- Game controls.
- Game scoring.
- Avatar designs.
- Educational questions.
- Mission content.
- Learning explanations.
- Achievement rules.
- Reward calculations.
- Curriculum mapping.
- Adaptive learning logic.
- Bangla translations.
- English translations.
- Audio assets.
- Subscription prices.
- Database schema.
- API endpoints.
- Authentication.
- Permissions.
- Responsive design settings.
- Deployment configuration.

Every documented path must correspond to an actual implemented file.

Update the guide whenever files are created, moved, renamed, or removed.

The project owner must be able to locate any major feature without searching through unrelated files.

---

## 63. DOCUMENTATION REQUIREMENTS

Create:

```text
README.md
AGENTS.md
PROJECT_STRUCTURE.md
FILE_LOCATION_GUIDE.md
DEVELOPMENT_STATUS.md
CHANGELOG.md
docs/ARCHITECTURE.md
docs/DATABASE_SCHEMA.md
docs/API_DOCUMENTATION.md
docs/LOCAL_SETUP.md
docs/GAME_ENGINE.md
docs/GAME_DEVELOPMENT_GUIDE.md
docs/CONTENT_CREATION_GUIDE.md
docs/CURRICULUM_MAPPING.md
docs/CONTENT_REVIEW.md
docs/RESPONSIVE_DESIGN.md
docs/ACCESSIBILITY.md
docs/CHILD_SAFETY.md
docs/PRIVACY.md
docs/SECURITY.md
docs/TENANT_ISOLATION.md
docs/TEACHER_GUIDE.md
docs/PARENT_GUIDE.md
docs/SCHOOL_ADMIN_GUIDE.md
docs/TESTING.md
docs/DEPLOYMENT.md
docs/BACKUP_AND_RECOVERY.md
docs/ASSET_LICENSES.md
docs/PRODUCT_ROADMAP.md
```

Documentation must accurately reflect implemented functionality.

Include installation instructions, database setup, environment variables, demo accounts, testing commands, deployment steps, known limitations, and production requirements.

---

## 64. PHASED DEVELOPMENT ROADMAP

Implement the project systematically.

### Phase 1 — Project Foundation

- Initialize monorepo.
- Create folder structure.
- Configure frontend.
- Configure backend.
- Configure database.
- Configure shared packages.
- Configure testing.
- Create development scripts.

### Phase 2 — Authentication and School Architecture

- User accounts.
- Roles and permissions.
- School registration.
- Multi-tenancy.
- Guardian linking.
- Consent workflows.
- Student onboarding.

### Phase 3 — Professional UI and Public Website

- Branding.
- Design system.
- Public pages.
- Responsive layouts.
- Dashboard navigation.
- Bangla and English localization.

### Phase 4 — Game Engine Foundation

- Phaser integration.
- Reusable game templates.
- Responsive game canvas.
- Touch and keyboard controls.
- Game session tracking.
- Scoring.
- Progress saving.

### Phase 5 — Initial Learning Worlds

Implement:

- Math Kingdom.
- Science Island.
- English City.
- Bangla Village.

Complete meaningful playable activities before moving forward.

### Phase 6 — Remaining Learning Worlds

Implement:

- History Land.
- Geography World.
- Coding Planet.
- Nature Forest.
- Space Galaxy.
- Life Skills Town.

### Phase 7 — Mission and Adventure Systems

- Mission engine.
- Story adventures.
- Cross-world missions.
- Knowledge connections.
- Adventure journal.

### Phase 8 — Gamification

- Avatar system.
- Achievements.
- Knowledge stars.
- Reward system.
- Certificates.
- Personal progress.

### Phase 9 — Educational Dashboards

- Student dashboard.
- Teacher dashboard.
- Parent dashboard.
- School administration.
- Platform administration.

### Phase 10 — Teacher Tools

- Mission builder.
- Classroom assignments.
- Classroom adventure mode.
- Cooperative challenges.
- Learning reports.

### Phase 11 — Content and Curriculum

- Content management.
- Content review.
- Curriculum mapping.
- Educational content versions.
- Translation management.

### Phase 12 — Learning Intelligence

- Adaptive learning.
- Knowledge connection engine.
- Learning recommendations.
- Optional AI learning guide.

### Phase 13 — Commercial Features

- Subscription plans.
- Feature entitlements.
- Billing.
- Payment sandbox.
- Support tickets.

### Phase 14 — PWA and Optimization

- Offline learning.
- Mobile installation.
- Low-data mode.
- Low-end device optimization.
- Accessibility improvements.

### Phase 15 — Final Testing

- Functional testing.
- Responsive testing.
- Game testing.
- Security testing.
- Educational content testing.
- Accessibility testing.
- Bug fixing.

### Phase 16 — Deployment Preparation

- Production builds.
- Docker configuration.
- CI/CD.
- Deployment documentation.
- Pilot testing checklist.
- Final technical audit.

---

## 65. AUTONOMOUS DEVELOPMENT INSTRUCTIONS

Begin by inspecting the current project workspace.

Create a detailed implementation roadmap in DEVELOPMENT_STATUS.md.

Immediately begin actual development.

Do not stop after creating a plan or folder structure.

Do not ask for confirmation after every routine development decision.

Make reasonable technical decisions and document them.

Ask for approval before destructive operations, public deployment, paid services, or actions involving real student data.

After each development phase:

1. Implement actual functionality.
2. Run relevant tests.
3. Run type checking.
4. Run linting.
5. Verify frontend and backend integration.
6. Verify responsive behavior.
7. Fix discovered errors.
8. Update documentation.
9. Update DEVELOPMENT_STATUS.md.
10. Continue to the next phase.

If the entire project cannot be completed in one execution session, preserve all working code and document the exact next steps.

Never falsely mark unfinished functionality as complete.

---

## 66. STRICT IMPLEMENTATION RULES

- Do not create a frontend-only project.
- Do not create fake CRUD operations.
- Do not create fake authentication.
- Do not use static arrays as the production database.
- Do not create non-functional buttons.
- Do not create placeholder games and label them complete.
- Do not fabricate student progress.
- Do not fabricate analytics.
- Do not fabricate educational content reviews.
- Do not fabricate payment success.
- Do not expose student data.
- Do not bypass backend authorization.
- Do not ignore tenant isolation.
- Do not ignore responsive design.
- Do not ignore mobile gameplay.
- Do not ignore accessibility.
- Do not ignore failing tests.
- Do not hardcode production secrets.
- Do not copy copyrighted game assets.
- Do not introduce manipulative reward systems.
- Do not require paid AI services for core functionality.
- Do not create unnecessary dependencies.
- Do not claim official curriculum approval without verification.
- Do not claim production readiness without testing.
- Do not overwrite working code unnecessarily.

---

## 67. DEFINITION OF DONE

A feature is complete only when:

- Its frontend exists.
- Its backend exists where required.
- Its database integration works.
- Its business logic works.
- Its validation works.
- Its permissions are enforced.
- Its responsive layout works.
- Its accessibility requirements are addressed.
- Its error states work.
- Its loading states work.
- Its relevant tests have been executed.
- Its documentation is accurate.

An educational game is complete only when:

- It is genuinely playable.
- It has a meaningful learning objective.
- Its scoring is correct.
- Its instructions are understandable.
- Its answers and explanations are accurate.
- Its touch and mouse controls work.
- Its responsive layout works.
- Its progress can be saved.
- Its accessibility alternatives are available where appropriate.
- Its content review status is recorded.

The complete application is development-ready only when:

- Dependencies install successfully.
- Database migrations execute.
- Demo data can be seeded.
- Frontend starts.
- Backend starts.
- Authentication works.
- All ten worlds contain meaningful playable activities.
- Student progress persists.
- Teacher assignments work.
- Parent access restrictions work.
- School tenant isolation works.
- Responsive testing is completed.
- Automated tests pass.
- Production builds succeed.
- Documentation is complete.

Real-world institutional deployment additionally requires educational expert review, privacy review, security assessment, school pilot testing, and appropriate operational approval.

---

## 68. FINAL DELIVERY REQUIREMENTS

Provide:

1. Complete project source code.
2. Organized frontend folder.
3. Organized backend folder.
4. Database schema and migrations.
5. Reusable game engine.
6. Educational content packages.
7. Ten learning worlds.
8. Interactive educational games.
9. Mission and adventure engine.
10. Student dashboard.
11. Teacher dashboard.
12. Parent dashboard.
13. School admin dashboard.
14. Platform super admin dashboard.
15. Content management system.
16. Responsive mobile and desktop layouts.
17. Bangla and English support.
18. Demo accounts.
19. Setup instructions.
20. Database instructions.
21. Testing results.
22. Production build results.
23. Security implementation summary.
24. File location guide.
25. Deployment instructions.
26. Known limitations.
27. Remaining development tasks.
28. Production launch requirements.

Clearly distinguish fully implemented features, partially implemented features, unreviewed educational content, and integrations requiring external credentials.

---

## 69. FINAL PRODUCT VISION

LearnVerse must become a professional, enjoyable, accessible, safe, and intelligent educational adventure universe.

Its primary differentiator should be:

**Virtual Worlds + Educational Games + Story Adventures + Cross-Subject Learning + Adaptive Learning + Teacher-Created Missions + School Integration + Child Safety + Responsive Design.**

Students should enjoy exploring the platform.

Teachers should find it useful for classroom learning.

Parents should understand their children's learning progress.

Schools should be able to adopt the platform without requiring expensive hardware.

The product should be suitable for educational institutions in Bangladesh and designed for future international expansion.

### Core Product Message

**Every Adventure Is a New Opportunity to Learn.**

### Final Execution Command

Now begin the actual development of LearnVerse.

Inspect the current workspace, initialize the professional project architecture, create the development roadmap, and immediately start implementing the application.

Build the frontend, backend, database, game engine, educational worlds, playable activities, user dashboards, and responsive interfaces.

Continue systematically through all development phases.

Do not merely describe the application.

Do not stop after creating the project skeleton.

Build the complete LearnVerse educational adventure platform.