/*
 Objetivo:
 - Enviar um texto de um formulario para um API do n8n e exibir o resultado o codigo 
 HTML, CSS e colocar a animação no fundo da tela do site.


EXEMPLO DE FLUXO :
 1. No javaScript, pega o evento  de submit do formulario para evitar o recarregamento da pagina 
 2. Obter O valor digitado pelo usuario no campo de texto.
 3. exibir um indicador de carregamento enquanto a requisição esta sendo processada.
 4. Fazer uma requisição HTTP (POST) para a API do n8n , enviando o texto do formulario no corpo da requisição em formato JSON
 5. Usuario vê o background gerado e pode copiar ou gerar outro.
*/


function steLoading(insloading) {
    const btnSpan = document.getElementById("generate-btn");

    if (insloading) {
        btnSpan.innerHTML = "Gerando Background...";
    } else {
        btnSpan.innerHTML = "Gerando Background Magíco";
    }
}


document.addEventListener("DOMContentLoaded", function () {
    //  1. No javaScript, pega o evento  de submit do formulario para evitar o recarregamento da pagina //
    const form = document.querySelector('.form-group');
    const textArea = document.getElementById('description');
    const htmlCode = document.getElementById('html-code');
    const cssCode = document.getElementById('css-code');
    const preview = document.getElementById('preview-section')

    form.addEventListener('submit', async function (event) {
        event.preventDefault()

        //      2. Obter O valor digitado pelo usuario no campo de texto.
        const description = textArea.value.trim();

        if (!description) {
            return
        }

        //3. exibir um indicador de carregamento enquanto a requisição esta sendo processada
        steLoading(true)

        // 4. Fazer uma requisição HTTP (POST) para a API do n8n , enviando o texto do formulario no corpo da requisição em formato JSON//
        try {
            const response = await fetch('https://willy3k.app.n8n.cloud/webhook/344454b1-dba1-45a7-b6d3-47158904bffd', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description })
            })

            const data = await response.json();

            htmlCode.textContent = data.code || "";
            cssCode.textContent = data.style || "";

            preview.style.display = "block";
            preview.innerHTML = data.code || "";

            let styleTag = document.getElementById("dynamic-style");

            if (styleTag) styleTag.remove();

            if (data.style) {
                styleTag = document.createElement('style');
                styleTag.id = 'dynamic-style';

                styleTag.textContent = data.style;
                document.head.appendChild(styleTag)

            }

        } catch (error) {
            console.error('Erro ao gera o fundo', error);
            htmlCode.textContent = "Não conseguir gera o código HTML, tente novamente";
            cssCode.textContent = "Não conseguir gera o código CSS, tente novamente";
            preview.innerHTML = "";

        } finally {
            steLoading(false)

        }

    })
});