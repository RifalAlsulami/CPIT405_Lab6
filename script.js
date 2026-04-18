let likes = 0;
let dislikes = 0;
let comments = [];

const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCount = document.getElementById("likeCount");
const dislikeCount = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const commentsSection = document.getElementById("commentsSection");

function setCookie(name, value, days = 7) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${date.toUTCString()}; path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let i = 0; i < cookies.length; i++) {
    const parts = cookies[i].split("=");
    const cookieName = parts[0];
    const cookieValue = parts.slice(1).join("=");
    if (cookieName === name) {
      return decodeURIComponent(cookieValue);
    }
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

function updateCounters() {
  likeCount.textContent = likes;
  dislikeCount.textContent = dislikes;
}

function disableVoting() {
  likeBtn.disabled = true;
  dislikeBtn.disabled = true;
}

function enableVoting() {
  likeBtn.disabled = false;
  dislikeBtn.disabled = false;
}

function renderComments() {
  commentsSection.innerHTML = "";

  if (comments.length === 0) {
    commentsSection.textContent = "No comments yet.";
    return;
  }

  comments.forEach(comment => {
    const div = document.createElement("div");
    div.className = "comment-item";
    div.textContent = comment;
    commentsSection.appendChild(div);
  });
}

function loadState() {
  const savedVote = getCookie("vote");
  const savedComments = getCookie("comment");
  const savedLikes = getCookie("likes");
  const savedDislikes = getCookie("dislikes");

  likes = savedLikes ? parseInt(savedLikes) : 0;
  dislikes = savedDislikes ? parseInt(savedDislikes) : 0;

  updateCounters();

  if (savedVote) {
    disableVoting();
    message.textContent = `You already voted: ${savedVote}`;
  }

  if (savedComments) {
    comments = JSON.parse(savedComments);
    renderComments();
    commentInput.disabled = true;
    submitBtn.disabled = true;
  } else {
    renderComments();
  }
}

likeBtn.addEventListener("click", () => {
  const existingVote = getCookie("vote");

  if (!existingVote) {
    likes++;
    updateCounters();

    setCookie("vote", "Like");
    setCookie("likes", likes);
    setCookie("dislikes", dislikes);

    disableVoting();
    message.textContent = "You voted: Like";
  }
});

dislikeBtn.addEventListener("click", () => {
  const existingVote = getCookie("vote");

  if (!existingVote) {
    dislikes++;
    updateCounters();

    setCookie("vote", "Dislike");
    setCookie("likes", likes);
    setCookie("dislikes", dislikes);

    disableVoting();
    message.textContent = "You voted: Dislike";
  }
});

submitBtn.addEventListener("click", () => {
  const existingComment = getCookie("comment");
  const commentText = commentInput.value.trim();

  if (existingComment) {
    message.textContent = "You already submitted a comment.";
    return;
  }

  if (commentText === "") {
    message.textContent = "Please write a comment first.";
    return;
  }

  comments.push(commentText);
  setCookie("comment", JSON.stringify(comments));

  renderComments();

  commentInput.value = "";
  commentInput.disabled = true;
  submitBtn.disabled = true;

  message.textContent = "Comment submitted successfully.";
});

resetBtn.addEventListener("click", () => {
  deleteCookie("vote");
  deleteCookie("comment");
  deleteCookie("likes");
  deleteCookie("dislikes");

  likes = 0;
  dislikes = 0;
  comments = [];

  updateCounters();
  enableVoting();
  renderComments();

  commentInput.disabled = false;
  commentInput.value = "";
  submitBtn.disabled = false;

  message.textContent = "Your vote and comment have been reset.";
});

loadState();
