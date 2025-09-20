document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('surveyForm');
    const resultSection = document.getElementById('result');
    const rouletteSection = document.getElementById('roulette');
    const reviewTextDiv = document.getElementById('reviewText');
    const copyBtn = document.getElementById('copyBtn');
    const googleBtn = document.getElementById('googleBtn');
    const continueBtn = document.getElementById('continueBtn');
    const spinBtn = document.getElementById('spinBtn');
    const rouletteWheel = document.getElementById('rouletteWheel');
    const prizeResult = document.getElementById('prizeResult');
    const prizeText = document.getElementById('prizeText');
    const prizeDetails = document.getElementById('prizeDetails');

    // ルーレット解放条件の追跡
    let actionStatus = {
        copied: false,
        linkClicked: false,
        rouletteUsed: false
    };

    // フォーム送信処理
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(form);
        const data = {};

        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }

        const reviewText = generateReviewText(data);
        reviewTextDiv.textContent = reviewText;

        // フォームを隠して結果を表示
        form.style.display = 'none';
        resultSection.style.display = 'block';

        // ページトップにスクロール
        window.scrollTo(0, 0);
    });

    // コピーボタンの処理
    copyBtn.addEventListener('click', function() {
        const text = reviewTextDiv.textContent;

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(() => {
                showCopySuccess();
                actionStatus.copied = true;
                checkRouletteCondition();
            }).catch(() => {
                fallbackCopyText(text);
                actionStatus.copied = true;
                checkRouletteCondition();
            });
        } else {
            fallbackCopyText(text);
            actionStatus.copied = true;
            checkRouletteCondition();
        }
    });

    // Googleボタンの処理
    googleBtn.addEventListener('click', function() {
        // 柿川亭長岡店の正確なGoogle検索結果ページを開く
        window.open('https://www.google.com/search?q=%E6%9F%BF%E5%B7%9D%E4%BA%AD+%E9%95%B7%E5%B2%A1%E5%BA%97+%E3%83%AC%E3%83%93%E3%83%A5%E3%83%BC%E6%8A%95%E7%A8%BF&sca_esv=5e26cf6d2288e8e8&tbm=lcl&sxsrf=AE3TifMLU7ypAuP5Y_2MTQVITFlnifkL1Q%3A1758370130902&ei=UpnOaMruNqDT1e8P262pyAs&oq=%E6%9F%BF%E5%B7%9D%E4%BA%AD+%E9%95%B7%E5%B2%A1%E5%BA%97+%E3%83%AC%E3%83%93%E3%83%A5&gs_lp=Eg1nd3Mtd2l6LWxvY2FsIh3mn7_lt53kuq0g6ZW35bKh5bqXIOODrOODk-ODpSoCCAAyBBAjGCcyCBAAGIAEGKIEMggQABiABBiiBDIIEAAYgAQYogQyCBAAGIAEGKIESJkXULYGWPUIcAB4AJABAJgBiAGgAeYDqgEDMC40uAEByAEA-AEBmAIEoAL9A5gDAIgGAZIHAzAuNKAHjRKyBwMwLjS4B_0DwgcDMi00yAcS&sclient=gws-wiz-local#rlfi=hd:;si:11875731355964994398,l,Cibmn7_lt53kuq0g6ZW35bKh5bqXIOODrOODk-ODpeODvOaKleeov0jhqtyh9LKAgAhaNxADEAQQBRgAGAEYAiIp5p-_5bedIOS6rSDplbflsqEg5bqXIOODrOODk-ODpeODvCDmipXnqL-SARByYW1lbl9yZXN0YXVyYW50mgEjQ2haRFNVaE5NRzluUzBWSlEwRm5TVU50Y2poeVExRlJFQUWqAX0KDS9nLzExbHkyM2c1YzEQASobIhflupcg44Os44OT44Ol44O8IOaKleeovygIMh4QASIaBtnegU_WMzVA5IqRz-PY_Q_E79Hovr1lG5MyLRACIinmn7_lt50g5LqtIOmVt-WyoSDlupcg44Os44OT44Ol44O8IOaKleeov_oBBAgwEB0,y,u4IDSML2IJk;mv:[[37.45376882995049,138.86777425510851],[37.433938370049546,138.83073794489144]]&lrd=0x5ff5a9bfbae3df81:0xa4cf12bf7842f35e,3,,,,', '_blank');
        actionStatus.linkClicked = true;
        checkRouletteCondition();
    });

    // ルーレット解放条件チェック
    function checkRouletteCondition() {
        if (actionStatus.copied && actionStatus.linkClicked) {
            continueBtn.style.display = 'block';
            continueBtn.textContent = 'ルーレットに参加する';
            continueBtn.onclick = function() {
                resultSection.style.display = 'none';
                rouletteSection.style.display = 'block';
                window.scrollTo(0, 0);
            };
        }
    }

    // ルーレット回転処理
    spinBtn.addEventListener('click', function() {
        // 既に使用済みの場合は無効
        if (actionStatus.rouletteUsed) {
            return;
        }

        spinBtn.disabled = true;
        spinBtn.textContent = '回転中...';
        actionStatus.rouletteUsed = true;

        // 20%の確率で油そば無料券
        const isOilSoba = Math.random() < 0.20;

        // 回転角度を計算（最低5回転 + ランダム角度）
        const baseRotation = 360 * 5; // 5回転
        let targetRotation;

        if (isOilSoba) {
            // 油そば無料券（20%エリア）を狙う: 0度 - 72度（正確な数学的角度）
            const randomAngle = Math.random() * 72; // 0-72度の範囲
            targetRotation = baseRotation + (360 - randomAngle);
        } else {
            // トッピング無料券（80%エリア）を狙う: 72度 - 360度（正確な数学的角度）
            const randomAngle = 72 + Math.random() * 288; // 72-360度の範囲
            targetRotation = baseRotation + (360 - randomAngle);
        }

        rouletteWheel.style.transform = `rotate(${targetRotation}deg)`;

        setTimeout(() => {
            showPrize(isOilSoba);
            spinBtn.style.display = 'none';
        }, 4000);
    });


    function generateReviewText(data) {
        // 評価の良い項目を特定
        const goodRatings = [];

        if (data.taste === 'とても美味しかった' || data.taste === '美味しかった') {
            goodRatings.push('味');
        }
        if (data.speed === 'とても早かった' || data.speed === '早かった') {
            goodRatings.push('提供速度');
        }
        if (data.atmosphere === 'とても良かった' || data.atmosphere === '良かった') {
            goodRatings.push('雰囲気');
        }
        if (data.service === 'とても良かった' || data.service === '良かった') {
            goodRatings.push('接客');
        }

        // 文章パターンの配列を作成
        const patterns = {
            excellent: [ // 3つ以上の高評価
                '柿川亭の油そばは本当に美味しくて、ラーメン好きの私も大満足でした。店内の雰囲気も落ち着いており、スタッフの接客も丁寧で心地よい時間を過ごせました。また必ず来店したいと思います。',
                'ここの油そばはラーメンとはまた違った美味しさがあって感動しました。提供も早く、店内の雰囲気も良くて、接客も親切で本当に素晴らしいお店です。友人にもぜひ紹介したいです。',
                '油そば専門店柿川亭は期待以上でした。ラーメンも好きですが、この油そばの味は格別です。雰囲気も良く、スタッフの対応も素晴らしく、すべてが完璧でした。リピート確定です。'
            ],
            good_taste: [ // 味が良い + 他1-2項目
                '柿川亭の油そばは本当に美味しかったです。普段ラーメンをよく食べますが、この油そばの味は別格でした。店員さんの対応も丁寧で、また来たくなるお店です。',
                'ここの油そばは絶品でした。ラーメンとは違う独特の美味しさがあって、提供も早くて満足です。次回は他のメニューも試してみたいと思います。',
                '油そばが本当に美味しくて驚きました。ラーメン好きの友人に勧められて来ましたが、期待を上回る味でした。店内の雰囲気も良くて居心地が良かったです。'
            ],
            taste_only: [ // 味のみ高評価
                '柿川亭の油そばを初めて食べましたが、とても美味しかったです。普段はラーメンばかり食べていましたが、油そばの魅力を知ることができました。おすすめです。',
                'ここの油そばは本当に美味しくて感激しました。ラーメンとはまた違った深い味わいがあって、新しい発見でした。また食べに来たいと思います。',
                '油そばの味が素晴らしかったです。ラーメン以外であまり麺類を食べませんが、これは本当に美味しくて印象に残りました。次回も楽しみです。'
            ],
            other_good: [ // 味以外の項目が良い
                '柿川亭は雰囲気が良くて居心地の良いお店でした。スタッフの接客も丁寧で気持ちよく過ごせました。油そばもラーメンも美味しく、また利用したいと思います。',
                'お店の雰囲気がとても良くて、スタッフの方々も親切でした。提供も早くて助かりました。油そばもラーメンも楽しめるお店として、また来店したいです。',
                '店内の雰囲気が落ち着いていて、接客も丁寧で好印象でした。油そば専門店ですが、ラーメン好きの方にもおすすめできるお店だと思います。'
            ],
            average: [ // 普通
                '柿川亭で油そばを食べました。ラーメン好きなので比較してしまいましたが、まずまずの味でした。機会があればまた来てみたいと思います。',
                '油そば専門店ということで興味を持って来店しました。ラーメンとは違った味わいで、悪くはありませんでした。また機会があれば利用したいです。',
                '初めて油そばを食べました。普段ラーメンばかりなので新鮮でした。お店の雰囲気も悪くなく、まあまあ良い時間を過ごせました。'
            ]
        };

        let selectedPatterns;
        if (goodRatings.length >= 3) {
            selectedPatterns = patterns.excellent;
        } else if (goodRatings.includes('味') && goodRatings.length >= 1) {
            selectedPatterns = patterns.good_taste;
        } else if (goodRatings.includes('味')) {
            selectedPatterns = patterns.taste_only;
        } else if (goodRatings.length >= 2) {
            selectedPatterns = patterns.other_good;
        } else {
            selectedPatterns = patterns.average;
        }

        // ランダムに文章を選択
        const randomIndex = Math.floor(Math.random() * selectedPatterns.length);
        return selectedPatterns[randomIndex];
    }

    function showCopySuccess() {
        copyBtn.textContent = 'コピーしました！';
        copyBtn.classList.add('copied');

        setTimeout(() => {
            copyBtn.textContent = 'テキストをコピー';
            copyBtn.classList.remove('copied');
        }, 2000);
    }

    function fallbackCopyText(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
            showCopySuccess();
        } catch (err) {
            alert('コピーに失敗しました。手動でテキストを選択してコピーしてください。');
        }

        document.body.removeChild(textArea);
    }

    function showPrize(isOilSoba) {
        prizeResult.style.display = 'block';

        if (isOilSoba) {
            prizeText.textContent = '🎉 大当たり！おめでとうございます！';
            prizeDetails.textContent = '油そば無料券が当たりました。この画面をスタッフにお見せください。';
        } else {
            prizeText.textContent = '🎉 おめでとうございます！';
            prizeDetails.textContent = 'トッピング無料券が当たりました。この画面をスタッフに提示してください。';
        }
    }
});