// Показ урока
function showLesson(num){
  const lessons = document.querySelectorAll('.lesson');
  lessons.forEach(l => l.style.display = 'none');
  document.getElementById('lesson-' + num).style.display = 'block';
}

// Нормализация текста
function normalize(s){
  return String(s || '').trim().toLowerCase().replace(/\s+/g,' ');
}

// Проверка теста
function checkFill(testId){
  const test = document.getElementById(testId);
  const inputs = test.querySelectorAll('input[data-answer]');
  let ok = 0;
  let messages = [];
  inputs.forEach((inp, idx) => {
    const expected = normalize(inp.getAttribute('data-answer'));
    const actual = normalize(inp.value);
    if(actual === expected){
      ok++;
    } else {
      messages.push(`Поле ${idx+1}: неправильно — правильный ответ: "${inp.getAttribute('data-answer')}"`);
    }
  });
  const result = document.getElementById('result-' + testId);
  if(ok === inputs.length){
    result.innerHTML = '<span style="color:green;font-weight:bold;">Отлично! Все ответы верны 💖</span>';
  } else {
    result.innerHTML = `<span style="color:red;font-weight:bold;">Частично верно: ${ok}/${inputs.length}</span><br>` + messages.join('<br>');
  }
}

// Сброс теста
function resetFill(testId){
  const test = document.getElementById(testId);
  const inputs = test.querySelectorAll('input[data-answer]');
  inputs.forEach(i => i.value = '');
  const result = document.getElementById('result-' + testId);
  if(result) result.innerHTML = '';
}

// По умолчанию показываем первый урок
showLesson(1);
