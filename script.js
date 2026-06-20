document.addEventListener('DOMContentLoaded', () => {

    const input = document.getElementById('input');
    const translateBtn = document.getElementById('translateBtn');
    const output = document.getElementById('output');

    async function translateText() {
        const text = input.value.trim();

        if (!text) {
            output.textContent = 'Введіть текст для перекладу.';
            return;
        }

        const safeText = encodeURIComponent(text);
        const email = 'example@email.com';

        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            output.textContent = data.responseData.translatedText;
        } catch (error) {
            output.textContent = 'Помилка перекладу.';
            console.error(error);
        }
    }

    translateBtn.addEventListener('click', translateText);

});