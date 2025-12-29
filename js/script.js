const API = "pub_2501573d5a66fa29132ca8fa301fb38bbf7cc";
const url = "https://newsdata.io/api/1/news?language=en&country=in&q=";

const cardContainer = document.querySelector(".cards-container");
const newsTemplete = document.getElementById("templete-card");

window.addEventListener("load", () => fetchNews("india"));

async function fetchNews(query) {
  try {
    const response = await fetch(
      `${url}${encodeURIComponent(query)}&apikey=${API}`
    );

    if (!response.ok) throw new Error("API failed");

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      cardContainer.innerHTML = "<p>No news found</p>";
      return;
    }

    bindData(data.results);

  } catch (err) {
    console.error(err);
    cardContainer.innerHTML = "<p>Unable to load news</p>";
  }
}

function bindData(articles) {
  cardContainer.innerHTML = "";

  articles.forEach(article => {
    if (!article.image_url) return;

    const cardclone = newsTemplete.content.cloneNode(true);
    filldataincard(cardclone, article);
    cardContainer.appendChild(cardclone);
  });
}

function filldataincard(cardclone, article) {
  const newsimg = cardclone.querySelector("#news-img");
  const newstitle = cardclone.querySelector("#news-title");
  const newssrc = cardclone.querySelector("#news-source");
  const newsdec = cardclone.querySelector("#news-desc");

  newsimg.src = article.image_url;
  newstitle.textContent = article.title;
  newsdec.textContent = article.description || "";

  const date = new Date(article.pubDate).toLocaleString("en-IN");
  newssrc.textContent = `${article.source_id} • ${date}`;

  cardclone.firstElementChild.addEventListener("click", () => {
    window.open(article.link, "_blank");
  });
}

let csn = null;
function onNavItemClick(id) {
  fetchNews(id);
  const navitem = document.getElementById(id);
  csn?.classList.remove("active");
  csn = navitem;
  csn.classList.add("active");
}

const searchbtn = document.getElementById("searchbtn");
const searchtxt = document.getElementById("search");

searchbtn.addEventListener("click", () => {
  const q = searchtxt.value.trim();
  if (!q) return;
  fetchNews(q);
  csn?.classList.remove("active");
  csn = null;
});
