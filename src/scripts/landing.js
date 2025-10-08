// Landing Page JavaScript

// Track selection function
function selectTrack(trackId) {
    switch(trackId) {
        case 'embung':
            // Navigate to the Track Embung (now active)
            window.location.href = 'track-embung.html';
            break;
        case 'hutan-paping':
            // Navigate to the Track Hutan Paping (now active)
            window.location.href = 'track-hutan-paping.html';
            break;
        case 'orchidarium':
            // Navigate to the Track Orchidarium (now active)
            window.location.href = 'track-orchidarium.html';
            break;
        default:
            console.log('Unknown track:', trackId);
    }
}

// Show coming soon modal
function showComingSoonModal(trackName) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>🚧 ${trackName}</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Track ini sedang dalam tahap pengembangan dan akan segera tersedia.</p>
                <p>Sementara ini, Anda dapat menjelajahi <strong>Track Embung</strong> yang sudah tersedia.</p>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="closeModal()">Tutup</button>
                <button class="btn-primary" onclick="selectTrack('embung')">Jelajahi Track Embung</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles dynamically
    if (!document.getElementById('modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                animation: fadeIn 0.3s ease;
            }
            
            .modal-content {
                background: white;
                border-radius: 12px;
                max-width: 400px;
                width: 90%;
                overflow: hidden;
                animation: slideIn 0.3s ease;
            }
            
            .modal-header {
                padding: 20px;
                background: #2c5530;
                color: white;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .modal-header h3 {
                margin: 0;
                font-size: 1.3rem;
            }
            
            .modal-close {
                background: none;
                border: none;
                color: white;
                font-size: 24px;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background 0.3s ease;
            }
            
            .modal-close:hover {
                background: rgba(255,255,255,0.2);
            }
            
            .modal-body {
                padding: 20px;
                line-height: 1.6;
                color: #333;
            }
            
            .modal-footer {
                padding: 20px;
                display: flex;
                gap: 10px;
                justify-content: flex-end;
                background: #f8f9fa;
            }
            
            .btn-primary, .btn-secondary {
                padding: 10px 20px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 600;
                transition: all 0.3s ease;
            }
            
            .btn-primary {
                background: #2c5530;
                color: white;
            }
            
            .btn-primary:hover {
                background: #1e3b22;
            }
            
            .btn-secondary {
                background: #6c757d;
                color: white;
            }
            
            .btn-secondary:hover {
                background: #5a6268;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideIn {
                from { transform: translateY(-50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Close modal function
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Add fadeOut animation
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(additionalStyles);

// Add click handlers for coming soon tracks
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers for coming soon tracks
    const comingSoonTracks = document.querySelectorAll('.track-card.coming-soon');
    comingSoonTracks.forEach(card => {
        card.addEventListener('click', function() {
            const trackName = card.querySelector('h4').textContent;
            showComingSoonModal(trackName);
        });
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Add smooth scrolling for footer links
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // You can implement actual navigation logic here
            console.log('Footer link clicked:', this.textContent);
        });
    });
});

// Track analytics (optional)
function trackSelection(trackId) {
    console.log('Track selected:', trackId);
    // You can implement analytics tracking here
}

// Error handling for track navigation
window.addEventListener('error', function(e) {
    console.error('Navigation error:', e.error);
});