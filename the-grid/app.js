const STORAGE_KEY = "the_grid_posts_v1";

const DEFAULT_POSTS = [
  {
    id: 101,
    author: "Valkyrie_Zero",
    category: "Cyberpunk & RPG",
    title: "Finally finished my no-cyberware stealth run in Night Sector!",
    body: "Took 42 hours and way too many reloads, but clearing the final Arasaka tower encounter using only optical smoke and EMP grenades felt incredible. Anyone else tried low-tech challenge runs?",
    banner: "assets/post-banner.svg",
    timestamp: "2 hours ago",
    createdAt: Date.now() - 7200000,
    votes: 148,
    userVote: 0,
    comments: [
      { author: "ChromeDoctor", text: "Respect! That rooftop sniper section without reflex boosters is brutal." },
      { author: "SynthKid84", text: "EMP grenades are seriously underrated in late-game stealth builds." }
    ]
  },
  {
    id: 102,
    author: "LaserDrift",
    category: "Synthwave & Indie",
    title: "Top 3 synthwave rhythm racers you need to play this weekend",
    body: "If you love outrun aesthetics, reactive neon highways, and high-BPM basslines, check out Neon Overdrive, GridRunner DX, and Midnight Vector. All three run locked at 120fps on Steam Deck.",
    banner: "",
    timestamp: "5 hours ago",
    createdAt: Date.now() - 18000000,
    votes: 94,
    userVote: 0,
    comments: [
      { author: "PixelPulse", text: "GridRunner DX soundtrack lives rent-free in my head." }
    ]
  },
  {
    id: 103,
    author: "Kestrel_FPS",
    category: "Arena & FPS",
    title: "Sensitivity & FOV sweet spot for fast-paced arena shooters?",
    body: "I recently switched from 90 FOV to 105 FOV and lowered my eDPI by 20%. Tracking mid-air targets feels way smoother, though long-range flicks took a few days to relearn. What are you all running?",
    banner: "",
    timestamp: "9 hours ago",
    createdAt: Date.now() - 32400000,
    votes: 67,
    userVote: 0,
    comments: []
  },
  {
    id: 104,
    author: "HexModder",
    category: "Rigs & Setups",
    title: "Installed custom cyan LED diffuser strips behind my ultrawide",
    body: "Paired bias lighting behind my 34-inch OLED with a dark obsidian desktop theme. Zero eye strain during late-night raids and the synthwave glow hits just right.",
    banner: "",
    timestamp: "1 day ago",
    createdAt: Date.now() - 86400000,
    votes: 112,
    userVote: 0,
    comments: [
      { author: "Valkyrie_Zero", text: "Bias lighting is a game changer for OLED panels at night." }
    ]
  }
];

let posts = loadPosts();
let activeCategory = "all";
let activeSort = "hot";
let searchQuery = "";

function loadPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (err) {
    console.warn("Storage unavailable, using default posts.", err);
  }
  return structuredClone(DEFAULT_POSTS);
}

function savePosts() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (err) {
    console.warn("Could not persist posts to localStorage.", err);
  }
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function renderPosts() {
  const container = document.getElementById("postsContainer");
  const statPosts = document.getElementById("statPosts");
  statPosts.textContent = posts.length;

  let filtered = posts.filter((post) => {
    const matchesCat = activeCategory === "all" || post.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.body.toLowerCase().includes(q) ||
      post.author.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  if (activeSort === "hot") {
    filtered.sort((a, b) => b.votes - a.votes);
  } else {
    filtered.sort((a, b) => b.createdAt - a.createdAt);
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="cyber-card p-4 text-center">
        <p class="text-cyan mb-1 fw-bold">// NO SIGNALS DETECTED</p>
        <p class="small text-light-muted mb-0">No transmissions match your current filter. Try clearing your search or starting a new post.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered
    .map((post) => {
      const upClass = post.userVote === 1 ? "voted-up" : "";
      const downClass = post.userVote === -1 ? "voted-down" : "";
      const bannerHTML = post.banner
        ? `<img src="${escapeHTML(post.banner)}" alt="Cyberpunk synthwave visual for ${escapeHTML(post.title)}" class="img-fluid rounded border border-info border-opacity-25 my-2">`
        : "";

      const commentsHTML =
        post.comments.length > 0
          ? post.comments
              .map(
                (c) => `
              <div class="comment-item mb-2">
                <span class="small fw-bold text-cyan">@${escapeHTML(c.author)}</span>
                <p class="small text-light mb-0">${escapeHTML(c.text)}</p>
              </div>`
              )
              .join("")
          : `<p class="small text-light-muted mb-2">No replies yet. Be the first to transmit a response.</p>`;

      return `
        <article class="cyber-card post-card d-flex" aria-label="Post by ${escapeHTML(post.author)}">
          <div class="vote-rail d-flex flex-column align-items-center justify-content-start py-3 px-2 gap-1">
            <button type="button" class="vote-btn ${upClass}" data-action="upvote" data-id="${post.id}" aria-label="Upvote post" aria-pressed="${post.userVote === 1}">&#9650;</button>
            <span class="fw-bold small text-white">${post.votes}</span>
            <button type="button" class="vote-btn ${downClass}" data-action="downvote" data-id="${post.id}" aria-label="Downvote post" aria-pressed="${post.userVote === -1}">&#9660;</button>
          </div>

          <div class="flex-grow-1 p-3">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
              <span class="channel-pill">${escapeHTML(post.category)}</span>
              <span class="small text-light-muted">Posted by <strong class="text-cyan">@${escapeHTML(post.author)}</strong> &bull; ${escapeHTML(post.timestamp)}</span>
            </div>

            <h3 class="h5 text-white mb-2">${escapeHTML(post.title)}</h3>
            <p class="text-light-muted small mb-2">${escapeHTML(post.body)}</p>
            ${bannerHTML}

            <div class="d-flex align-items-center gap-3 mt-3">
              <button type="button" class="btn btn-sm cyber-btn-outline" data-action="toggle-comments" data-id="${post.id}" aria-expanded="false" aria-controls="comments-${post.id}">
                Comments (${post.comments.length})
              </button>
            </div>

            <div class="comment-box mt-3 pt-3 d-none" id="comments-${post.id}">
              <div class="mb-3">${commentsHTML}</div>
              <form class="d-flex gap-2 comment-form" data-id="${post.id}">
                <label for="comment-input-${post.id}" class="visually-hidden">Add a comment</label>
                <input type="text" id="comment-input-${post.id}" class="form-control form-control-sm cyber-input" placeholder="Write a reply..." required maxlength="240">
                <button type="submit" class="btn btn-sm cyber-btn-primary">Reply</button>
              </form>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

document.getElementById("postsContainer").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const action = btn.dataset.action;
  const postId = Number(btn.dataset.id);
  const post = posts.find((p) => p.id === postId);
  if (!post) return;

  if (action === "upvote") {
    if (post.userVote === 1) {
      post.votes -= 1;
      post.userVote = 0;
    } else {
      post.votes += post.userVote === -1 ? 2 : 1;
      post.userVote = 1;
    }
    savePosts();
    renderPosts();
  } else if (action === "downvote") {
    if (post.userVote === -1) {
      post.votes += 1;
      post.userVote = 0;
    } else {
      post.votes -= post.userVote === 1 ? 2 : 1;
      post.userVote = -1;
    }
    savePosts();
    renderPosts();
  } else if (action === "toggle-comments") {
    const box = document.getElementById(`comments-${postId}`);
    if (box) {
      const isHidden = box.classList.toggle("d-none");
      btn.setAttribute("aria-expanded", String(!isHidden));
    }
  }
});

document.getElementById("postsContainer").addEventListener("submit", (e) => {
  if (!e.target.classList.contains("comment-form")) return;
  e.preventDefault();

  const postId = Number(e.target.dataset.id);
  const input = document.getElementById(`comment-input-${postId}`);
  const text = input.value.trim();
  if (!text) return;

  const post = posts.find((p) => p.id === postId);
  if (post) {
    post.comments.push({
      author: "GridGuest",
      text
    });
    savePosts();
    renderPosts();
    const box = document.getElementById(`comments-${postId}`);
    if (box) box.classList.remove("d-none");
  }
});

document.getElementById("newPostForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const author = document.getElementById("postAuthor").value.trim() || "AnonymousNode";
  const category = document.getElementById("postCategory").value;
  const title = document.getElementById("postTitle").value.trim();
  const body = document.getElementById("postBody").value.trim();

  if (!title || !body) return;

  const newPost = {
    id: Date.now(),
    author,
    category,
    title,
    body,
    banner: "",
    timestamp: "Just now",
    createdAt: Date.now(),
    votes: 1,
    userVote: 1,
    comments: []
  };

  posts.unshift(newPost);
  savePosts();
  renderPosts();

  e.target.reset();
  const modalEl = document.getElementById("createPostModal");
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();
});

document.getElementById("categoryFilters").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-category]");
  if (!btn) return;

  document.querySelectorAll("#categoryFilters button").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  document.getElementById("feedHeading").textContent =
    activeCategory === "all" ? "All Transmissions" : `# ${activeCategory}`;
  renderPosts();
});

document.querySelectorAll("button[data-sort]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("button[data-sort]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeSort = btn.dataset.sort;
    renderPosts();
  });
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderPosts();
});

document.getElementById("resetDataBtn").addEventListener("click", () => {
  posts = structuredClone(DEFAULT_POSTS);
  savePosts();
  renderPosts();
});

renderPosts();
