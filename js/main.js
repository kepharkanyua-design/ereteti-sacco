const member = document.querySelector('#member');
const litres = document.querySelector('#litres');
const memberMessage = document.querySelector('#member-message');
const litresMessage = document.querySelector('#litres-message');
const form = document.querySelector('#delivery-form');

function checkMember() {
  if (!member) return;
  const valid = /^ER-[0-9]{4}$/.test(member.value.trim().toUpperCase());
  member.classList.toggle('invalid', !valid);
  memberMessage.textContent = valid ? '' : 'A member number looks like ER-0001';
}

function checkLitres() {
  if (!litres) return;
  const value = Number(litres.value);
  const valid = Number.isFinite(value) && value > 0 && value <= 60;
  litres.classList.toggle('invalid', !valid);
  litresMessage.textContent = valid ? '' : 'Litres must be more than 0 and at most 60.';
}

function recordDelivery(event) {
  checkMember();
  checkLitres();
  if (member && member.classList.contains('invalid')) {
    event.preventDefault();
    member.focus();
  } else if (litres && litres.classList.contains('invalid')) {
    event.preventDefault();
    litres.focus();
  }
}

if (member) member.addEventListener('input', checkMember);
if (litres) litres.addEventListener('input', checkLitres);
if (form) form.addEventListener('submit', recordDelivery);

const routeSearch = document.querySelector('#route-search');

if (routeSearch) {
  const sections = document.querySelectorAll('main section');
  const count = document.querySelector('#route-count');

  routeSearch.addEventListener('input', () => {
    const term = routeSearch.value.toLowerCase();
    let visible = 0;

    sections.forEach((section) => {
      const matches = section.textContent.toLowerCase().includes(term);
      section.hidden = !matches;
      if (matches) visible++;
    });

    count.textContent = visible + ' route' + (visible === 1 ? '' : 's') + ' found';
  });
}

const table = document.querySelector('.table-scroll table');
const totalCell = document.querySelector('#accepted-total');

if (table && totalCell) {
  let total = 0;

  table.querySelectorAll('tbody tr').forEach((row) => {
    const cells = row.querySelectorAll('td');
    if (cells.length > 4 && cells[4].textContent.trim() === 'Yes') {
      total += Number(cells[3].textContent);
    }
  });

  totalCell.textContent = total.toFixed(2);
}
