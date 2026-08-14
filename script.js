'use strict';

// HTML要素の取得
const input = document.getElementById('user-input');
const btn = document.getElementById('cheer-button');
const result = document.getElementById('result-area');

// キーワードとメッセージ
const badWords = [
  '疲れ', 'つらい', '辛い', 'しんど', '悲し',
  'ダメ', 'だめ', '無理', '泣', '失敗', 'つかれ',
  '不安', 'はぁ', 'ハァ', '最悪', 'イヤ', '嫌'
];

const cheers = [
  '今日もお疲れさま。',
  'ひとまず一息つこう。',
  '無理は禁物。',
  '今日は早めに寝よう。',
  '明日にまわそう！',
  'ゆっくり休んでね。',
  '温かいものでも食べよう。',
  'よく耐えた！'
];

const praises = [
  'ナイス！',
  'お見事！',
  'その調子！',
  'いい仕事したね。',
  'さすが！',
  '順調、順調。',
  'バッチリ！',
  'よくやった！'
];

// 励まし用・褒め用の画像
const cheerGifs = [
  'images/cheer1.gif',
  'images/cheer2.gif',
  'images/cheer3.gif',
  'images/cheer4.gif',
  'images/cheer5.gif',
  'images/cheer6.gif'
];

const praiseGifs = [
  'images/praise1.gif',
  'images/praise2.gif',
  'images/praise3.gif',
  'images/praise4.gif',
  'images/praise5.gif',
  'images/praise6.gif'
];

// ボタンが押された時の処理
btn.addEventListener('click', function () {
  const text = input.value;

  if (text.length === 0) {
    return;
  }

  // 前回表示をクリア
  result.innerText = '';

  // ネガティブ判定
  let isBad = false;
  for (let i = 0; i < badWords.length; i++) {
    if (text.includes(badWords[i])) {
      isBad = true;
      break;
    }
  }

  // メッセージと画像のランダム選択
  let msg = '';
  let gifUrl = '';

  if (isBad) {
    const msgIndex = Math.floor(Math.random() * cheers.length);
    msg = cheers[msgIndex];

    const gifIndex = Math.floor(Math.random() * cheerGifs.length);
    gifUrl = cheerGifs[gifIndex];
  } else {
    const msgIndex = Math.floor(Math.random() * praises.length);
    msg = praises[msgIndex];

    const gifIndex = Math.floor(Math.random() * praiseGifs.length);
    gifUrl = praiseGifs[gifIndex];
  }

  // カード要素を新規作成
  const card = document.createElement('div');
  card.setAttribute('class', 'card card-custom fade-in');

  const body = document.createElement('div');
  body.setAttribute('class', 'card-body text-center py-4');

  // 画像要素
  const img = document.createElement('img');
  img.setAttribute('src', gifUrl);
  img.setAttribute('alt', 'キャラクター');
  img.setAttribute('class', 'img-fluid mb-3 rounded');
  img.setAttribute('style', 'max-height: 200px;');

  // テキスト要素
  const p = document.createElement('p');
  p.setAttribute('class', 'card-text fs-4 fw-bold m-0');
  p.innerText = msg;

  // カードへ要素を追加
  body.appendChild(img);
  body.appendChild(p);
  card.appendChild(body);

  // 結果エリア
  result.appendChild(card);
});