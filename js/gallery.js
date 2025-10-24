/**
 * Ninety Four - 94 Bar
 * Gallery & Lightbox Functionality
 */

(function() {
    'use strict';

    class Gallery {
        constructor() {
            this.galleryItems = document.querySelectorAll('.gallery-item');
            this.lightbox = document.getElementById('lightbox');
            this.lightboxImg = document.getElementById('lightboxImg');
            this.closeBtn = document.getElementById('lightboxClose');
            this.prevBtn = document.getElementById('lightboxPrev');
            this.nextBtn = document.getElementById('lightboxNext');
            this.currentIndex = 0;
            this.images = [];

            this.init();
        }

        init() {
            if (!this.lightbox) return;

            // Collect all images
            this.galleryItems.forEach((item, index) => {
                const img = item.querySelector('img');
                if (img) {
                    this.images.push({
                        src: img.src,
                        alt: img.alt
                    });
                }

                // Add click event to gallery items
                const btn = item.querySelector('.gallery-btn');
                if (btn) {
                    btn.addEventListener('click', () => this.openLightbox(index));
                }

                // Add click event to the image itself
                item.addEventListener('click', (e) => {
                    if (!e.target.classList.contains('gallery-btn')) {
                        this.openLightbox(index);
                    }
                });
            });

            // Lightbox controls
            this.closeBtn.addEventListener('click', () => this.closeLightbox());
            this.prevBtn.addEventListener('click', () => this.showPrevious());
            this.nextBtn.addEventListener('click', () => this.showNext());

            // Keyboard navigation
            document.addEventListener('keydown', (e) => this.handleKeyboard(e));

            // Close on overlay click
            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) {
                    this.closeLightbox();
                }
            });

            // Touch events for mobile swipe
            this.initTouchEvents();
        }

        openLightbox(index) {
            this.currentIndex = index;
            this.showImage();
            this.lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Preload adjacent images
            this.preloadAdjacentImages();
        }

        closeLightbox() {
            this.lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        showImage() {
            if (this.images[this.currentIndex]) {
                this.lightboxImg.src = this.images[this.currentIndex].src;
                this.lightboxImg.alt = this.images[this.currentIndex].alt;

                // Add fade animation
                this.lightboxImg.style.opacity = '0';
                setTimeout(() => {
                    this.lightboxImg.style.transition = 'opacity 0.3s ease';
                    this.lightboxImg.style.opacity = '1';
                }, 10);
            }
        }

        showPrevious() {
            this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
            this.showImage();
            this.preloadAdjacentImages();
        }

        showNext() {
            this.currentIndex = (this.currentIndex + 1) % this.images.length;
            this.showImage();
            this.preloadAdjacentImages();
        }

        handleKeyboard(e) {
            if (!this.lightbox.classList.contains('active')) return;

            switch(e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.showPrevious();
                    break;
                case 'ArrowRight':
                    this.showNext();
                    break;
            }
        }

        preloadAdjacentImages() {
            // Preload previous and next images for smoother navigation
            const prevIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
            const nextIndex = (this.currentIndex + 1) % this.images.length;

            [prevIndex, nextIndex].forEach(index => {
                if (this.images[index]) {
                    const img = new Image();
                    img.src = this.images[index].src;
                }
            });
        }

        initTouchEvents() {
            let touchStartX = 0;
            let touchEndX = 0;

            this.lightbox.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            this.lightbox.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                this.handleSwipe(touchStartX, touchEndX);
            }, { passive: true });
        }

        handleSwipe(startX, endX) {
            const swipeThreshold = 50;
            const diff = startX - endX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - show next
                    this.showNext();
                } else {
                    // Swipe right - show previous
                    this.showPrevious();
                }
            }
        }
    }

    // Initialize gallery when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => new Gallery());
    } else {
        new Gallery();
    }

})();
