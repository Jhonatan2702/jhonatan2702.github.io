{
  const $ = s => document.querySelector(s);
  const br = n => n.toLocaleString('pt-BR');

  // Dashboard de demonstração: dados fictícios, em milhares de reais
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  const cats = ['Alimentos', 'Bebidas', 'Limpeza', 'Higiene'];
  const meta = { Centro: 100, Norte: 70, Sul: 55 }; // por mês
  const vendas = { // loja -> mês -> categoria
    Centro: [[42, 21, 14, 11], [40, 25, 13, 10], [46, 22, 16, 12], [49, 24, 17, 13], [52, 26, 16, 14], [57, 31, 18, 15]],
    Norte: [[28, 15, 9, 8], [27, 18, 9, 7], [30, 15, 11, 8], [29, 16, 10, 9], [33, 18, 12, 9], [35, 22, 12, 10]],
    Sul: [[25, 12, 8, 6], [23, 14, 7, 6], [24, 11, 8, 7], [22, 12, 8, 6], [26, 13, 9, 7], [29, 17, 9, 8]]
  };
  let loja = 'Todas', mes = null;
  const soma = a => a.reduce((x, y) => x + y, 0);

  const desenhar = () => {
    const lojas = loja === 'Todas' ? Object.keys(vendas) : [loja];
    const porMes = meses.map((_, m) => soma(lojas.map(l => soma(vendas[l][m]))));
    const quais = mes === null ? meses.map((_, m) => m) : [mes];
    const total = soma(quais.map(m => porMes[m]));
    const alvo = soma(lojas.map(l => meta[l])) * quais.length;
    const porCat = cats.map((c, i) => [c, soma(lojas.map(l => soma(quais.map(m => vendas[l][m][i]))))]);
    const maxMes = Math.max(...porMes), maxCat = Math.max(...porCat.map(c => c[1]));

    $('#d-total').textContent = `R$ ${br(total)} mil`;
    $('#d-meta').textContent = `${Math.round(total / alvo * 100)}%`;
    $('#d-periodo').textContent = mes === null ? 'Janeiro a junho' : `Só ${meses[mes]}`;
    document.querySelectorAll('#d-lojas button').forEach(b => b.setAttribute('aria-pressed', b.dataset.loja === loja));
    document.querySelectorAll('#d-meses button').forEach((b, m) => {
      b.setAttribute('aria-pressed', m === mes);
      b.setAttribute('aria-label', `${meses[m]}: R$ ${br(porMes[m])} mil`);
      b.classList.toggle('apagado', mes !== null && m !== mes);
      b.querySelector('b').textContent = br(porMes[m]);
      b.querySelector('i').style.height = `${porMes[m] / maxMes * 100}%`;
    });
    document.querySelectorAll('#d-cats li').forEach((li, i) => {
      li.querySelector('b').textContent = `R$ ${br(porCat[i][1])} mil`;
      li.querySelector('i').style.width = `${porCat[i][1] / maxCat * 100}%`;
    });
  };
  $('#d-lojas').innerHTML = ['Todas', ...Object.keys(vendas)].map(l => `<button type="button" data-loja="${l}">${l}</button>`).join('');
  $('#d-meses').innerHTML = meses.map(m => `<button type="button"><b></b><span><i></i></span>${m}</button>`).join('');
  $('#d-cats').innerHTML = cats.map(c => `<li><span>${c}</span><b></b><div><i></i></div></li>`).join('');
  $('#d-lojas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { loja = b.dataset.loja; desenhar(); } });
  document.querySelectorAll('#d-meses button').forEach((b, m) => b.addEventListener('click', () => { mes = mes === m ? null : m; desenhar(); }));
  desenhar();

  // Calculadora de horas
  const plural = (n, um, varios) => `${br(n)} ${n === 1 ? um : varios}`;
  const calcular = () => {
    const p = +$('#c-pessoas').value, h = +$('#c-horas').value;
    const ano = p * h * 52;
    $('#c-pessoas-v').textContent = plural(p, 'pessoa', 'pessoas');
    $('#c-horas-v').textContent = plural(h, 'hora', 'horas');
    $('#c-ano').textContent = `${br(ano)} horas`;
    $('#c-dias').textContent = br(Math.round(ano / 8));
    $('#c-metade').textContent = `${br(ano / 2)} horas`;
    $('#c-zap').href = 'https://wa.me/5585992668304?text=' + encodeURIComponent(
      `Olá, Jhonatan! Fiz a conta no seu site: ${plural(p, 'pessoa', 'pessoas')} com ${plural(h, 'hora', 'horas')} por semana de tarefa repetitiva, cerca de ${br(ano)} horas por ano. Dá para automatizar?`);
  };
  ['#c-pessoas', '#c-horas'].forEach(s => $(s).addEventListener('input', calcular));
  calcular();
}
