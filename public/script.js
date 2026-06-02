const urlInput   = document.getElementById("urlInput");
const shortenBtn = document.getElementById("shortenBtn");
const shortUrlInput = document.getElementById("shortUrl");
const copyBtn    = document.getElementById("copyBtn");
const visitBtn   = document.getElementById("visitBtn");
const resultBox  = document.getElementById("resultBox");

function isValidUrl(s) {
  try { const u = new URL(s); return u.protocol==="http:"||u.protocol==="https:"; }
  catch { return false; }
}

function setLoading(on) {
  shortenBtn.disabled = on;
  shortenBtn.innerHTML = on
    ? `<i class="fa-solid fa-spinner fa-spin"></i> Shortening...`
    : `<span class="btn-text">Shorten URL</span><i class="fa-solid fa-arrow-right"></i>`;
}

shortenBtn.addEventListener("click", async () => {
  const url = urlInput.value.trim();
  if (!url)           return toast("Please paste a URL first.", "error");
  if (!isValidUrl(url)) return toast("Enter a valid URL starting with https://", "error");

  setLoading(true);
  try {
    const res  = await fetch("/shorten", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ originalUrl: url })
    });
    const data = await res.json();
    if (data.shortUrl) {
      shortUrlInput.value = data.shortUrl;
      resultBox.style.display = "block";
      resultBox.scrollIntoView({ behavior:"smooth", block:"nearest" });
      toast("Your short link is ready!", "success");
    } else {
      toast(data.message || "Something went wrong.", "error");
    }
  } catch(e) {
    toast("Server error. Please try again.", "error");
  } finally { setLoading(false); }
});

urlInput.addEventListener("keydown", e => { if(e.key==="Enter") shortenBtn.click(); });

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(shortUrlInput.value);
    copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
    copyBtn.style.background = "#15803d";
    setTimeout(()=>{ copyBtn.innerHTML=`<i class="fa-regular fa-copy"></i> Copy`; copyBtn.style.background=""; }, 2500);
  } catch { document.execCommand("copy"); }
});

visitBtn.addEventListener("click", () => {
  if (shortUrlInput.value) window.open(shortUrlInput.value, "_blank", "noopener");
});

/* TOAST */
function toast(msg, type="success") {
  document.querySelector(".sl-toast")?.remove();
  const t = document.createElement("div");
  t.className = "sl-toast";
  t.innerHTML = `<i class="fa-solid ${type==="success"?"fa-circle-check":"fa-circle-exclamation"}"></i> ${msg}`;
  Object.assign(t.style, {
    position:"fixed", bottom:"28px", right:"28px", zIndex:"9999",
    display:"flex", alignItems:"center", gap:"10px",
    padding:"13px 20px", borderRadius:"10px",
    background: type==="success"?"#22c55e":"#ef4444",
    color:"#fff", fontSize:"13px", fontWeight:"600",
    fontFamily:"Inter,sans-serif", boxShadow:"0 8px 24px rgba(0,0,0,0.18)",
    animation:"fadeUp 0.3s ease"
  });
  if(!document.getElementById("sl-toast-style")) {
    const s = document.createElement("style");
    s.id = "sl-toast-style";
    s.textContent = `@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`;
    document.head.appendChild(s);
  }
  document.body.appendChild(t);
  setTimeout(()=>{ t.style.opacity="0"; t.style.transition="opacity 0.3s"; setTimeout(()=>t.remove(),300); },3000);
}

/* NAVBAR SCROLL */
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 10);
});

/* SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const el = document.querySelector(a.getAttribute("href"));
    if(el){ e.preventDefault(); el.scrollIntoView({behavior:"smooth"}); }
  });
});