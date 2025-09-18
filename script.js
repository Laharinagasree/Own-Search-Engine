// Select elements
let input = document.querySelector(".search-box input");
let btn = document.querySelector(".btn button");
let images = document.querySelector(".images");
let load = document.querySelector("#load");
let download = document.querySelector("#download");

// Unsplash API key
const accessKey = "qP_GxZrUoar1HfJ4jZXOtzwmTwpHwgQzONLjv222kLI"; // replace with your real key
let page = 1;

// Function to get images
async function getResponse() {
  let keyword = input.value.trim();
  if (!keyword) {
    alert("Please enter a search keyword");
    return;
  }

  let url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;

  try {
    let response = await fetch(url);
    let data = await response.json();
    let results = data.results;

    load.style.display = "block";
    console.log(results);

    // Clear old results only when page = 1 (new search)
    if (page === 1) {
      images.innerHTML = "";
    }

    if (results && results.length > 0) {
      results.forEach(result => {
        let li = document.createElement("li");
        li.classList.add("image");

        li.innerHTML = `
          <img src="${result.urls.small}" alt="${result.alt_description || 'image'}">
          <div class="details">
            <span class="title">${result.alt_description || 'Untitled'}</span>
            <div class="actions">
              <a href="${result.links.html}" target="_blank">View</a>
              <a href="${result.links.download}" target="_blank" download>
                Download
              </a>
            </div>
          </div>
        `;

        images.appendChild(li);
      });
    } else {
      images.innerHTML = `<p>No results found for "${keyword}"</p>`;
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    images.innerHTML = `<p>Something went wrong. Please try again later.</p>`;
  }
}

// Event listener for button
btn.addEventListener("click", () => {
  page = 1;
  getResponse();
});

// Event listener for load more button
load.addEventListener("click", () => {
  page++;
  getResponse();
});