document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('surveyForm');
    const modal = document.getElementById('successModal');
    
    // 檢查是否有這個表單
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // 阻止表單實際上送出並重新整理頁面
            const submitBtn = form.querySelector('.submit-btn');
            
            // 替換這行！把下方的網址換成您稍後取得的 Google Apps Script 網址
            const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyrM72ZDjEtCsj3WO6AbTY3uSfh6nSc0EKNwr3ONRuOnwtSCUKoQc4VIgaQ_nMv2hQTpA/exec';
            
            // 防止重複點擊，先將按鈕改成載入中狀態
            submitBtn.disabled = true;
            submitBtn.innerHTML = '送出中... <i class="fa-solid fa-spinner fa-spin"></i>';

            // 如果 SCRIPT_URL 還是預設值，我們就只顯示成功彈窗 (模擬送出)
            if (SCRIPT_URL === '請替換成您的_Google_Apps_Script_網址') {
                setTimeout(() => {
                    modal.style.display = 'flex';
                    form.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '送出問卷 <i class="fa-solid fa-paper-plane"></i>';
                }, 800);
                return;
            }

            // 將與表單收集的 FormData 轉為 URLSearchParams 送出 (避免 CORS 跨網域問題)
            fetch(SCRIPT_URL, {
                method: 'POST',
                body: new URLSearchParams(new FormData(form))
            })
            .then(response => {
                // 顯示成功彈窗
                modal.style.display = 'flex';
                form.reset(); // 清空表單
            })
            .catch(error => {
                console.error('Error!', error.message);
                alert('Oops! 送出失敗，請再試一次。');
            })
            .finally(() => {
                // 恢復按鈕狀態
                submitBtn.disabled = false;
                submitBtn.innerHTML = '送出問卷 <i class="fa-solid fa-paper-plane"></i>';
            });
        });
    }

    // 點擊 Modal 外部也能關閉
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
});

// 關閉 Modal 的函數
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
}
