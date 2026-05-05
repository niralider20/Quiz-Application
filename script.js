var questions = [
  {
    q: "What is the time complexity of Binary Search?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"],
    ans: 2
  },
  {
    q: "Which data structure uses LIFO order?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    ans: 1
  },
  {
    q: "What is the worst case time complexity of QuickSort?",
    options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
    ans: 2
  },
  {
    q: "Which data structure is used in BFS (Breadth First Search)?",
    options: ["Stack", "Heap", "Queue", "Tree"],
    ans: 2
  },
  {
    q: "What is the best case time complexity of Bubble Sort?",
    options: ["O(n²)", "O(n log n)", "O(log n)", "O(n)"],
    ans: 3
  },
  {
    q: "In a Min-Heap, the root node contains?",
    options: ["Maximum value", "Minimum value", "Middle value", "Random value"],
    ans: 1
  }
];

var current = 0;
var answered = false;

function render() {
  if (current >= questions.length) {
    showResult();
    return;
  }

  var q = questions[current];
  var box = document.getElementById('quiz-box');
  var html = '';

  html += '<div class="q-number">Question ' + (current + 1) + ' of ' + questions.length + '</div>';
  html += '<div class="q-text">' + q.q + '</div>';

  for (var j = 0; j < q.options.length; j++) {
    html += '<button class="option" id="opt-' + j + '" onclick="check(' + j + ')">' + q.options[j] + '</button>';
  }

  html += '<div class="feedback" id="feedback"></div>';
  html += '<button class="next-btn" id="next-btn" onclick="nextQ()">Next &rarr;</button>';

  box.innerHTML = html;
}

function check(selected) {
  if (answered) return;
  answered = true;

  var q = questions[current];
  var fb = document.getElementById('feedback');
  var opts = document.querySelectorAll('.option');

  opts.forEach(function(b) { b.disabled = true; });

  if (selected === q.ans) {
    opts[selected].classList.add('correct');
    fb.textContent = '✓ Correct!';
    fb.className = 'feedback correct';
  } else {
    opts[selected].classList.add('wrong');
    opts[q.ans].classList.add('correct');
    fb.textContent = '✗ Wrong. Correct answer: ' + q.options[q.ans];
    fb.className = 'feedback wrong';
  }

  document.getElementById('next-btn').style.display = 'inline-block';
}

function nextQ() {
  current++;
  answered = false;
  render();
}

function showResult() {
  document.getElementById('quiz-box').innerHTML =
    '<div class="result">' +
      '<h2>Quiz Done! 🎉</h2>' +
      '<p>You answered all DSA questions.</p>' +
      '<button onclick="restart()">Try Again</button>' +
    '</div>';
}

function restart() {
  current = 0;
  answered = false;
  render();
}

render();
