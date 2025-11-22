// In-memory array to store links
let links = [];

// DOM elements
const form = document.getElementById('link-form');
const urlInput = document.getElementById('url');
const codeInput = document.getElementById('code');
const tableBody = document.getElementById('links-table-body');

// Render table
function renderTable() {
  tableBody.innerHTML = '';
  links.forEach((link, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <a href="${link.url}" target="_blank" onclick="incrementClicks(event, ${index})">
          ${link.code}
        </a>
      </td>
      <td>${link.url}</td>
      <td>${link.clicks}</td>
      <td>${link.lastClicked || '-'}</td>
      <td>
        <button onclick="editLink(${index})">Edit</button>
        <button onclick="deleteLink(${index})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Add link
form.addEventListener('submit', e => {
  e.preventDefault();
  const url = urlInput.value.trim();
  let code = codeInput.value.trim();
  if (!url) return alert('Enter URL!');
  if (!code) code = Math.random().toString(36).substring(2, 8); // random 6 chars

  links.push({
    url,
    code,
    clicks: 0,
    lastClicked: null
  });

  renderTable();
  form.reset();
});

// Delete link
function deleteLink(index) {
  links.splice(index, 1);
  renderTable();
}

// Edit link
function editLink(index) {
  const newUrl = prompt("Edit URL:", links[index].url);
  const newCode = prompt("Edit Code (6-8 chars):", links[index].code);
  if (newUrl && newCode) {
    links[index].url = newUrl;
    links[index].code = newCode;
    renderTable();
  }
}

// Increment clicks and update last clicked
function incrementClicks(event, index) {
  event.preventDefault(); // prevent immediate navigation
  links[index].clicks += 1;
  links[index].lastClicked = new Date().toLocaleString();
  renderTable();
  window.open(links[index].url, "_blank");
}

// Initial render (empty table)
renderTable();
