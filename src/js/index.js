document.addEventListener('DOMContentLoaded', function() {

    const form = document.querySelector('.form-group');
    const textarea = document.getElementById("description");
    function setLoading(isLoading) {
        const buttonSpan = document.querySelector('.btn-magic span');
        if(isLoading) {
            buttonSpan.innerHTML = 'Gerando Background...';
        }else{
            buttonSpan.innerHTML = 'Gerar Background Mágico';
        }
    }

    function applyGeneratedPreview(html, css) {
      const preview = document.getElementById("preview-section");
      if (!preview) {
        console.warn('Elemento preview-section não encontrado');
        return;
      }

      // Exibe o card de preview (pode ter estado `display: none` antes da primeira geração).
      preview.style.display = "block";
      // Interpreta a string como markup e renderiza o fundo dentro do card.
      preview.innerHTML = html;

      // Estilos da geração anterior ficam em um <style id="dynamic-style">; removemos para não empilhar CSS.
      const previousStyle = document.getElementById("dynamic-style");
      if (previousStyle) previousStyle.remove();

    if (css) {
      // Novo bloco de estilo no <head>: aplica o CSS na página inteira (incluindo o preview).
      const styleElement = document.createElement("style");
      styleElement.id = "dynamic-style"; // mesmo id para localizar e remover na próxima vez
      styleElement.textContent = css;
      document.head.appendChild(styleElement);
    }
  }




    form.addEventListener('submit', async function(event) {
        event.preventDefault();
        const description = textarea.value.trim();
        if(!description){
            return;
        }

        setLoading(true)
        const htmlCode = document.getElementById("html-code");
        const cssCode = document.getElementById("css-code");
        const preview = document.getElementById("preview-section");

        try {
            const response = await fetch("https://igorps.app.n8n.cloud/webhook-test/04034b9c-82bd-4a82-9286-0846c890ef0a",{
                method: "POST",
                headers: { 'Content-Type': "application/json" },
                body: JSON.stringify({ description})
            });

            const data = await response.json();
            console.log(data);

            htmlCode.textContent = data.html || "";
            cssCode.textContent = data.css || "";

            applyGeneratedPreview(data.html,data.css);
        } catch (error) {
            console.log("Erro ao gerar o fundo mágico", error);
            if (htmlCode) htmlCode.textContent = "Erro ao gerar o HTML. Tente novamente.";
            if (cssCode) cssCode.textContent = "Erro ao gerar o CSS. Tente novamente.";
            if (preview) preview.innerHTML = "";
        } finally {
            setLoading(false);
        }
    });
});