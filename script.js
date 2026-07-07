// 年号を自動で更新する
// 文章を変えやすいように、ここにメッセージ文をまとめておく
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// フォーム送信時の簡単な案内文
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (form && formNote) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = form.elements.namedItem('name')?.value || '';
    const message = form.elements.namedItem('message')?.value || '';

    formNote.textContent = `${name}様、お問い合わせ内容を受け付けました。内容を確認のうえ、ご連絡いたします。`;

    if (message.trim()) {
      formNote.textContent += `\nご相談内容: ${message}`;
    }

    form.reset();
  });
}
