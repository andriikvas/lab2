document.getElementById('surveyForm').addEventListener('submit', (e) => {
    e.preventDefault();

    let results = `--- Анкета від ${new Date().toLocaleString()} ---\n`;
    
    // Збираємо дані з усіх 8 полів
    for (let i = 1; i <= 8; i++) {
        const questionLabel = document.querySelector(`label[for="q${i}"]`) || {innerText: `Питання ${i}`};
        const labelText = document.querySelectorAll('.question label')[i-1].innerText;
        const answer = document.getElementById(`q${i}`).value;
        results += `${labelText} Відповідь: ${answer}\n`;
    }

    // Відправляємо через місток (preload.js) у головний процес
    window.electronAPI.saveSurvey(results);
    
    // Показуємо статус користувачу
    const status = document.getElementById('status');
    status.innerText = "Відповіді збережено у файл survey_results.txt!";
    
    // Очищуємо форму
    document.getElementById('surveyForm').reset();
});