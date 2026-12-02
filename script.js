/* 현재 연도 자동 표시 */
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

/* FEATURED GAME 자동 슬라이드 */
const featuredGames = [
    { image: "images/After-School-Sweets-Club.png", alt: "방과후 디저트부 게임 대표 이미지", genre: "ACTION · BATTLE ROYALE", title: "방과후 디저트부", subtitle: "달콤한 비밀과 총력전", target: "#game-after-school" },
    { image: "images/BlueArchess.png", alt: "BlueArchess 게임 대표 이미지", genre: "STRATEGY · BOARD GAME", title: "BlueArchess", subtitle: "블루 아카이브 캐릭터와 함께하는 체스", target: "#game-bluearchess" },
    { image: "images/STELDodge.png", alt: "STELDodge 게임 대표 이미지", genre: "CASUAL · SURVIVAL", title: "STELDodge", subtitle: "지뢰와 시선을 피해 최대한 오래 생존하라", target: "#game-steldodge" },
    { image: "images/JumPenguin.png", alt: "JumPenguin 게임 대표 이미지", genre: "ACTION · ENDLESS RUNNER", title: "JumPenguin", subtitle: "점프와 슬라이드로 최고 기록에 도전", target: "#game-jumpenguin" }
];

const featuredArt = document.querySelector(".featured-art");
const featuredImage = document.getElementById("featuredImage");
const featuredIndex = document.getElementById("featuredIndex");
const featuredGenre = document.getElementById("featuredGenre");
const featuredTitle = document.getElementById("featuredTitle");
const featuredSubtitle = document.getElementById("featuredSubtitle");
const featuredDots = [...document.querySelectorAll(".featured-dot")];
const featuredShowcase = document.querySelector(".featured-showcase");
const featuredPrev = document.getElementById("featuredPrev");
const featuredNext = document.getElementById("featuredNext");

let currentFeaturedIndex = 0;
let featuredTimer = null;
const FEATURED_INTERVAL = 7000;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showFeaturedGame(index) {
    if (!featuredGames.length || !featuredImage || !featuredArt) return;

    currentFeaturedIndex = (index + featuredGames.length) % featuredGames.length;
    const game = featuredGames[currentFeaturedIndex];

    featuredArt.classList.toggle("is-portrait", currentFeaturedIndex === 3);
    const featuredLink = document.getElementById("featuredLink");
    if (featuredLink) {
        featuredLink.href = game.target;
        featuredLink.setAttribute("aria-label", `${game.title} 소개로 이동`);
    }
    featuredArt.classList.add("is-changing");
    window.setTimeout(() => {
        featuredImage.src = game.image;
        featuredImage.alt = game.alt;
        featuredGenre.textContent = game.genre;
        featuredTitle.textContent = game.title;
        featuredSubtitle.textContent = game.subtitle;
        featuredIndex.textContent = `${String(currentFeaturedIndex + 1).padStart(2, "0")} / ${String(featuredGames.length).padStart(2, "0")}`;

        featuredDots.forEach((dot, i) => {
            const active = i === currentFeaturedIndex;
            dot.classList.toggle("is-active", active);
            dot.setAttribute("aria-pressed", String(active));
        });
        featuredArt.classList.remove("is-changing");
    }, prefersReducedMotion ? 0 : 140);
}

function stopFeaturedAutoplay() {
    if (featuredTimer) {
        clearInterval(featuredTimer);
        featuredTimer = null;
    }
}
function startFeaturedAutoplay() {
    stopFeaturedAutoplay();
    if (prefersReducedMotion || document.hidden) return;
    featuredTimer = setInterval(() => showFeaturedGame(currentFeaturedIndex + 1), FEATURED_INTERVAL);
}
function moveFeatured(index) {
    showFeaturedGame(index);
    startFeaturedAutoplay();
}

featuredPrev?.addEventListener("click", () => moveFeatured(currentFeaturedIndex - 1));
featuredNext?.addEventListener("click", () => moveFeatured(currentFeaturedIndex + 1));
featuredDots.forEach(dot => dot.addEventListener("click", () => moveFeatured(Number(dot.dataset.slide))));
featuredShowcase?.addEventListener("mouseenter", stopFeaturedAutoplay);
featuredShowcase?.addEventListener("mouseleave", startFeaturedAutoplay);
featuredShowcase?.addEventListener("focusin", stopFeaturedAutoplay);
featuredShowcase?.addEventListener("focusout", startFeaturedAutoplay);
document.addEventListener("visibilitychange", () => document.hidden ? stopFeaturedAutoplay() : startFeaturedAutoplay());

showFeaturedGame(0);
startFeaturedAutoplay();

/* YouTube 영상은 사용자가 재생 버튼을 눌렀을 때 로드합니다. */
function playYouTube(button, videoId) {
    const container = button.closest(".youtube-thumbnail");
    const player = container?.querySelector(".youtube-player");
    if (!container || !player || !videoId) return;
    player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    container.classList.add("is-playing");
}

/* 로컬 영상 재생 */
function playLocalVideo(button) {
    const container = button.closest(".local-video-thumbnail");
    const video = container?.querySelector(".local-video-player");
    if (!container || !video) return;

    container.classList.add("is-playing");
    const playPromise = video.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.error("동영상 재생에 실패했습니다:", error);
            container.classList.remove("is-playing");
        });
    }
}

/* 페이지 내 링크로 이동할 때 sticky 헤더를 고려해 부드럽게 이동합니다. */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const target = document.querySelector(targetId);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
        history.replaceState(null, "", targetId);
    });
});
