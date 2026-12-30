// ai-tools.js — подборка бесплатных ИИ-сервисов для учёбы (ссылки на главной, в боковой панели)
const AI_TOOLS = [
  { name: 'Gamma', desc: 'Презентации и документы из текста', url: 'https://gamma.app', icon: 'fa-presentation-screen' },
  { name: 'NotebookLM', desc: 'Конспекты и вопросы по своим материалам', url: 'https://notebooklm.google.com', icon: 'fa-book-open-reader' },
  { name: 'Perplexity', desc: 'Поиск с источниками для рефератов', url: 'https://www.perplexity.ai', icon: 'fa-magnifying-glass' },
  { name: 'Photomath', desc: 'Пошаговые решения задач', url: 'https://photomath.com', icon: 'fa-square-root-variable' },
  { name: 'DeepL', desc: 'Перевод текстов и статей', url: 'https://www.deepl.com/translator', icon: 'fa-language' },
  { name: 'QuillBot', desc: 'Перефразирование и правка стиля', url: 'https://quillbot.com', icon: 'fa-pen-nib' }
];

export function aiToolsHtml() {
  return `
    <div class="ai-tools">
      <h3><i class="fas fa-wand-magic-sparkles"></i> ИИ для учёбы</h3>
      <p class="ai-tools-hint">Бесплатные версии — отличный старт</p>
      <ul class="ai-tools-list">
        ${AI_TOOLS.map(t => `
          <li>
            <a class="ai-tool" href="${t.url}" target="_blank" rel="noopener noreferrer">
              <span class="ai-tool-icon"><i class="fas ${t.icon}"></i></span>
              <span class="ai-tool-text"><b>${t.name}</b><small>${t.desc}</small></span>
              <i class="fas fa-arrow-up-right-from-square ai-tool-arrow"></i>
            </a>
          </li>`).join('')}
      </ul>
    </div>`;
}
