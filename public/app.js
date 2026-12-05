const API = window.API_URL + '/api/tasks';
const list = document.getElementById('list');
const msg = document.getElementById('msg');

async function call(url, options) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error('Error ' + res.status);
    msg.textContent = '';
    return res.status === 204 ? null : await res.json();
  } catch (e) {
    msg.textContent = 'No se pudo conectar con la API. Revisa que esté en ejecución.';
    throw e;
  }
}

function render(tasks) {
  list.replaceChildren();
  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'Aún no hay tareas. Agrega la primera.';
    list.append(empty);
    return;
  }
  for (const t of tasks) {
    const li = document.createElement('li');
    if (t.done) li.className = 'done';

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = t.done;
    check.setAttribute('aria-label', 'Completada: ' + t.title);
    check.onchange = async () => { await call(API + '/' + t.id + '/toggle', { method: 'PATCH' }); load(); };

    const title = document.createElement('span');
    title.textContent = t.title;

    const del = document.createElement('button');
    del.className = 'link';
    del.textContent = 'Eliminar';
    del.onclick = async () => { await call(API + '/' + t.id, { method: 'DELETE' }); load(); };

    li.append(check, title, del);
    list.append(li);
  }
}

async function load() {
  render(await call(API));
}

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = document.getElementById('title');
  await call(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: input.value }),
  });
  input.value = '';
  load();
});

load().catch(() => {});
