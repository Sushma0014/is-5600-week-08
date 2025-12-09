const html = window.nanohtml;

// INITIAL VALUES
let offset = 0;
const limit = 10;
let tag = "";   // no filter

// FIRST LOAD
loadPrints();

// --------------------------------------
// FETCH PRODUCTS FROM YOUR API
// --------------------------------------
function loadPrints() {
  const qs = `?offset=${offset}&limit=${limit}${tag ? "&tag=" + tag : ""}`;

  fetch(`/products${qs}`)
    .then((res) => res.json())
    .then((prints) => {
      console.log("PRINTS FROM API:", prints);
      render({ prints, offset, limit, tag });
    })
    .catch((err) => console.error("Fetch error:", err));
}

// --------------------------------------
// RENDER MAIN VIEW
// --------------------------------------
function render({ prints, offset, limit, tag }) {
  document.body.innerHTML = "";
  document.body.appendChild(html`
    <article>
      <h2 class="f3 fw4 pa3 mv0">Prints</h2>
      <div>${renderButtons({ offset, limit })}</div>

      <div class="cf pa2">
        ${prints.map(renderPrint)}
      </div>
    </article>
  `);
}

// --------------------------------------
// PREV / NEXT BUTTONS
// --------------------------------------
function renderButtons({ offset, limit }) {
  return html`
    <div class="flex items-center justify-center pa4">
      ${offset > 0 ? renderPrev(offset, limit) : ""}
      ${renderNext(offset, limit)}
    </div>
  `;
}

function renderPrev(offset, limit) {
  return html`
    <a
      href="#"
      class="f5 no-underline black bg-animate hover-bg-black hover-white inline-flex items-center pa3 ba border-box mr4"
      onclick=${() => {
        offset -= limit;
        loadPrints(offset);
      }}
    >
      Previous
    </a>
  `;
}

function renderNext(offset, limit) {
  return html`
    <a
      href="#"
      class="f5 no-underline black bg-animate hover-bg-black hover-white inline-flex items-center pa3 ba border-box"
      onclick=${() => {
        offset += limit;
        loadPrints(offset);
      }}
    >
      Next
    </a>
  `;
}

// --------------------------------------
// RENDER EACH CARD
// --------------------------------------
function renderPrint(print) {
  if (!print || !print.urls || !print.urls.thumb) {
    console.warn("Invalid print:", print);
    return html`<div>Invalid print data</div>`;
  }

  return html`
    <div class="fl w-50 w-25-m w-20-l pa2">
      <a href="${print.links.html}" target="_blank" class="db link dim tc">
        <div
          style="background: url(${print.urls.thumb})"
          class="w-100 db outline black-10 h4 cover"
          alt="${print.alt_description}"
        ></div>

        <dl class="mt2 f6 lh-copy">
          <dd class="ml0 black truncate w-100">
            ${print.tags.map((t) => t.title).join(", ")}
          </dd>

          <dd class="ml0 gray truncate w-100">
            ${print.user.first_name} ${print.user.last_name || ""}
          </dd>
        </dl>
      </a>
    </div>
  `;
}
