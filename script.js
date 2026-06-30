// ============================================================
// NAVEGAÇÃO - Mobile Toggle
// ============================================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ============================================================
// NAVEGAÇÃO - Scroll com highlight
// ============================================================
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNav() {
    let current = '';
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    highlightNav();
});

// ============================================================
// SCROLL TO TOP
// ============================================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// CONTROLE DO VÍDEO - LOOP E MUDO
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('heroVideo');
    const playBtn = document.getElementById('videoPlayBtn');
    const durationText = document.getElementById('durationText');
    const loading = document.getElementById('videoLoading');
    const videoContainer = document.querySelector('.video-container');
    
    if (video) {
        video.loop = true;
        video.muted = true;
        
        video.addEventListener('loadstart', function() {
            if (loading) loading.classList.remove('hidden');
        });
        
        video.addEventListener('canplay', function() {
            if (loading) loading.classList.add('hidden');
        });
        
        setTimeout(function() {
            if (loading && !loading.classList.contains('hidden')) {
                loading.classList.add('hidden');
            }
        }, 5000);
        
        video.addEventListener('loadedmetadata', function() {
            const minutes = Math.floor(video.duration / 60);
            const seconds = Math.floor(video.duration % 60);
            durationText.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        });
        
        if (playBtn) {
            function updatePlayButton() {
                if (video.paused) {
                    playBtn.innerHTML = '<i class="fas fa-play"></i>';
                    videoContainer.classList.remove('playing');
                } else {
                    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                    videoContainer.classList.add('playing');
                }
            }
            
            playBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                }
                updatePlayButton();
            });
            
            video.addEventListener('play', function() {
                updatePlayButton();
            });
            
            video.addEventListener('pause', function() {
                updatePlayButton();
            });
            
            video.addEventListener('ended', function() {
                setTimeout(function() {
                    updatePlayButton();
                }, 100);
            });
        }
        
        video.play().catch(function() {
            if (playBtn) {
                playBtn.classList.remove('hidden');
            }
        });
        
        let controlsTimeout;
        video.addEventListener('playing', function() {
            clearTimeout(controlsTimeout);
            controlsTimeout = setTimeout(function() {
                video.classList.add('playing');
            }, 3000);
        });
        
        video.addEventListener('pause', function() {
            clearTimeout(controlsTimeout);
            video.classList.remove('playing');
        });
        
        videoContainer.addEventListener('mouseenter', function() {
            video.classList.remove('playing');
        });
        
        videoContainer.addEventListener('mouseleave', function() {
            if (!video.paused) {
                video.classList.add('playing');
            }
        });
    }
});

// ============================================================
// ANIMAÇÃO DE ENTRADA (Intersection Observer)
// ============================================================
const animateElements = document.querySelectorAll(
    '.problema-card, .solucao-card, .beneficio-card, .metodologia-step, .modulo-item, .membro-card, .tecnologia-card, .tabela-row'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

animateElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.06}s, transform 0.6s ease ${i * 0.06}s`;
    observer.observe(el);
});

// ============================================================
// ANIMAÇÃO DOS NÚMEROS (Hero Stats)
// ============================================================
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const text = stat.textContent;
        const num = parseInt(text);
        if (!isNaN(num)) {
            let current = 0;
            const target = num;
            const increment = target / 40;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + (text.includes('h') ? 'h' : '');
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + (text.includes('h') ? 'h' : '');
                }
            }, 30);
        }
    });
}

const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            heroObserver.disconnect();
        }
    });
}, { threshold: 0.3 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// // ============================================================
// SIMULADOR DE ROI - VERSÃO COMERCIAL
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('funcionariosSlider');
    const valueDisplay = document.getElementById('funcionariosValue');
    const investimentoTotal = document.getElementById('investimentoTotal');
    const economiaEstimada = document.getElementById('economiaEstimada');
    const paybackMeses = document.getElementById('paybackMeses');
    const paybackDestaque = document.getElementById('paybackDestaque');
    const roiPercentual = document.getElementById('roiPercentual');
    const paybackProgress = document.getElementById('paybackProgress');
    const markerLabel = document.getElementById('markerLabel');
    
    if (slider) {
        // Parâmetros do setor
        const CUSTO_AFASTAMENTO = 5000;
        const TAXA_AFASTAMENTO = 0.15;
        const REDUCAO_ESPERADA = 0.30;
        
        // Tabela de preços (TODOS COM ROI POSITIVO)
        const PRECOS = [
            { min: 1, max: 20, preco: 200, nome: 'Micro' },
            { min: 21, max: 50, preco: 190, nome: 'Pequeno' },
            { min: 51, max: 100, preco: 170, nome: 'Médio' },
            { min: 101, max: 200, preco: 150, nome: 'Grande' },
            { min: 201, max: 500, preco: 130, nome: 'Enterprise' },
            { min: 501, max: Infinity, preco: 110, nome: 'Megacorp' }
        ];
        
        function getPreco(qtd) {
            for (const faixa of PRECOS) {
                if (qtd >= faixa.min && qtd <= faixa.max) {
                    return faixa;
                }
            }
            return PRECOS[PRECOS.length - 1];
        }
        
        function calcular(qtd) {
            const faixa = getPreco(qtd);
            const precoUnitario = faixa.preco;
            const investimento = qtd * precoUnitario;
            const custoTotal = qtd * TAXA_AFASTAMENTO * CUSTO_AFASTAMENTO;
            const economia = custoTotal * REDUCAO_ESPERADA;
            const economiaMensal = economia / 12;
            const payback = investimento / economiaMensal;
            const roi = ((economia - investimento) / investimento) * 100;
            
            return {
                investimento: investimento,
                economia: economia,
                payback: payback,
                roi: roi,
                faixa: faixa.nome
            };
        }
        
        function formatMoney(valor) {
            return `R$ ${valor.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}`;
        }
        
        function getPaybackText(meses) {
            if (meses <= 6) return '🚀 Excelente!';
            if (meses <= 9) return '✅ Muito bom!';
            if (meses <= 12) return '👍 Ótimo!';
            if (meses <= 18) return '🔄 Bom';
            return '⏳ Aceitável';
        }
        
        function getPaybackColor(meses) {
            if (meses <= 6) return '#2ecc71';
            if (meses <= 9) return '#27ae60';
            if (meses <= 12) return '#f39c12';
            if (meses <= 18) return '#e67e22';
            return '#e74c3c';
        }
        
        function atualizar() {
            const qtd = parseInt(slider.value);
            valueDisplay.textContent = qtd;
            
            const result = calcular(qtd);
            
            // Investimento
            investimentoTotal.textContent = formatMoney(result.investimento);
            
            // Economia
            economiaEstimada.textContent = formatMoney(result.economia);
            
            // Payback
            const meses = Math.round(result.payback);
            const paybackText = `${meses} meses`;
            paybackMeses.textContent = paybackText;
            paybackMeses.style.color = getPaybackColor(meses);
            
            if (paybackDestaque) {
                paybackDestaque.textContent = paybackText;
                paybackDestaque.style.color = getPaybackColor(meses);
            }
            
            // ROI
            const roiText = `${Math.round(result.roi)}%`;
            roiPercentual.textContent = roiText;
            roiPercentual.style.color = result.roi > 0 ? '#2ecc71' : '#e74c3c';
            
            // Barra de Payback (max 24 meses)
            const percentual = Math.min((result.payback / 24) * 100, 100);
            paybackProgress.style.width = `${percentual}%`;
            
            // Marcador
            if (markerLabel) {
                markerLabel.textContent = paybackText;
            }
            
            // Atualizar badge do payback
            const badge = document.querySelector('.roi-result-card:nth-child(3) .roi-result-badge');
            if (badge) {
                badge.textContent = getPaybackText(meses);
                if (meses <= 9) {
                    badge.className = 'roi-result-badge success';
                } else if (meses <= 12) {
                    badge.className = 'roi-result-badge warning';
                }
            }
            
            // Atualizar badge do ROI
            const roiBadge = document.querySelector('.roi-result-card:nth-child(4) .roi-result-badge');
            if (roiBadge) {
                if (result.roi > 20) {
                    roiBadge.textContent = '📈 Excelente ROI!';
                    roiBadge.className = 'roi-result-badge success';
                } else if (result.roi > 0) {
                    roiBadge.textContent = '📈 ROI Positivo';
                    roiBadge.className = 'roi-result-badge success';
                } else {
                    roiBadge.textContent = '⚠️ ROI Negativo';
                    roiBadge.className = 'roi-result-badge warning';
                }
            }
        }
        
        slider.addEventListener('input', atualizar);
        atualizar();
    }
});

// ============================================================
// FIX: Links suaves para âncoras
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});