/**
 * Keep paid-only browser modules and media out of the public asset namespace.
 *
 * Public lesson roots are explicit. Premium JavaScript and audio are encrypted
 * into opaque static blobs and decrypted by the Worker only after
 * Firebase/D1 authorization.
 */
import {
  access,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";
import { build } from "esbuild";
import { liveLessonData } from "./live-lessons.mjs";
import { autoestudioModuleData } from "./autoestudio-modules.mjs";
import { clasicasData } from "./clasicas-content.mjs";
import { guideBodiesData } from "./guide-bodies.mjs";
import { HUB_WORLDS } from "../app/jugar/worlds.mjs";
import { tmpdir } from "node:os";
import { dirname, extname, relative, resolve } from "node:path";

const root = process.cwd();
const quarantineRoot = await mkdtemp(
  resolve(tmpdir(), "spanishcue-protected-build-"),
);
async function moveOutOfPublicBuild(source, destination) {
  const quarantined = resolve(quarantineRoot, destination);
  await mkdir(dirname(quarantined), { recursive: true });
  await rename(source, quarantined);
}
const built = await build({
  stdin: {
    contents:
      'export {lessons} from "./app/lesson-catalog"; export {freeAudioPrefixes,isFreeLesson} from "./app/access-policy";',
    resolveDir: root,
  },
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
});
const policy = await import(
  "data:text/javascript;base64," +
    Buffer.from(built.outputFiles[0].text).toString("base64")
);
const manifest = JSON.parse(
  await readFile("dist/client/.vite/manifest.json", "utf8"),
);

const publicRoots = new Set([
  "app/AuthSessionSync.tsx",
  // Newsletter email capture on public pages (popup + /clase-gratis form).
  "app/newsletter/EmailGiftPopup.tsx",
  // «Descargar ficha en PDF» on the public /material-ele pages.
  "app/material-ele/PrintButton.tsx",
  // «Copiar el bloque» of «Listo para clase» on public resource and topic pages (citability phase 2).
  "app/material-ele/CopyBlock.tsx",
  // Fill-in exercises answered on the public /material-ele pages: sentences and answer keys are public copy.
  "app/material-ele/ExerciseCheck.tsx",
  // Die and tokens of the public board games (/material-ele/tableros): the squares and answers are public copy.
  "app/material-ele/TableroJuego.tsx",
  // «¿Indicativo o subjuntivo?» chooser (public mini-apps).
  "app/indicativo-o-subjuntivo/MoodChooser.tsx",
  // Shared multiple-choice quiz of the public mini-app families.
  "app/mini-apps/ChoiceQuiz.tsx",
  // Entrenador de verbos (/practicar-conjugacion): the public conjugation engine
  // and its verb list (already on every /conjugacion page); PRO only unlocks options.
  "app/practicar-conjugacion/VerbTrainer.tsx",
  // Entrenador v2 (Spanish page): same public engine plus the spaced-repetition logic (srs.ts).
  "app/practicar-conjugacion/EntrenadorApp.tsx",
  // /conjugacion/[verbo] (public SEO pages): the España / Río de la Plata table selector and the
  // contextual class block (copy, links and a funnel beacon only). Missing here = error screen on
  // every verb page (incident 2026-12-02).
  "app/conjugacion/RegionTables.tsx",
  "app/conjugacion/ClaseBlock.tsx",
  // Copy button of the embeddable conjugator page (public, no account data).
  "app/material-ele/EmbedSnippet.tsx",
  "app/newsletter/GiftSignup.tsx",
  // Plan SEO 2026-12-08: copy button of the CC BY infographics and the email → PDF form of /descargas (public copy only).
  "app/infografias/EmbedCode.tsx",
  "app/descargas/DownloadSignup.tsx",
  "app/Library.tsx",
  // Public demo imports geometry/physics only; server allowlists every lesson payload.
  "app/immersive/ImmersiveLanding.tsx",
  "app/immersive/CityDemo.tsx",
  "app/immersive/DemoScene.tsx",
  "app/immersive/ProDiscovery.tsx",
  // Free-version bar above every browsing page for non-PRO visitors: copy and a /pricing link only.
  "app/marketing/FreeVersionBar.tsx",
  // Fixed offer bar at the bottom of the public SEO pages: copy and a /pricing link only.
  "app/marketing/PromoStickyBar.tsx",
  "app/marketing/SiteExitOffer.tsx",
  // Fixed pass bar of the worksheet pages (/material-ele/ficha, fichas, fichas-gratis and fichas-para-profes): the root
  // layout renders it for every visitor without PRO. Copy and links only. Missing here = its chunk answers 403 and
  // React unmounts the whole document: the four families were blank for visitors without an account (found 2026-12-22).
  "app/marketing/FichaPassBar.tsx",
  // «Pide la mención» copy block of the public /material-ele/conjugador-para-tu-web page (same failure: error screen).
  "app/material-ele/MentionSnippet.tsx",
  // Invitation link and commission totals on /cuenta: free teachers invite too, so the panel is not PRO-only.
  "app/cuenta/ReferralPanel.tsx",
  // «Prueba gratis de 7 días» (app/prueba/trial.ts): the trial bar of every browsing page, the email form and
  // account button of /prueba, the block a form shows once the trial is open, and the links to /prueba on public
  // walls and offers. Copy, links and the date of the trial only: no lesson content.
  "app/prueba/TrialBar.tsx",
  "app/prueba/TrialSignup.tsx",
  "app/prueba/TrialActivate.tsx",
  "app/prueba/TrialOpened.tsx",
  "app/prueba/TrialLink.tsx",
  "app/prueba/TrialHintSync.tsx",
  // Homework for a student right after the email, without an account (app/deberes/guest-panel.ts): the form, the offer
  // that names the student and the list on /mis-alumnos. Copy and the teacher's own data from the API: no lesson content.
  "app/deberes/StudentStart.tsx",
  "app/deberes/StudentOffer.tsx",
  "app/mis-alumnos/GuestStudents.tsx",
  // Material ELE share card (copy HTML / link) on public topic and activity pages.
  "app/material-ele/ShareSnippet.tsx",
  "app/immersive/PremiumPanel.tsx",
  // Free Noche abierta: the PRO game itself. Its street scenes are not in any
  // chunk: the free ones arrive as public/noche-abierta/demo-calle.json and
  // the PRO class registers the rest from NocheAbierta.tsx (private).
  "app/noche-abierta/NocheDemo.tsx",
  "app/noche-abierta/World3D.tsx",
  "app/noche-abierta/ItemStage.tsx",
  // Free hospital: the PRO game itself. Its scene texts and people are not in
  // any chunk: the free ones arrive as public/hospital-san-casi-vivo/demo.json.
  "app/hospital-san-casi-vivo/HospitalFree.tsx",
  "app/hospital-san-casi-vivo/World3D.tsx",
  // Google Search landing: the client chunk carries only the guided-tour
  // script and checkout UI; the free demo scene and catalog titles arrive
  // as authorized page props from the server.
  "app/immersive/GoogleTeachersLanding.tsx",
  "app/immersive/GuidedTour.tsx",
  "app/lesson-reports/LessonReportRoutes.tsx",
  // Audience landings and the header selector: navigation and copy only.
  "app/audience/AudienceSwitch.tsx",
  "app/audience/AudienceTopbar.tsx",
  "app/audience/TrackedLink.tsx",
  // Student hub (/jugar): catalog titles and covers arrive as page props; the
  // chunk only reads the saves each world leaves in the browser.
  "app/jugar/StudentHub.tsx",
  // Anonymous institutional demo requests carry no educational lesson bodies.
  "app/academias/DemoForm.tsx",
  // Teacher Ale's end-of-year student form (public, no account).
  "app/balance-2026/BalanceForm.tsx",
  // Public Partners intake/calculator/product recordings contain no paid lesson bodies.
  "app/partners/ApplicationForm.tsx",
  "app/partners/Calculator.tsx",
  "app/partners/ProductVideos.tsx",
  "app/academias/WhatsAppFloat.tsx",
  "app/bauti/AskBauti.tsx",
  "app/academias/panel/AcademyPanel.tsx",
  "app/academias/unirse/AcceptInvitation.tsx",
  "app/SpanishCueBrand.tsx",
  "app/resources/ResourceCatalog.tsx",
  // Public question bank filters: the questions are free teaching content and
  // already sit in the server HTML; the chunk carries no lesson bodies.
  "app/spanish-conversation-questions/QuestionBank.tsx",
  "app/PasswordResetButton.tsx",
  "app/acceso/CheckoutButton.tsx",
  "app/acceso/FounderAccessForm.tsx",
  // «Clase suelta · US$4,90»: purchase block on the paywall and its thank-you page. No lesson content.
  "app/acceso/LessonPurchase.tsx",
  "app/clase-suelta/gracias/ThankYou.tsx",
  // «Pack de gramática por nivel» buy button on the public /packs pages.
  "app/packs/PackBuy.tsx",
  "app/auth/action/VerificationAction.tsx",
  "app/error.tsx",
  "app/ingresar/AuthForm.tsx",
  "app/marketing/FreeLessonRegistrationGate.tsx",
  "app/marketing/GoogleAnalytics.tsx",
  "app/marketing/MarketingAttribution.tsx",
  "app/marketing-landing/LandingConversion.tsx",
  "app/marketing-landing/PaidLandingTracker.tsx",
  "app/privacy/GoogleConsentMode.tsx",
  "app/not-found.tsx",
  "app/pro/claim/ClaimClient.tsx",
  "app/pro/claim/enlace/EmailLinkClient.tsx",
  "app/pro/success/SuccessClient.tsx",
  "app/student-tracker/StudentTracker.tsx",
  "app/sistema-verbal/page.tsx",
  "app/verbal-system/SystemHub.tsx",
  "app/grammar-worlds/GrammarWorld.tsx",
  // Shared renderers only; paid lesson bodies arrive in authorized page props.
  "app/grammar-classroom/Classroom.tsx",
  "app/grammar-classroom/live/LiveClassroom.tsx",
  // The course map: public titles, section sizes and links; progress comes from the browser or an account API.
  "app/grammar-classroom/GrammarCourse.tsx",
  // Loaded on demand by the live visuals; geometry only.
  "app/grammar-classroom/duration/world.ts",
  "app/conversation-worlds/ConversationWorld.tsx",
  // Pronunciation classes 201 and 202 are both FREE samples and the only
  // lessons this engine renders (app/clase/[id]/page.tsx).
  "app/phonetics/PhoneticsLesson.tsx",
  // Autoestudio engines carry no lesson bodies: module data arrives only in
  // the authorized page render (the Worker gates PRO weeks).
  "app/autoestudio/AutoestudioLanding.tsx",
  "app/autoestudio/LevelMap.tsx",
  "app/autoestudio/ModulePlayer.tsx",
  "app/autoestudio/claim/ClaimClient.tsx",
  "app/autoestudio/TeacherPasses.tsx",
  // /cuenta dashboard: free accounts use it too. It renders account data from
  // authorized APIs and public catalog titles only, never lesson bodies.
  "app/cuenta/error.tsx",
  "app/cuenta/ui.tsx",
  "app/cuenta/SubscriptionManager.tsx",
  "app/cuenta/modules/Overview.tsx",
  "app/cuenta/modules/Students.tsx",
  "app/cuenta/modules/History.tsx",
  "app/cuenta/modules/Favorites.tsx",
  "app/LogoutButton.tsx",
  // Estados Unidos 3D is the FREE country flagship (ID 36): its world, scenes,
  // conversations, US listenings and the 50-state atlas load on demand, so
  // the static walk from its page does not reach them.
  "app/mundo-3d/World3D.tsx",
  "app/estados-unidos-a2-b1/Atlas.tsx",
  ...["florida", "nueva-york", "california", "texas", "hawai", "colorado"].flatMap((state) => [
    `app/estados-unidos-a2-b1/mundo/contenido/${state}.mjs`,
    `app/estados-unidos-a2-b1/mundo/escenas/${state}3d.ts`,
  ]),
  ...["a0", "a1", "a2", "b1"].map((level) => `app/escucha-3d/content/usa/${level}.json`),
  // México 3D is FREE too (ID 210): same pattern. Its four states are built from
  // the shared zone template (app/mundo-3d/plantilla.ts), which the zonas chunk
  // brings in (other countries share it, so it may not be an entry of its own).
  "app/mexico/Atlas.tsx",
  "app/mexico/mundo/zonas.ts",
  ...["cdmx", "jalisco", "oaxaca", "quintana-roo"].map((state) => `app/mexico/mundo/contenido/${state}.mjs`),
  ...["a0", "a1", "a2", "b1"].map((level) => `app/escucha-3d/content/mexico/${level}.json`),
  "app/i18n/LanguageSwitcher.tsx",
  "virtual:vinext-app-browser-entry",
  ...Object.keys(manifest).filter((key) => /(^|\/)node_modules\//.test(key)),
]);
for (const lesson of policy.lessons) {
  if (policy.isFreeLesson(lesson.id) && lesson.path?.startsWith("/")) {
    publicRoots.add(`app${lesson.path}/page.tsx`);
  }
}

const publicFiles = new Set();
const visited = new Set();
function visit(key) {
  if (visited.has(key)) return;
  visited.add(key);
  const item = manifest[key];
  if (!item) return;
  publicFiles.add(item.file);
  for (const css of item.css ?? []) publicFiles.add(css);
  for (const dependency of item.imports ?? []) visit(dependency);
}
for (const key of publicRoots) {
  if (key.startsWith("app/estados-unidos-a2-b1/") || key.startsWith("app/mundo-3d/") || key.startsWith("app/escucha-3d/content/usa/")) {
    if (!manifest[key]) throw new Error(`Free United States chunk missing from the build manifest: ${key}`);
  }
  visit(key);
}

// Test the actual multi-entry build graph, not only an isolated tree-shaken
// demo bundle: mixed geometry/content modules can become shared public chunks.
// No Noche street scene ships in a chunk: free ones come from the demo JSON.
const {ALL_ENCOUNTERS} = await import("../app/noche-abierta/street.mjs");
// A title that is also a street shout of the public world (events.mjs, e.g.
// «¡Ladrón! ¡Mi bolso!») is ambient sound, not the scene.
const streetShouts = await readFile("app/noche-abierta/events.mjs", "utf8");
const paidStreetTitles = ALL_ENCOUNTERS.map(encounter => encounter.title).filter(title => !streetShouts.includes(`"${title}"`));
// Hospital: no scene text ships in a chunk; free ones come from the demo JSON.
const {CONTENT: hospitalLevels} = await import("../app/hospital-san-casi-vivo/levels.mjs");
for (const scenes of Object.values(hospitalLevels)) {
  for (const scene of Object.values(scenes)) paidStreetTitles.push(typeof scene.line === "string" ? scene.line : scene.line.es);
}
for (const file of publicFiles) {
  if (!file.endsWith(".js")) continue;
  const source = await readFile(resolve("dist/client", file), "utf8");
  for (const title of paidStreetTitles) {
    if (source.includes(title)) throw new Error(`Paid Noche encounter exposed in public chunk ${file}: ${title}`);
  }
}

const protectedFiles = [
  ...new Set(
    Object.values(manifest)
      .map((value) => value.file)
      .filter((file) => file.endsWith(".js") && !publicFiles.has(file)),
  ),
];
if (!protectedFiles.length) {
  throw new Error("Expected private client chunks; refusing an unprotected build.");
}

const mediaKey = randomBytes(32);
// Encrypt one private file into an opaque static blob under `directory` and
// return the record the Worker needs to decrypt and serve it after the
// access check. Every blob is verified before its source leaves the build.
async function encryptAsset(plain, publicPath, directory, contentType) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", mediaKey, iv);
  const encryptedBody = Buffer.concat([cipher.update(plain), cipher.final()]);
  const encrypted = Buffer.concat([encryptedBody, cipher.getAuthTag()]);

  const decipher = createDecipheriv("aes-256-gcm", mediaKey, iv);
  decipher.setAuthTag(encrypted.subarray(encrypted.length - 16));
  const verified = Buffer.concat([
    decipher.update(encrypted.subarray(0, encrypted.length - 16)),
    decipher.final(),
  ]);
  if (!verified.equals(plain)) {
    throw new Error(`Encrypted asset verification failed for ${publicPath}`);
  }

  const digest = createHash("sha256").update(encrypted).digest("hex");
  const assetPath = `/${directory}/${digest}.bin`;
  await writeFile(resolve("dist/client", assetPath.slice(1)), encrypted);
  return {
    assetPath,
    contentType,
    etag: `"${createHash("sha256").update(plain).digest("hex")}"`,
    iv: iv.toString("base64"),
    size: plain.length,
  };
}

// Paid chunk bodies (~10 MB) must not ship inside the Worker bundle: the
// runtime keeps every uploaded module resident, and with them the isolate
// starts above Cloudflare's 128 MB memory limit, so each request is served by
// a freshly started isolate (PERF-001). They are encrypted static blobs, like
// premium audio, and the Worker keeps only the small decryption records.
// Teacher's pass (app/jugar/student-pass.ts): a student with a valid pass may
// load the chunks of the hub's PRO 3D worlds and nothing else. A world's
// chunks are its own folder plus everything it imports; dynamic imports are
// followed only into the world itself and the shared 3D engines, because the
// framework entry dynamically imports every page of the site.
const studentSharedRoots = [
  "app/escucha-3d/",
  "app/noche-abierta/",
  "app/mundo-3d/",
  "app/mundo-real/",
  "app/country-atlas/",
];
const studentFiles = new Set();
const studentWorldsWithoutChunks = [];
for (const world of HUB_WORLDS) {
  if (policy.isFreeLesson(world.id)) continue;
  const lesson = policy.lessons.find((item) => item.id === world.id);
  if (!lesson?.path?.startsWith("/")) throw new Error(`Student world ${world.id} has no class route`);
  const own = `app${lesson.path}/`;
  const inWorld = (key) => key.startsWith(own) || studentSharedRoots.some((prefix) => key.startsWith(prefix));
  const seen = new Set();
  const pending = Object.keys(manifest).filter((key) => key.startsWith(own));
  if (!pending.length) studentWorldsWithoutChunks.push(lesson.path);
  while (pending.length) {
    const key = pending.pop();
    const item = manifest[key];
    if (seen.has(key) || !item) continue;
    seen.add(key);
    pending.push(...(item.imports ?? []));
    for (const target of item.dynamicImports ?? []) {
      if (inWorld(target) || (inWorld(key) && !target.startsWith("app/"))) pending.push(target);
    }
  }
  for (const key of seen) studentFiles.add(manifest[key].file);
}
if (studentWorldsWithoutChunks.length) {
  throw new Error(`Student worlds without client chunks: ${studentWorldsWithoutChunks.join(", ")}`);
}

await mkdir(resolve("dist/client/_protected-client"), { recursive: true });
const clientAssets = {};
for (const file of protectedFiles) {
  clientAssets[`/${file}`] = await encryptAsset(
    await readFile(resolve("dist/client", file)),
    `/${file}`,
    "_protected-client",
    "text/javascript; charset=utf-8",
  );
  if (studentFiles.has(file)) clientAssets[`/${file}`].student = true;
}
const studentProtectedFiles = protectedFiles.filter((file) => studentFiles.has(file));
// The pass opens the 3D worlds, never the whole library.
if (!studentProtectedFiles.length || studentProtectedFiles.length > protectedFiles.length * 0.9) {
  throw new Error(`Unexpected student chunk scope: ${studentProtectedFiles.length} of ${protectedFiles.length} protected chunks`);
}
await writeFile(
  "dist/server/private-client-assets.js",
  `export default ${JSON.stringify(clientAssets)};\n`,
);

const audioRoot = resolve("dist/client/audio");
const protectedAudioRoot = resolve("dist/client/_protected-audio");
const privateMediaAssets = {};
const protectedMediaFiles = [];
const publicMediaFiles = [];
const routedWebpAssets = {};
const contentTypes = {
  ".aac": "audio/aac",
  ".m4a": "audio/mp4",
  ".mp3": "audio/mpeg",
  ".oga": "audio/ogg",
  ".ogg": "audio/ogg",
  ".wav": "audio/wav",
  ".webm": "audio/webm",
};

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

await mkdir(protectedAudioRoot, { recursive: true });
for (const file of await walk(audioRoot)) {
  const relativePath = relative(audioRoot, file).split("\\").join("/");
  const [prefix] = relativePath.split("/");
  const publicPath = `/audio/${relativePath}`;
  if (policy.freeAudioPrefixes.has(prefix)) {
    publicMediaFiles.push(publicPath);
    continue;
  }

  privateMediaAssets[publicPath] = await encryptAsset(
    await readFile(file),
    publicPath,
    "_protected-audio",
    contentTypes[extname(relativePath).toLowerCase()] ??
      "application/octet-stream",
  );
  protectedMediaFiles.push(publicPath);
  await moveOutOfPublicBuild(file, `audio/${relativePath}`);
}

// Sites can serve a matching static object before the Worker even when the
// generated Wrangler config requests worker-first routing. Its asset uploader
// currently records WebP files as application/octet-stream. Publish the same
// bytes under opaque internal .bin paths instead, so requests to the public
// .webp URLs necessarily reach the Worker and receive the correct media MIME.
const clientRoot = resolve("dist/client");
const routedWebpRoot = resolve(clientRoot, "_routed-webp");
const publicWebpFiles = (await walk(clientRoot)).filter(
  (file) => extname(file).toLowerCase() === ".webp",
);
await mkdir(routedWebpRoot, { recursive: true });
for (const file of publicWebpFiles) {
  const relativePath = relative(clientRoot, file).split("\\").join("/");
  const publicPath = `/${relativePath}`;
  const body = await readFile(file);
  const digest = createHash("sha256").update(body).digest("hex");
  const assetPath = `/_routed-webp/${digest}.bin`;
  await writeFile(resolve(clientRoot, assetPath.slice(1)), body);
  routedWebpAssets[publicPath] = assetPath;
  await moveOutOfPublicBuild(file, `webp/${relativePath}`);
}
if (!publicWebpFiles.length) {
  throw new Error("Expected public WebP assets; refusing an unrouted build.");
}
for (const publicPath of Object.keys(routedWebpAssets)) {
  // A synchronized checkout can recreate a public asset after the rename.
  // Remove that late copy before asserting; the finalizer and artifact
  // validator repeat this check after all build subprocesses have exited.
  await rm(resolve(clientRoot, publicPath.slice(1)), { force: true });
  try {
    await access(resolve(clientRoot, publicPath.slice(1)));
  } catch (error) {
    if (error?.code === "ENOENT") continue;
    throw error;
  }
  throw new Error(`Public WebP remained in static storage: ${publicPath}`);
}
await writeFile(
  "dist/server/public-webp-assets.js",
  `export default ${JSON.stringify(routedWebpAssets)};\n`,
);

if (!protectedMediaFiles.length) {
  throw new Error("Expected premium audio; refusing a build without protected media.");
}
for (const publicPath of protectedMediaFiles) {
  try {
    await access(resolve("dist/client", publicPath.slice(1)));
  } catch (error) {
    if (error?.code === "ENOENT") continue;
    throw error;
  }
  throw new Error(`Premium media remained public: ${publicPath}`);
}
await writeFile(
  "dist/server/private-media-assets.js",
  `export default ${JSON.stringify({
    assets: privateMediaAssets,
    key: mediaKey.toString("base64"),
  })};\n`,
);

// Live grammar lessons: the Worker build carries only their index (see
// scripts/live-lessons.mjs). Their bodies become encrypted blobs that the
// Worker reads from the asset layer while rendering the page.
await mkdir(resolve("dist/client/_protected-lessons"), { recursive: true });
const { bodies: lessonBodies } = await liveLessonData();
const lessonAssets = {};
for (const [id, body] of Object.entries(lessonBodies)) {
  lessonAssets[id] = await encryptAsset(
    Buffer.from(body),
    `/live-lesson/${id}`,
    "_protected-lessons",
    "application/json",
  );
}
// Autoestudio modules (scripts/autoestudio-modules.mjs): same scheme, one blob per
// weekly module with its English support.
await mkdir(resolve("dist/client/_protected-autoestudio"), { recursive: true });
const { bodies: autoestudioBodies } = await autoestudioModuleData();
const autoestudioAssets = {};
for (const [id, body] of Object.entries(autoestudioBodies)) {
  autoestudioAssets[id] = await encryptAsset(
    Buffer.from(body),
    `/autoestudio-module/${id}`,
    "_protected-autoestudio",
    "application/json",
  );
}
// Classic conversation question banks (scripts/clasicas-content.mjs): one blob per class.
await mkdir(resolve("dist/client/_protected-clasicas"), { recursive: true });
const { bodies: clasicasBodies } = await clasicasData();
const clasicasAssets = {};
for (const [slug, body] of Object.entries(clasicasBodies)) {
  clasicasAssets[slug] = await encryptAsset(
    Buffer.from(body),
    `/clasica-content/${slug}`,
    "_protected-clasicas",
    "application/json",
  );
}
// Long-form guide prose (scripts/guide-bodies.mjs): one blob per guide.
await mkdir(resolve("dist/client/_protected-guides"), { recursive: true });
const { bodies: guideBodies } = await guideBodiesData();
const guideAssets = {};
for (const [key, body] of Object.entries(guideBodies)) {
  guideAssets[key] = await encryptAsset(
    Buffer.from(body),
    `/guide-body/${key}`,
    "_protected-guides",
    "application/json",
  );
}
const serverText = async (directory) => {
  let text = "";
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) text += await serverText(path);
    else if (/\.m?js$/.test(entry.name)) text += await readFile(path, "utf8");
  }
  return text;
};
const workerText = await serverText(resolve("dist/server"));
// Classes below 239 also keep their legacy classroom bank, which may share
// the transcript; live-only classes must not appear anywhere in the bundle.
for (const [id, body] of Object.entries(lessonBodies)) {
  if (Number(id) < 239) continue;
  const listen = JSON.parse(body).stages.flatMap((stage) => stage.steps).flatMap((step) => step.blocks).find((block) => block.kind === "listen");
  const probe = listen?.transcript.slice(0, 80);
  if (probe && workerText.includes(probe)) throw new Error(`Lesson ${id} body is still inside the Worker bundle`);
}
for (const [id, body] of Object.entries(autoestudioBodies)) {
  const text = JSON.stringify(JSON.parse(body).module);
  // Any 80-char slice deep inside the body identifies it; titles also live in the summaries.
  const deep = text.slice(Math.floor(text.length / 2), Math.floor(text.length / 2) + 80);
  if (deep.length === 80 && workerText.includes(deep)) throw new Error(`Autoestudio module ${id} body is still inside the Worker bundle`);
}
for (const [slug, body] of Object.entries(clasicasBodies)) {
  const parsed = JSON.parse(body);
  // «Habla ya» classes (app/clasicas-ui/habla-ya) carry one mission, not seven levels of questions.
  if (Array.isArray(parsed.bloques) && !Array.isArray(parsed.chunks)) {
    const probe = parsed.bloques[2].habla[0].es;
    if (workerText.includes(probe)) throw new Error(`Habla ya ${slug} content is still inside the Worker bundle`);
    continue;
  }
  // «Learn with Chunks» classes (app/clasicas-ui/chunks): one deck of chunks.
  if (Array.isArray(parsed.chunks)) {
    const probe = parsed.chunks[3].uso.es;
    if (workerText.includes(probe)) throw new Error(`Chunks ${slug} content is still inside the Worker bundle`);
    continue;
  }
  for (const level of Object.values(parsed)) {
    const question = level.categorias[2].questions[3];
    const probe = typeof question === "string" ? question : question.es;
    if (workerText.includes(probe)) throw new Error(`Classic conversation ${slug} questions are still inside the Worker bundle`);
  }
}
const plainRun = (value) => {
  // Any 60-character run of plain prose identifies a body: no quotes or escapes to differ in the bundle.
  if (typeof value === "string") return value.match(/[A-Za-zÁÉÍÓÚáéíóúÑñü,. ]{60}/)?.[0];
  if (value && typeof value === "object") for (const child of Object.values(value).reverse()) { const hit = plainRun(child); if (hit) return hit; }
  return undefined;
};
for (const [key, body] of Object.entries(guideBodies)) {
  const probe = plainRun(JSON.parse(body).sections);
  if (!probe) throw new Error(`Guide ${key} has no prose to verify`);
  if (workerText.includes(probe)) throw new Error(`Guide ${key} prose is still inside the Worker bundle`);
}
await writeFile(
  "dist/server/private-guide-assets.js",
  `export default ${JSON.stringify(guideAssets)};\n`,
);
await writeFile(
  "dist/server/private-clasicas-assets.js",
  `export default ${JSON.stringify(clasicasAssets)};\n`,
);
await writeFile(
  "dist/server/private-autoestudio-assets.js",
  `export default ${JSON.stringify(autoestudioAssets)};\n`,
);
await writeFile(
  "dist/server/private-lesson-assets.js",
  `export default ${JSON.stringify(lessonAssets)};\n`,
);

const authRuntime = await build({
  entryPoints: ["worker/private-asset-auth.ts"],
  bundle: true,
  format: "esm",
  platform: "browser",
  write: false,
});
await writeFile(
  "dist/server/private-access-runtime.js",
  authRuntime.outputFiles[0].text,
);
await rename("dist/server/index.js", "dist/server/app-worker.js");
await writeFile(
  "dist/server/index.js",
  `import app from './app-worker.js';
// Bundled dynamic chunks may import shared helpers from the original entrypoint.
// Preserve those named exports while wrapping its default fetch handler.
export * from './app-worker.js';
import privateAssets from './private-client-assets.js';
import privateMedia from './private-media-assets.js';
import routedWebp from './public-webp-assets.js';
import privateLessons from './private-lesson-assets.js';
import privateAutoestudio from './private-autoestudio-assets.js';
import privateClasicas from './private-clasicas-assets.js';
import privateGuides from './private-guide-assets.js';
import {mayReadPrivateMedia,mayReadStudentAsset} from './private-access-runtime.js';

const privateHeaders=()=>new Headers({'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'});
const base64Bytes=value=>Uint8Array.from(atob(value),character=>character.charCodeAt(0));
const routedAssets=binding=>({fetch(input,init){
 const request=input instanceof Request?input:new Request(input,init);
 const url=new URL(request.url);
 const assetPath=routedWebp[url.pathname];
 if(!assetPath)return binding.fetch(input,init);
 url.pathname=assetPath;url.search='';
 return binding.fetch(new Request(url,request));
}});
let mediaKeyPromise;
const mediaKey=()=>mediaKeyPromise??=crypto.subtle.importKey('raw',base64Bytes(privateMedia.key),'AES-GCM',false,['decrypt']);
function requestedRange(value,size){
 if(!value)return undefined;
 const unit=/^([^=]+)=(.*)$/.exec(value.trim());
 if(!unit||unit[1].trim().toLowerCase()!=='bytes'||unit[2].includes(','))return undefined;
 const match=/^(\\d*)-(\\d*)$/.exec(unit[2].trim());
 if(!match||(!match[1]&&!match[2]))return undefined;
 const total=BigInt(size);
 if(!match[1]){
  const length=BigInt(match[2]);
  if(length===0n)return null;
  return {start:Number(length>=total?0n:total-length),end:size-1};
 }
 const start=BigInt(match[1]);
 if(start>=total)return null;
 const end=match[2]?BigInt(match[2]):total-1n;
 if(end<start)return null;
 return {start:Number(start),end:Number(end>=total?total-1n:end)};
}
async function servePrivateMedia(request,env,record){
 const headers=privateHeaders();
 headers.set('Accept-Ranges','bytes');
 headers.set('Content-Type',record.contentType);
 headers.set('ETag',record.etag);
 const requested=request.method==='GET'?request.headers.get('range'):null;
 const range=request.headers.get('if-range')&&request.headers.get('if-range')!==record.etag?undefined:requestedRange(requested,record.size);
 if(range===null){headers.set('Content-Range',\`bytes */\${record.size}\`);return new Response(null,{status:416,headers});}
 const start=range?.start??0,end=range?.end??record.size-1;
 headers.set('Content-Length',String(end-start+1));
 if(range)headers.set('Content-Range',\`bytes \${start}-\${end}/\${record.size}\`);
 const encryptedResponse=await env.ASSETS.fetch(new Request(new URL(record.assetPath,request.url),{method:request.method==='HEAD'?'HEAD':'GET'}));
 if(!encryptedResponse.ok)return new Response('Media unavailable',{status:502,headers:privateHeaders()});
 if(request.method==='HEAD')return new Response(null,{status:200,headers});
 try{
  const plain=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:base64Bytes(record.iv)},await mediaKey(),await encryptedResponse.arrayBuffer()));
  return new Response(range?plain.slice(start,end+1):plain,{status:range?206:200,headers});
 }catch{return new Response('Media unavailable',{status:502,headers:privateHeaders()});}
}
// Read by the live lesson index inside app-worker.js (scripts/live-lessons.mjs).
globalThis.__spanishcueLiveLessons={async load(assets,id){
 const record=Object.hasOwn(privateLessons,id)?privateLessons[id]:undefined;
 if(!record)return undefined;
 const response=await assets.fetch(new Request(new URL(record.assetPath,'https://assets.local')));
 if(!response.ok)throw new Error(\`Live lesson \${id} unavailable (\${response.status})\`);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:base64Bytes(record.iv)},await mediaKey(),await response.arrayBuffer());
 return JSON.parse(new TextDecoder().decode(plain));
}};
// Read by the classic conversation loader inside app-worker.js (scripts/clasicas-content.mjs).
globalThis.__spanishcueClasicas={async load(assets,slug){
 const record=Object.hasOwn(privateClasicas,slug)?privateClasicas[slug]:undefined;
 if(!record)return undefined;
 const response=await assets.fetch(new Request(new URL(record.assetPath,'https://assets.local')));
 if(!response.ok)throw new Error(\`Classic conversation \${slug} unavailable (\${response.status})\`);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:base64Bytes(record.iv)},await mediaKey(),await response.arrayBuffer());
 return JSON.parse(new TextDecoder().decode(plain));
}};
// Read by the guide body loader inside app-worker.js (scripts/guide-bodies.mjs).
globalThis.__spanishcueGuides={async load(assets,key){
 const record=Object.hasOwn(privateGuides,key)?privateGuides[key]:undefined;
 if(!record)return undefined;
 const response=await assets.fetch(new Request(new URL(record.assetPath,'https://assets.local')));
 if(!response.ok)throw new Error(\`Guide \${key} unavailable (\${response.status})\`);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:base64Bytes(record.iv)},await mediaKey(),await response.arrayBuffer());
 return JSON.parse(new TextDecoder().decode(plain));
}};
// Read by the Autoestudio course index inside app-worker.js (scripts/autoestudio-modules.mjs).
globalThis.__spanishcueAutoestudio={async load(assets,id){
 const record=Object.hasOwn(privateAutoestudio,id)?privateAutoestudio[id]:undefined;
 if(!record)return undefined;
 const response=await assets.fetch(new Request(new URL(record.assetPath,'https://assets.local')));
 if(!response.ok)throw new Error(\`Autoestudio module \${id} unavailable (\${response.status})\`);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:base64Bytes(record.iv)},await mediaKey(),await response.arrayBuffer());
 return JSON.parse(new TextDecoder().decode(plain));
}};
export {requestedRange as __testRequestedRange,servePrivateMedia as __testServePrivateMedia};

export default {async fetch(request,env,ctx){
 let path;try{path=decodeURIComponent(new URL(request.url).pathname)}catch{return new Response('Bad request',{status:400})}
 const media=Object.hasOwn(privateAssets,path)?privateAssets[path]:privateMedia.assets[path];
 if(media){
  if(!await mayReadPrivateMedia(request,env,path)&&!await mayReadStudentAsset(request,env,path,media.student===true))return new Response('Acceso restringido',{status:403,headers:privateHeaders()});
  if(request.method!=='GET'&&request.method!=='HEAD'){const headers=privateHeaders();headers.set('Allow','GET, HEAD');return new Response('Method not allowed',{status:405,headers});}
  return servePrivateMedia(request,env,media);
 }
 return app.fetch(request,{...env,ASSETS:routedAssets(env.ASSETS)},ctx);
}};
`,
);

for (const file of protectedFiles) {
  await moveOutOfPublicBuild(resolve("dist/client", file), file);
}
// Do not publish a map of internal source paths.
await moveOutOfPublicBuild(
  resolve("dist/client/.vite/manifest.json"),
  ".vite/manifest.json",
);
await writeFile(
  "dist/.openai/client-protection-report.json",
  JSON.stringify(
    {
      protectedFiles,
      studentProtectedFiles,
      protectedMediaFiles,
      encryptedMediaFiles: Object.values(privateMediaAssets).map(
        (record) => record.assetPath,
      ),
      encryptedClientFiles: Object.values(clientAssets).map(
        (record) => record.assetPath,
      ),
      encryptedLessonFiles: Object.values(lessonAssets).map(
        (record) => record.assetPath,
      ),
      routedWebpFiles: Object.keys(routedWebpAssets),
      routedWebpAssets: Object.values(routedWebpAssets),
      publicFiles: [...publicFiles],
      publicMediaFiles,
    },
    null,
    2,
  ),
);
await rm(quarantineRoot, { recursive: true, force: true });
console.log(
  `Protected ${protectedFiles.length} private client modules and ${protectedMediaFiles.length} premium media files; public samples retained.`,
);
