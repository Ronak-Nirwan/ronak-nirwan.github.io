const text = "Gameplay Programmer | Unity Developer | Multiplayer Systems | C# | Python";

let index = 0;

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
});

function type() {

    if(index < text.length){

        document.getElementById("typingText").innerHTML += text.charAt(index);

        index++;

        setTimeout(type,50);

    }

}

type();

const projectCards = document.querySelectorAll(".project-card");
const mobileBreakpoint = window.matchMedia("(max-width: 768px)");

function loadPreviewMedia(card) {
    const mediaContainer = card.querySelector(".project-preview-media");

    if (!mediaContainer || mediaContainer.dataset.loaded === "true") {
        return;
    }

    const link = document.createElement("a");
    link.href = mediaContainer.dataset.videoLink;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "project-video-link";
    link.setAttribute("aria-label", mediaContainer.dataset.videoTitle || "Open gameplay video on YouTube");

    const image = document.createElement("img");
    image.src = mediaContainer.dataset.thumbnail;
    image.alt = mediaContainer.dataset.videoTitle || "Project gameplay video thumbnail";
    image.loading = "lazy";

    const badge = document.createElement("span");
    badge.className = "project-video-badge";
    badge.textContent = "Watch on YouTube";

    const play = document.createElement("span");
    play.className = "project-video-play";
    play.setAttribute("aria-hidden", "true");
    play.textContent = ">";

    link.appendChild(image);
    link.appendChild(play);
    link.appendChild(badge);
    mediaContainer.appendChild(link);
    mediaContainer.dataset.loaded = "true";
    mediaContainer.classList.add("is-loaded");
}

function unloadPreviewMedia(card) {
    const mediaContainer = card.querySelector(".project-preview-media");

    if (!mediaContainer || mediaContainer.dataset.loaded !== "true") {
        return;
    }

    mediaContainer.innerHTML = "";
    mediaContainer.dataset.loaded = "false";
    mediaContainer.classList.remove("is-loaded");
}

function openProjectCard(card) {
    card.classList.add("is-active");
    card.querySelector(".project-preview")?.setAttribute("aria-hidden", "false");
    loadPreviewMedia(card);
}

function closeProjectCard(card) {
    card.classList.remove("is-active");
    card.querySelector(".project-preview")?.setAttribute("aria-hidden", "true");
    unloadPreviewMedia(card);
}

function closeOtherCards(activeCard) {
    projectCards.forEach((card) => {
        if (card !== activeCard) {
            closeProjectCard(card);
        }
    });
}

projectCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        if (!mobileBreakpoint.matches) {
            closeOtherCards(card);
            openProjectCard(card);
        }
    });

    card.addEventListener("mouseleave", () => {
        if (!mobileBreakpoint.matches) {
            closeProjectCard(card);
        }
    });

    card.addEventListener("focusin", () => {
        closeOtherCards(card);
        openProjectCard(card);
    });

    card.addEventListener("focusout", (event) => {
        if (!mobileBreakpoint.matches && !card.contains(event.relatedTarget)) {
            closeProjectCard(card);
        }
    });

    card.addEventListener("click", (event) => {
        if (!mobileBreakpoint.matches) {
            return;
        }

        const interactiveTarget = event.target.closest("a, iframe");

        if (interactiveTarget) {
            return;
        }

        const isOpen = card.classList.contains("is-active");
        closeOtherCards(card);

        if (isOpen) {
            closeProjectCard(card);
        } else {
            openProjectCard(card);
        }
    });
});

document.addEventListener("click", (event) => {
    const clickedInsideProjectCard = event.target.closest(".project-card");

    if (!clickedInsideProjectCard) {
        projectCards.forEach((card) => {
            closeProjectCard(card);
        });
    }
});

mobileBreakpoint.addEventListener("change", () => {
    projectCards.forEach((card) => {
        closeProjectCard(card);
    });
});

const projectRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            projectRevealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".project-reveal").forEach((card) => {
    projectRevealObserver.observe(card);
});
