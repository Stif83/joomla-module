class JoomlaTranslator {
  constructor(apiUrl = "http://localhost:5000") {
    this.apiUrl = apiUrl;
    this.initializeTranslator();
  }

  /**
   * Initialise l'interface du traducteur
   */
  initializeTranslator() {
    // Créer l'interface utilisateur
    this.createTranslatorUI();

    // Ajouter les événements
    this.attachEventListeners();

    // Ajouter le CSS
    this.addStyles();
  }

  /**
   * Crée l'interface utilisateur du traducteur
   */
  createTranslatorUI() {
    const translatorHTML = `
            <div id="joomla-translator" class="translator-widget">
                <div class="translator-header">
                    <h3>🌍 Traducteur</h3>
                    <button id="translator-toggle" class="toggle-btn">−</button>
                </div>
                <div id="translator-content" class="translator-content">
                    <div class="translator-controls">
                        <select id="translation-direction" class="form-control">
                            <option value="fr-en">Français → Anglais</option>
                            <option value="en-fr">Anglais → Français</option>
                        </select>
                    </div>
                    
                    <div class="translator-input">
                        <textarea 
                            id="source-text" 
                            placeholder="Tapez votre texte à traduire..."
                            rows="4"
                            class="form-control"
                        ></textarea>
                    </div>
                    
                    <div class="translator-buttons">
                        <button id="translate-btn" class="btn btn-primary">
                            Traduire
                        </button>
                        <button id="clear-btn" class="btn btn-secondary">
                            Effacer
                        </button>
                        <button id="copy-btn" class="btn btn-success" style="display: none;">
                            Copier
                        </button>
                    </div>
                    
                    <div id="translation-result" class="translator-result" style="display: none;">
                        <h4>Traduction :</h4>
                        <div id="translated-text" class="translated-content"></div>
                    </div>
                    
                    <div id="translation-loading" class="translator-loading" style="display: none;">
                        <div class="spinner"></div>
                        <span>Traduction en cours...</span>
                    </div>
                    
                    <div id="translation-error" class="translator-error" style="display: none;"></div>
                </div>
            </div>
        `;

    // Injecter dans le DOM (ajuste la position selon tes besoins)
    document.body.insertAdjacentHTML("beforeend", translatorHTML);
  }

  /**
   * Ajoute les styles CSS
   */
  addStyles() {
    const styles = `
            <style>
            .translator-widget {
                position: fixed;
                top: 20px;
                right: 20px;
                width: 350px;
                background: white;
                border: 1px solid #ddd;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 9999;
                font-family: Arial, sans-serif;
            }
            
            .translator-header {
                background: #2c3e50;
                color: white;
                padding: 12px 15px;
                border-radius: 8px 8px 0 0;
                display: flex;
                justify-content: space-between;
                align-items: center;
                cursor: move;
            }
            
            .translator-header h3 {
                margin: 0;
                font-size: 16px;
            }
            
            .toggle-btn {
                background: none;
                border: none;
                color: white;
                font-size: 18px;
                cursor: pointer;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .translator-content {
                padding: 15px;
            }
            
            .translator-controls {
                margin-bottom: 12px;
            }
            
            .translator-input {
                margin-bottom: 12px;
            }
            
            .form-control {
                width: 100%;
                padding: 8px 12px;
                border: 1px solid #ddd;
                border-radius: 4px;
                font-size: 14px;
                box-sizing: border-box;
            }
            
            .translator-buttons {
                display: flex;
                gap: 8px;
                margin-bottom: 15px;
            }
            
            .btn {
                padding: 8px 16px;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                flex: 1;
            }
            
            .btn-primary { background: #3498db; color: white; }
            .btn-secondary { background: #95a5a6; color: white; }
            .btn-success { background: #27ae60; color: white; }
            
            .btn:hover { opacity: 0.9; }
            .btn:disabled { opacity: 0.6; cursor: not-allowed; }
            
            .translator-result {
                background: #f8f9fa;
                padding: 12px;
                border-radius: 4px;
                border-left: 4px solid #27ae60;
            }
            
            .translator-result h4 {
                margin: 0 0 8px 0;
                font-size: 14px;
                color: #2c3e50;
            }
            
            .translated-content {
                font-size: 14px;
                line-height: 1.4;
            }
            
            .translator-loading {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 12px;
                background: #e3f2fd;
                border-radius: 4px;
                font-size: 14px;
            }
            
            .spinner {
                width: 20px;
                height: 20px;
                border: 2px solid #ddd;
                border-top: 2px solid #3498db;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            .translator-error {
                background: #ffebee;
                color: #c62828;
                padding: 12px;
                border-radius: 4px;
                border-left: 4px solid #c62828;
                font-size: 14px;
            }
            
            .translator-collapsed .translator-content {
                display: none;
            }
            
            @media (max-width: 768px) {
                .translator-widget {
                    width: 300px;
                    right: 10px;
                    top: 10px;
                }
            }
            </style>
        `;

    document.head.insertAdjacentHTML("beforeend", styles);
  }

  /**
   * Attache les événements aux éléments
   */
  attachEventListeners() {
    // Bouton traduire
    document.getElementById("translate-btn").addEventListener("click", () => {
      this.translateText();
    });

    // Bouton effacer
    document.getElementById("clear-btn").addEventListener("click", () => {
      this.clearAll();
    });

    // Bouton copier
    document.getElementById("copy-btn").addEventListener("click", () => {
      this.copyTranslation();
    });

    // Toggle collapse/expand
    document
      .getElementById("translator-toggle")
      .addEventListener("click", () => {
        this.toggleTranslator();
      });

    // Traduction au pressing Enter (Ctrl+Enter)
    document.getElementById("source-text").addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.key === "Enter") {
        this.translateText();
      }
    });

    // Rendre le widget draggable
    this.makeDraggable();
  }

  /**
   * Effectue la traduction
   */
  async translateText() {
    const sourceText = document.getElementById("source-text").value.trim();
    const direction = document.getElementById("translation-direction").value;

    if (!sourceText) {
      this.showError("Veuillez saisir du texte à traduire");
      return;
    }

    this.showLoading(true);
    this.hideError();
    this.hideResult();

    try {
      const response = await fetch(`${this.apiUrl}/translate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: sourceText,
          direction: direction,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erreur de traduction");
      }

      this.showResult(data.translated_text);
    } catch (error) {
      console.error("Erreur de traduction:", error);
      this.showError(`Erreur: ${error.message}`);
    } finally {
      this.showLoading(false);
    }
  }

  /**
   * Affiche le résultat de la traduction
   */
  showResult(translatedText) {
    document.getElementById("translated-text").textContent = translatedText;
    document.getElementById("translation-result").style.display = "block";
    document.getElementById("copy-btn").style.display = "inline-block";
  }

  /**
   * Cache le résultat
   */
  hideResult() {
    document.getElementById("translation-result").style.display = "none";
    document.getElementById("copy-btn").style.display = "none";
  }

  /**
   * Affiche/cache le loading
   */
  showLoading(show) {
    const loadingEl = document.getElementById("translation-loading");
    const translateBtn = document.getElementById("translate-btn");

    loadingEl.style.display = show ? "flex" : "none";
    translateBtn.disabled = show;
  }

  /**
   * Affiche une erreur
   */
  showError(message) {
    const errorEl = document.getElementById("translation-error");
    errorEl.textContent = message;
    errorEl.style.display = "block";
  }

  /**
   * Cache l'erreur
   */
  hideError() {
    document.getElementById("translation-error").style.display = "none";
  }

  /**
   * Efface tous les champs
   */
  clearAll() {
    document.getElementById("source-text").value = "";
    this.hideResult();
    this.hideError();
  }

  /**
   * Copie la traduction dans le presse-papiers
   */
  async copyTranslation() {
    const translatedText =
      document.getElementById("translated-text").textContent;

    try {
      await navigator.clipboard.writeText(translatedText);

      // Feedback visuel
      const copyBtn = document.getElementById("copy-btn");
      const originalText = copyBtn.textContent;
      copyBtn.textContent = "Copié !";
      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 2000);
    } catch (error) {
      console.error("Erreur de copie:", error);
      this.showError("Impossible de copier le texte");
    }
  }

  /**
   * Toggle l'affichage du traducteur
   */
  toggleTranslator() {
    const widget = document.getElementById("joomla-translator");
    const toggleBtn = document.getElementById("translator-toggle");

    widget.classList.toggle("translator-collapsed");
    toggleBtn.textContent = widget.classList.contains("translator-collapsed")
      ? "+"
      : "−";
  }

  /**
   * Rend le widget déplaçable\
   */
  makeDraggable() {
    const widget = document.getElementById("joomla-translator");
    const header = document.querySelector(".translator-header");

    let isDragging = false;
    let currentX, currentY, initialX, initialY;
    let xOffset = 0,
      yOffset = 0;

    header.addEventListener("mousedown", dragStart);
    document.addEventListener("mousemove", dragMove);
    document.addEventListener("mouseup", dragEnd);

    function dragStart(e) {
      if (e.target.classList.contains("toggle-btn")) return;

      initialX = e.clientX - xOffset;
      initialY = e.clientY - yOffset;

      if (e.target === header || header.contains(e.target)) {
        isDragging = true;
        widget.style.cursor = "grabbing";
      }
    }

    function dragMove(e) {
      if (isDragging) {
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        xOffset = currentX;
        yOffset = currentY;

        widget.style.transform = `translate(${currentX}px, ${currentY}px)`;
      }
    }

    function dragEnd(e) {
      initialX = currentX;
      initialY = currentY;
      isDragging = false;
      widget.style.cursor = "default";
    }
  }
}

// Initialiser le traducteur quand le DOM est prêt
document.addEventListener("DOMContentLoaded", function () {
  // Remplacez 'http://localhost:5000' par l'URL de votre API
  window.joomlaTranslator = new JoomlaTranslator("http://localhost:5000");
});

// Fonction globale pour usage externe si nécessaire
window.translateText = async function (text, direction) {
  const response = await fetch(`http://localhost:5000/translate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, direction }),
  });
  return await response.json();
};
