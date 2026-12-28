// projects.js의 목록을 카드로 그립니다. 카드를 더할 때 이 파일은 고치지 않아도 됩니다.
(function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function row(list, name, value, className) {
    if (!value) return;
    var line = el('div', className);
    line.append(el('dt', '', name), el('dd', '', value));
    list.append(line);
  }

  function link(text, href, className, title) {
    var a = el('a', className, text);
    a.href = href;
    a.setAttribute('aria-label', title + ' ' + text);
    return a;
  }

  function card(p) {
    var article = el('article', p.main ? 'card card-main' : 'card');
    var body = el('div', 'card-body');
    body.append(el('p', 'kind', p.kind), el('h3', '', p.title));

    var story = el('dl', 'story');
    row(story, '문제', p.problem);
    row(story, '방법', p.method);
    row(story, '결과', p.result, 'result');
    body.append(story);

    var links = el('p', 'links');
    if (p.demo) links.append(link('데모 보기', p.demo, 'btn', p.title));
    if (p.code) links.append(link('코드', p.code, '', p.title));
    if (p.tools) links.append(el('span', 'tools', p.tools.join(' · ')));
    body.append(links);
    if (p.note) body.append(el('p', 'note', p.note));
    article.append(body);

    if (p.image || p.evidence) {
      var proof = el('div', 'proof');
      if (p.image) {
        var img = el('img');
        img.src = p.image.src; img.alt = p.image.alt || '';
        img.width = p.image.width; img.height = p.image.height;
        proof.append(img);
      }
      if (p.evidence) {
        proof.append(el('p', 'proof-title', '찾아낸 결함 하나'));
        var facts = el('dl', 'facts');
        row(facts, '확인', p.evidence.check);
        row(facts, '기대', p.evidence.expected);
        row(facts, '실제', p.evidence.actual, 'bad');
        proof.append(facts);
      }
      article.append(proof);
    }
    return article;
  }

  var box = document.getElementById('cards');
  (window.PROJECTS || []).forEach(function (p) { box.append(card(p)); });
})();
