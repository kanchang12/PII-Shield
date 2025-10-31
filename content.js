// PII Guardian - Universal Protection for ALL LLM Platforms
console.log('🛡️ PII Guardian: Extension loaded!');

let isProcessing = false;

// Comprehensive PII detection patterns
function detectPII(text) {
  const patterns = [
    { regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, type: 'email' },
    { regex: /(\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g, type: 'phone' },
    { regex: /\b\d{3}-\d{2}-\d{4}\b/g, type: 'ssn' },
    { regex: /\b(EMP|EMPLOYEE|ID)[-:]?\s*\d{4,}\b/gi, type: 'employee_id' },
    { regex: /\b(CEO|CTO|CFO|VP|Director|Manager|President)\s+([A-Z][a-z]+\s+[A-Z][a-z]+)/g, type: 'name' },
    { regex: /\b[A-Z][a-z]+\s+[A-Z][a-z]+\b/g, type: 'name' },
    { regex: /\b[A-Z][A-Za-z]*(?:\s+[A-Z][A-Za-z]*)*\s+(?:Inc\.?|LLC|Corp\.?|Systems|Tech|Solutions)\b/g, type: 'company' },
  ];

  const detected = [];
  for (const pattern of patterns) {
    let match;
    const regex = new RegExp(pattern.regex.source, pattern.regex.flags);
    while ((match = regex.exec(text)) !== null) {
      let value = match[0];
      let start = match.index;
      if (match[2]) {
        value = match[2];
        start = match.index + match[0].indexOf(match[2]);
      }
      detected.push({ type: pattern.type, value, start, end: start + value.length });
    }
  }

  // Remove overlaps
  const sorted = detected.sort((a, b) => a.start - b.start);
  const filtered = [];
  for (const current of sorted) {
    const hasOverlap = filtered.some(existing => 
      (current.start >= existing.start && current.start < existing.end) ||
      (current.end > existing.start && current.end <= existing.end)
    );
    if (!hasOverlap) filtered.push(current);
  }
  return filtered;
}

// Mask PII with ###
function maskText(text, piiItems) {
  if (!piiItems || piiItems.length === 0) return { text, count: 0 };
  piiItems.sort((a, b) => b.start - a.start);
  let maskedText = text;
  for (const item of piiItems) {
    const mask = '#'.repeat(item.end - item.start);
    maskedText = maskedText.substring(0, item.start) + mask + maskedText.substring(item.end);
  }
  return { text: maskedText, count: piiItems.length };
}

// Show notification
function showNotification(count, message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed; top: 20px; right: 20px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white; padding: 15px 25px; border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    font-family: -apple-system, sans-serif; font-size: 14px; font-weight: 500;
    z-index: 999999; display: flex; align-items: center; gap: 10px;
  `;
  notification.innerHTML = `<span>🛡️</span><span>${message || 'PII Guardian: ' + count + ' item(s) masked'}</span>`;
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 3000);
}

// Find all text inputs
function findAllInputs() {
  const inputs = [];
  document.querySelectorAll('textarea, [contenteditable="true"]').forEach(el => {
    if (el.offsetParent !== null) inputs.push(el);
  });
  return inputs;
}

// Process and mask text in element
function processElement(element) {
  if (!element) return false;
  
  let text = '';
  if (element.tagName === 'TEXTAREA' || element.tagName === 'INPUT') {
    text = element.value;
  } else {
    text = element.innerText || element.textContent || '';
  }
  
  if (!text || text.trim().length < 10) return false;
  
  console.log('🛡️ Guardian: Scanning text...');
  
  const piiItems = detectPII(text);
  
  if (piiItems.length > 0) {
    console.log('🛡️ Guardian: Found', piiItems.length, 'PII items');
    const result = maskText(text, piiItems);
    
    if (element.tagName === 'TEXTAREA' || element.tagName === 'INPUT') {
      element.value = result.text;
    } else {
      element.textContent = result.text;
    }
    
    showNotification(result.count);
    
    try {
      chrome.runtime.sendMessage({ action: 'incrementMasked', count: result.count });
    } catch (e) {}
    
    element.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  }
  
  return false;
}

// Monitor paste events (for large text that becomes file on Claude)
function setupPasteMonitoring() {
  document.addEventListener('paste', (e) => {
    const pastedText = e.clipboardData?.getData('text');
    
    if (!pastedText || pastedText.trim().length === 0) return;
    
    console.log('🛡️ Guardian: Paste detected, length:', pastedText.length);
    
    const piiItems = detectPII(pastedText);
    
    if (piiItems.length > 0) {
      console.log('🛡️ Guardian: Found PII in pasted content!', piiItems.length, 'items');
      e.preventDefault();
      e.stopPropagation();
      
      const result = maskText(pastedText, piiItems);
      const target = e.target;
      
      // Try multiple methods to insert text
      let inserted = false;
      
      // Method 1: Standard textarea/input
      if (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') {
        const start = target.selectionStart || 0;
        const end = target.selectionEnd || 0;
        const current = target.value;
        target.value = current.substring(0, start) + result.text + current.substring(end);
        target.selectionStart = target.selectionEnd = start + result.text.length;
        target.dispatchEvent(new Event('input', { bubbles: true }));
        inserted = true;
      } 
      // Method 2: Contenteditable
      else if (target.getAttribute('contenteditable') === 'true' || target.isContentEditable) {
        try {
          document.execCommand('insertText', false, result.text);
          inserted = true;
        } catch (err) {
          console.log('execCommand failed, trying textContent');
          target.textContent = result.text;
          inserted = true;
        }
      }
      // Method 3: Find any editable element in the shadow DOM or React tree
      else {
        const editables = document.querySelectorAll('[contenteditable="true"], textarea, input[type="text"]');
        if (editables.length > 0) {
          const lastEditable = editables[editables.length - 1];
          if (lastEditable.tagName === 'TEXTAREA' || lastEditable.tagName === 'INPUT') {
            lastEditable.value = (lastEditable.value || '') + result.text;
            lastEditable.dispatchEvent(new Event('input', { bubbles: true }));
          } else {
            lastEditable.textContent = (lastEditable.textContent || '') + result.text;
            lastEditable.dispatchEvent(new Event('input', { bubbles: true }));
          }
          inserted = true;
        }
      }
      
      if (inserted) {
        showNotification(result.count);
        
        try {
          chrome.runtime.sendMessage({ action: 'incrementMasked', count: result.count });
        } catch (e) {}
      } else {
        console.warn('🛡️ Guardian: Could not insert masked text');
        showNotification(result.count, 'PII detected but could not mask - please retype manually');
      }
    }
  }, true);
  
  console.log('🛡️ Guardian: Paste monitoring active');
}

// Monitor button clicks
function setupButtonMonitoring() {
  document.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    
    if (target) {
      console.log('🛡️ Guardian: Button clicked');
      
      setTimeout(() => {
        const inputs = findAllInputs();
        if (inputs.length > 0) {
          console.log('🛡️ Guardian: Scanning', inputs.length, 'inputs');
          inputs.forEach(input => processElement(input));
        }
      }, 50);
    }
  }, true);
  
  console.log('🛡️ Guardian: Button monitoring active');
}

// Monitor Enter key
function setupKeyMonitoring() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      const active = document.activeElement;
      if (active && (active.tagName === 'TEXTAREA' || active.getAttribute('contenteditable') === 'true')) {
        console.log('🛡️ Guardian: Enter pressed');
        setTimeout(() => processElement(active), 10);
      }
    }
  }, true);
  
  console.log('🛡️ Guardian: Keyboard monitoring active');
}

// Initialize
setTimeout(() => {
  console.log('🛡️ PII Guardian: Initializing universal protection...');
  setupPasteMonitoring();  // Handles large text pastes
  setupButtonMonitoring(); // Handles clicks
  setupKeyMonitoring();    // Handles Enter
  console.log('🛡️ PII Guardian: Active on ChatGPT, Claude, Gemini & all LLM platforms!');
}, 1000);