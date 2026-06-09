// Initialize Lucide Icons
lucide.createIcons();

// Chart.js Setup
let healthChartInstance = null;

function initCharts() {
    const ctx = document.getElementById('healthChart');
    if (!ctx) return;
    
    Chart.defaults.color = '#666666';
    Chart.defaults.font.family = "'Inter', sans-serif";

    healthChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Agua Óptima', 'Riesgo Químico', 'Riesgo Motor'],
            datasets: [{
                data: [75, 15, 10],
                backgroundColor: [
                    '#4CAF50', // Safe
                    '#FFC107', // Warning
                    '#F44336'  // Alert
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        boxWidth: 12,
                        padding: 15,
                        font: { size: 11 }
                    }
                }
            }
        }
    });
}

// Chart update based on dropdown
function updateCharts() {
    if (!healthChartInstance) return;
    
    const selector = document.getElementById('pool-selector');
    const value = selector.value;
    
    if (value === 'pool1') {
        healthChartInstance.data.datasets[0].data = [85, 10, 5];
    } else if (value === 'pool2') {
        healthChartInstance.data.datasets[0].data = [40, 20, 40];
    } else {
        healthChartInstance.data.datasets[0].data = [75, 15, 10];
    }
    
    healthChartInstance.update();
}

// Run init on load
document.addEventListener('DOMContentLoaded', () => {
    initCharts();
});

// Navigation logic
function navigateTo(viewId) {
    // Update views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(viewId).classList.add('active');

    // Update bottom nav (only active for home)
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    if (viewId === 'view-home') {
        document.querySelector('.nav-item').classList.add('active');
    }
}

// Simulate Water Scan
function simulateWaterScan() {
    // Reset input so the same file can be selected again
    const fileInput = document.getElementById('water-file-input');
    if (fileInput) fileInput.value = '';

    const loading = document.getElementById('water-loading');
    loading.classList.remove('hidden');

    setTimeout(() => {
        loading.classList.add('hidden');
        showModal({
            title: 'Análisis de Agua Completado',
            className: 'Agua Turbia',
            type: 'warning',
            icon: 'alert-triangle',
            confidence: 88,
            suggestion: 'Alerta de sesgo: Verifique que la foto no fue tomada de noche o con sombras extremas para evitar falsos positivos.'
        });
        
        // Generar Plan de Acción Visual
        generateActionPlan('visual', 'Agua Turbia / Algas');
    }, 2000);
}

// Simulate Pump Scan - Live Audio Recording via Web Audio API
let mediaRecorder;
let audioChunks = [];

async function startAudioRecording() {
    const waves = document.getElementById('pump-waves');
    const timerEl = document.getElementById('pump-timer');
    const btnRecord = document.getElementById('btn-record-pump');
    const recordText = document.getElementById('record-text');
    const loading = document.getElementById('pump-loading');
    const playbackContainer = document.getElementById('audio-playback-container');
    const audioPlayback = document.getElementById('audio-playback');

    // Reset previous playback and state
    playbackContainer.classList.add('hidden');
    audioChunks = [];

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);

        mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) {
                audioChunks.push(e.data);
            }
        };

        mediaRecorder.onstop = () => {
            waves.classList.remove('recording');
            btnRecord.disabled = false;
            btnRecord.style.backgroundColor = ''; // Reset color
            recordText.innerText = 'Grabar Motor';
            timerEl.innerText = '00:05';
            
            // Create Audio Blob and URL for playback
            const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
            const audioUrl = URL.createObjectURL(audioBlob);
            audioPlayback.src = audioUrl;
            playbackContainer.classList.remove('hidden');

            // Show processing simulation
            loading.classList.remove('hidden');
            
            setTimeout(() => {
                loading.classList.add('hidden');
                showModal({
                    title: 'Análisis Mecánico Completado',
                    className: 'Cavitación / Rodamiento Roto',
                    type: 'alert',
                    icon: 'alert-circle',
                    confidence: 94,
                    suggestion: 'Asegúrese de aislar ruidos humanos (voces/música) del entorno para un análisis mecánico preciso.'
                });
                
                // Generar Plan de Acción Mecánico
                generateActionPlan('acoustic', 'Cavitación / Motor Dañado');
            }, 1500);

            // Stop all tracks to release the microphone hardware
            stream.getTracks().forEach(track => track.stop());
        };

        // Start Recording
        mediaRecorder.start();
        waves.classList.add('recording');
        btnRecord.disabled = true;
        btnRecord.style.backgroundColor = '#d32f2f'; // Red visual feedback
        
        let timeLeft = 5;
        recordText.innerText = `Grabando... ${timeLeft}s`;
        timerEl.innerText = `00:0${timeLeft}`;

        // Strict 5-second timer
        const countdown = setInterval(() => {
            timeLeft--;
            recordText.innerText = `Grabando... ${timeLeft}s`;
            timerEl.innerText = `00:0${timeLeft}`;
            
            if (timeLeft <= 0) {
                clearInterval(countdown);
                if (mediaRecorder.state === 'recording') {
                    mediaRecorder.stop();
                }
            }
        }, 1000);

    } catch (err) {
        console.error('Error al acceder al micrófono:', err);
        
        // Mensaje de alerta rojo
        const scannerActions = document.querySelector('.scanner-actions.single');
        let errorDiv = scannerActions.querySelector('.mic-error');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'mic-error';
            errorDiv.style.backgroundColor = '#d32f2f'; // Red color
            errorDiv.style.color = 'white';
            errorDiv.style.padding = '12px 16px';
            errorDiv.style.borderRadius = '8px';
            errorDiv.style.marginTop = '12px';
            errorDiv.style.fontWeight = '600';
            errorDiv.style.fontSize = '0.9rem';
            errorDiv.style.textAlign = 'center';
            errorDiv.style.width = '100%';
            errorDiv.innerText = 'Permiso de micrófono denegado';
            scannerActions.appendChild(errorDiv);
            
            setTimeout(() => {
                errorDiv.remove();
            }, 4000);
        }
    }
}

// Modal Logic
function showModal(data) {
    const modal = document.getElementById('result-modal');
    
    document.getElementById('modal-title').innerText = data.title;
    
    const badge = document.getElementById('modal-badge');
    badge.className = `result-badge ${data.type}`;
    
    document.getElementById('modal-class').innerText = `Clase: ${data.className}`;
    document.getElementById('modal-confidence-text').innerText = `${data.confidence}%`;
    document.getElementById('modal-suggestion').innerText = data.suggestion;

    // Update icon
    const iconContainer = document.getElementById('modal-icon');
    iconContainer.setAttribute('data-lucide', data.icon);
    
    // Re-render icons since we changed data-lucide
    lucide.createIcons();

    modal.classList.remove('hidden');

    // Animate confidence bar
    setTimeout(() => {
        document.getElementById('modal-confidence-fill').style.width = `${data.confidence}%`;
    }, 100);
}

function closeModal() {
    const modal = document.getElementById('result-modal');
    modal.classList.add('hidden');
    // Reset bar
    setTimeout(() => {
        document.getElementById('modal-confidence-fill').style.width = '0%';
    }, 300);
}

// ==========================================
// Chatbot Mock AI Engine
// ==========================================

function handleSendMessage(e) {
    if (e) e.preventDefault();
    const input = document.getElementById('chat-input-text');
    const submitBtn = document.getElementById('chat-send-btn');
    const messageText = input.value.trim();

    if (!messageText) return;

    // Add user message to UI
    appendMessage('user', messageText);
    
    // Disable input while processing
    input.value = '';
    input.disabled = true;
    submitBtn.disabled = true;

    // Show typing indicator
    const typingId = 'typing-' + Date.now();
    appendTypingIndicator(typingId);

    // Simulate network latency (1.5 seconds)
    setTimeout(() => {
        // Remove typing indicator
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();

        // Get Bot Response
        const botResponseText = generateBotResponse(messageText);
        appendMessage('bot', botResponseText);

        // Re-enable input
        input.disabled = false;
        submitBtn.disabled = false;
        input.focus();
    }, 1500);
}

function generateBotResponse(input) {
    const text = input.toLowerCase();

    if (/cloro|químicos|ph|quimicos/.test(text)) {
      return "Para aplicar cloro de manera óptima, realiza un tratamiento de choque disolviendo el cloro granulado previamente. El pH debe estar entre 7.2 y 7.6.";
    }

    if (/precio|cobro|valor/.test(text)) {
      return "Nuestro modelo predictivo B2B tiene un costo operativo de $0.89 USD por análisis.";
    }

    if (/motor|cavitación|ruido|cavitacion/.test(text)) {
      return "La cavitación indica que la bomba está succionando aire. Recomiendo apagar el motor y revisar si los skimmers están obstruidos inmediatamente.";
    }

    return "Soy el asistente virtual de PoolGuard AI. Estoy conectado a la base de datos de mantenimiento. ¿En qué te puedo ayudar con tu piscina hoy?";
}

function appendMessage(role, text) {
    const container = document.getElementById('chat-messages-container');
    const msgWrapper = document.createElement('div');
    msgWrapper.className = `flex ${role === 'user' ? 'justify-end' : 'justify-start'}`;
    
    const msgBubble = document.createElement('div');
    if (role === 'user') {
        msgBubble.className = 'max-w-[80%] px-4 py-2 bg-[#003B5C] text-white shadow-sm rounded-2xl rounded-tr-sm';
    } else {
        msgBubble.className = 'max-w-[80%] px-4 py-2 bg-white text-gray-800 shadow-sm border border-gray-200 rounded-2xl rounded-tl-sm';
    }
    
    msgBubble.innerHTML = `<p class="text-sm leading-relaxed">${text}</p>`;
    msgWrapper.appendChild(msgBubble);
    container.appendChild(msgWrapper);
    
    // Auto-scroll
    container.scrollTop = container.scrollHeight;
}

function appendTypingIndicator(id) {
    const container = document.getElementById('chat-messages-container');
    const msgWrapper = document.createElement('div');
    msgWrapper.id = id;
    msgWrapper.className = 'flex justify-start';
    
    const msgBubble = document.createElement('div');
    msgBubble.className = 'bg-white text-gray-500 shadow-sm border border-gray-200 rounded-2xl rounded-tl-sm px-4 py-2 flex items-center space-x-1';
    
    msgBubble.innerHTML = `
        <span class="text-sm italic">Procesando</span>
        <span class="flex space-x-1 ml-1">
            <span class="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0ms"></span>
            <span class="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 150ms"></span>
            <span class="w-1 h-1 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 300ms"></span>
        </span>
    `;
    
    msgWrapper.appendChild(msgBubble);
    container.appendChild(msgWrapper);
    container.scrollTop = container.scrollHeight;
}

// ==========================================
// PoolGuard Advisor & Action Plans
// ==========================================

function handleAdvisorKeyPress(event) {
    if (event.key === 'Enter') {
        sendAdvisorManualQuery();
    }
}

function sendAdvisorManualQuery() {
    const input = document.getElementById('advisor-manual-input');
    const query = input.value.trim().toLowerCase();
    
    if (!query) return;
    
    input.value = ''; // clear input
    
    // Remove empty state text if it exists
    const emptyText = document.querySelector('.advisor-empty-text');
    if (emptyText) emptyText.remove();

    const container = document.getElementById('advisor-plans-container');
    
    // Regex Logic for manual queries
    let response = "Recibido. Estamos analizando tu consulta. Para diagnósticos precisos, utiliza los módulos de escaneo.";
    let type = "warning";
    
    if (/ph|turbidez|químicos|quimicos/i.test(query)) {
        response = "Recomiendo bajar el pH aplicando ácido muriático (dosis según volumen) antes de realizar una cloración de choque.";
        type = "critical";
    }

    // Create chat bubble in Advisor
    const chatBubble = document.createElement('div');
    chatBubble.className = `action-plan-card ${type}`;
    chatBubble.innerHTML = `
        <div class="plan-header">
            <i data-lucide="info"></i>
            <span>Respuesta Operativa</span>
        </div>
        <p style="font-size: 0.85rem; color: var(--text-muted);">${response}</p>
    `;
    
    container.appendChild(chatBubble);
    lucide.createIcons();
    container.scrollTop = container.scrollHeight;
}

function generateActionPlan(type, issue) {
    const container = document.getElementById('advisor-plans-container');
    
    // Remove empty state text if it exists
    const emptyText = document.querySelector('.advisor-empty-text');
    if (emptyText) emptyText.remove();

    let planHTML = '';
    
    if (type === 'visual') {
        planHTML = `
            <div class="action-plan-card warning" data-issue="visual">
                <div class="plan-header">
                    <i data-lucide="brain"></i>
                    <span>Plan de Acción Visual: ${issue}</span>
                </div>
                <ol class="plan-steps">
                    <li>Realizar tratamiento de choque (Cloro).</li>
                    <li>Cepillar paredes y fondo agresivamente.</li>
                    <li>Mantener el motor filtrando 24 horas continuas.</li>
                </ol>
                <button class="resolve-btn" onclick="resolvePoolIssue(this)">Marcar como resuelto <i data-lucide="check"></i></button>
            </div>
        `;
    } else if (type === 'acoustic') {
        planHTML = `
            <div class="action-plan-card critical" data-issue="acoustic">
                <div class="plan-header">
                    <i data-lucide="zap"></i>
                    <span>Plan de Acción Mecánico: ${issue}</span>
                </div>
                <ol class="plan-steps">
                    <li><strong>APAGAR EL MOTOR INMEDIATAMENTE</strong> para evitar fundición.</li>
                    <li>Revisar si las canastillas del skimmer están obstruidas con hojas.</li>
                    <li>Verificar que el nivel de agua llegue a la mitad del skimmer.</li>
                </ol>
                <button class="resolve-btn" onclick="resolvePoolIssue(this)">Marcar como resuelto <i data-lucide="check"></i></button>
            </div>
        `;
    }

    // Insert at the top of the advisor container
    container.insertAdjacentHTML('afterbegin', planHTML);
    lucide.createIcons();
}

function resolvePoolIssue(btnElement) {
    const card = btnElement.closest('.action-plan-card');
    
    // Animate removal
    card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    card.style.opacity = '0';
    card.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        card.remove();
        
        // Check if container is empty
        const container = document.getElementById('advisor-plans-container');
        if (container.children.length === 0) {
            container.innerHTML = '<p class="advisor-empty-text text-muted text-sm italic">Sistemas operando con normalidad. Simula un escaneo para generar alertas operativas.</p>';
        }

        // Force chart reset to "Agua Óptima"
        if (healthChartInstance) {
            // Revert chart to perfect condition
            healthChartInstance.data.datasets[0].data = [100, 0, 0];
            healthChartInstance.update();
        }
        
    }, 300);
}
