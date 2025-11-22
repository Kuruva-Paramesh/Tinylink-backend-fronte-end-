const form = document.getElementById('linkForm');
const linksTable = document.getElementById('linksTable');

async function fetchLinks() {
  const res = await fetch('/api/links');
  const data = await res.json();
  linksTable.innerHTML = '';
  data.forEach(link => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><a href="/${link.code}" target="_blank">${link.code}</a></td>
      <td>${link.url}</td>
      <td>${link.clicks}</td>
      <td>${link.last_clicked || '-'}</td>
    `;
    linksTable.appendChild(row);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const url = document.getElementById('url').value;
  const code = document.getElementById('code').value;
  await fetch('/api/links', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url, code })
  });
  form.reset();
  fetchLinks();
});

fetchLinks();
