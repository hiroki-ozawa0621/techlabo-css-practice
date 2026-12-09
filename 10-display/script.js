// 課題3: タブシステムの表示切替（display: none / block の切替）
document.querySelectorAll('.tab-button').forEach((button) => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.tab-content').forEach((content) => {
            content.classList.remove('active');
        });
        document.querySelectorAll('.tab-button').forEach((btn) => {
            btn.classList.remove('active');
        });

        button.classList.add('active');
        document.getElementById(button.dataset.tab).classList.add('active');
    });
});