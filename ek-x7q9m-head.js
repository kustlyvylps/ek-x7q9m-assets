<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P99G3FB');</script>
<!-- End Google Tag Manager -->

<style>
/* Start of custom CSS for Webflow */
@media (hover: none) {.cursor {display:none !important;}}

/* Hide default cursor globally */
body, html, div, span, p, a, h1, h2, h3, h4, h5, h6, ul, li, nav, header, footer, section, article {
  cursor: none !important;
}

/* Custom cursor styles */
.cursor {
  position: fixed;
  width: 20px;
  height: 20px;
  background-color: white;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: transform 0.2s ease-out, width 0.2s ease-out, height 0.2s ease-out;
  will-change: transform;
  top: 0;
  left: 0;
}

/* Cursor hover state for links */
.cursor.active {
  width: 40px;
  height: 40px;
}

/* Prevent cursor blend mode from affecting hover images */
.hover-img {
  isolation: isolate;
}

/* Hide body initially to prevent flash - only on first visit */
body:not(.animation-complete) {
  visibility: hidden !important;
  background-color: #fafafa !important;
}

/* Barba.js page transition overlay */
.page-transition {
  position: fixed;
  z-index: 10000;
  width: 100%;
  height: 100vh;
  top: 0;
  left: 0;
  pointer-events: none;
  background: #ffffff;
  transform: scaleY(0);
  transform-origin: bottom;
}

/* Konpo Loading Animation Styles */
.konpo-loader {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #fafafa;
  z-index: 10000;
  overflow: hidden;
  display: block !important;
  visibility: visible !important;
}

.konpo-loader-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #f8f8f8;
  transform-origin: top;
  transform: scaleY(0);
  display: block;
  visibility: visible;
}

.konpo-counter {
  position: fixed;
  right: 3rem;
  bottom: 2rem;
  display: flex;
  height: 120px;
  font-size: 120px;
  line-height: 150px;
  font-family: Hatton, Georgia, sans-serif;
  font-weight: 200;
  color: #000000;
  clip-path: polygon(0 0, 100% 0, 100% 120px, 0 120px);
}

.konpo-counter-1,
.konpo-counter-2,
.konpo-counter-3 {
  position: relative;
  top: -15px;
}

.konpo-num {
  display: block;
}

.konpo-num1offset1 {
  position: relative;
  right: -30px;
}

.konpo-num1offset2 {
  position: relative;
  right: -15px;
}

.konpo-images-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.konpo-img {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  width: 15%;
  aspect-ratio: 3/4;
  border-radius: 0;
  overflow: hidden;
  opacity: 0;
  transform: scale(0);
}

.konpo-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.konpo-img.animate-out {
  top: unset;
  left: unset;
  bottom: unset;
  right: unset;
}

@media (max-width: 768px) {
  .konpo-counter {
    font-size: 80px;
    height: 80px;
    line-height: 100px;
    right: 1.5rem;
    bottom: 1.5rem;
  }
  
  .konpo-img {
    width: 30%;
  }
}

/* Media query for desktop - show carousels properly */
@media screen and (min-width: 768px) {
  .infinite-scroll-track,
  .contact.infinite-scroll-track {
    display: block;
    visibility: visible;
    width: 100%;
  }
}

/* Landscape orientation specific styles */
.hover-wrapper.is-landscape {
  padding-bottom: 0; /* Remove padding from parent */
}

/* Target hover-frame inside landscape containers */
.hover-wrapper.is-landscape .hover-frame {
  width: 100%;
  padding-bottom: 67%; /* 67% padding for landscape orientation */
}

/* Mobile image and swipe handling */
@media (max-width: 991px) {
  /* Disable desktop hover effects on mobile */
  .hover-wrapper:hover .hover-img {
    opacity: 0;
  }
  
  .hover-wrapper:hover .hover-img.top {
    opacity: 1;
  }
  
  /* Mobile image transitions */
  .hover-img {
    transition: opacity 0.5s ease-in-out !important; /* Increased from 0.3s to 0.5s */
    will-change: opacity;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    transform: translateZ(0);
    pointer-events: none; /* Prevent image from capturing touch events */
    opacity: 0; /* Default state to prevent white flash */
  }
  
  /* Universal rules for ALL containers */
  .hover-wrapper .hover-img.top {
    opacity: 1 !important;
    visibility: visible !important;
    z-index: 2;
    display: block !important;
    transition: opacity 0.5s ease-in-out !important;
  }
  
  .hover-wrapper .hover-img:not(.top) {
    opacity: 0 !important;
    visibility: hidden !important;
    z-index: 1;
    transition: opacity 0.5s ease-in-out !important;
  }
  
  /* Specific rules for landscape containers */
  .hover-wrapper.is-landscape .hover-img.top {
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }
  
  /* Ensure images in landscape containers are visible on mobile */
  .hover-wrapper.is-landscape .hover-img.top {
    opacity: 1 !important;
    visibility: visible !important;
    position: relative !important;
    z-index: 2;
    display: block !important;
    height: auto !important;
    width: 100% !important;
    transition: transform 0.3s ease, opacity 0.5s ease !important; /* Updated opacity transition */
  }
  
  /* Fix white screen issue when swiping in landscape containers */
  .hover-wrapper.is-landscape .hover-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: transform 0.3s ease-out, opacity 0.5s ease-out; /* Updated opacity transition */
  }
  
  /* iOS-style slide transitions */
  .hover-wrapper .hover-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    transition: transform 0.3s ease-out, opacity 0.5s ease-out; /* Updated opacity transition */
    will-change: transform, opacity;
  }
  
  /* Slide directions */
  .hover-img.slide-in-right {
    transform: translateX(100%);
    opacity: 1;
  }
  
  .hover-img.slide-in-left {
    transform: translateX(-100%);
    opacity: 1;
  }
  
  .hover-img.slide-out-right {
    transform: translateX(100%);
    opacity: 1;
    z-index: 1;
  }
  
  .hover-img.slide-out-left {
    transform: translateX(-100%);
    opacity: 1;
    z-index: 1;
  }
  
  .hover-img.top {
    transform: translateX(0);
    opacity: 1;
    z-index: 2;
  }
  
  /* Swipe overlay for better touch detection */
  .swipe-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 4; /* Lower z-index to ensure dots are above */
    pointer-events: auto !important;
  }
  
  /* Make sure the hover wrapper has position relative for overlay positioning */
  .hover-wrapper {
    position: relative !important;
    overflow: hidden;
  }
}

/* Main carousel container */
.carousel {
  width: 100%;
  overflow: hidden;
  height: 300px;
  position: relative;
}

/* Hide original CMS structure when flattened */
.carousel[data-flattened="true"] .w-dyn-list {
  display: none !important;
}

/* New flattened scroll track */
.infinite-scroll-track {
  display: flex;
  height: 100%;
  will-change: transform;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
}

/* Individual image items */
.scroll-image-item {
  flex: 0 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
}

/* Images */
.scroll-image {
  height: 100% !important;
  width: auto !important;
  max-width: none !important;
  object-fit: cover;
  display: block;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
}

/* Pause on hover */
.carousel:hover .infinite-scroll-track {
  animation-play-state: paused;
}

/* Mobile only */
@media (max-width: 991px) {
  .infinite-scroll-track {
    display: flex;
  }
  
  /* Disable desktop hover effects on mobile */
  .hover-wrapper:hover .hover-img {
    opacity: 0;
  }
  
  .hover-wrapper:hover .hover-img.top {
    opacity: 1;
  }
  
  /* Mobile image transitions */
  .hover-img {
    transition: opacity 0.5s ease-in-out !important; /* Increased from 0.3s to 0.5s */
    will-change: opacity;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    transform: translateZ(0);
    pointer-events: none; /* Prevent image from capturing touch events */
    opacity: 0; /* Default state to prevent white flash */
  }
  
  .hover-img.top {
    opacity: 1 !important;
    visibility: visible !important; /* Added visibility property */
    z-index: 2;
    transition: opacity 0.5s ease-in-out !important; /* Added transition */
  }
  
  .hover-img:not(.top) {
    opacity: 0 !important;
    visibility: hidden !important; /* Added visibility property */
    z-index: 1;
    transition: opacity 0.5s ease-in-out !important; /* Added transition */
  }
}

@media (min-width: 992px) {
  /* Show infinite scroll track for all carousels */
  .infinite-scroll-track {
    display: flex !important;
  }
  
  /* Special handling for contact subclass */
  .contact .infinite-scroll-track {
    display: flex !important;
  }
  
  .carousel[data-flattened="true"] .w-dyn-list {
    display: block !important;
  }
}

/* Mobile dots */
@media (max-width: 991px) {
  /* Mobile dots styling */
  .mobile-dots {
    display: flex !important;
    justify-content: center;
    gap: 8px;
    position: absolute;
    bottom: 8px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    /* Liquid glass effect */
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(2px) saturate(180%);
    border: 0.3px solid rgba(255, 255, 255, 0.5);
    border-radius: 2rem;
    padding: 4px 8px;
    box-shadow: 0 8px 32px rgba(31, 38, 135, 0.2), 
                inset 0 4px 20px rgba(255, 255, 255, 0.3);
    opacity: 1 !important; /* Ensure dots are visible */
    visibility: visible !important; /* Ensure dots are visible */
    pointer-events: auto !important; /* Ensure dots are clickable */
  }
  
  /* Liquid shine effect */
  .mobile-dots::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 2rem;
    backdrop-filter: blur(1px);
    box-shadow: inset -10px -8px 0px -11px rgba(255, 255, 255, 1),
                inset 0px -9px 0px -8px rgba(255, 255, 255, 1);
    opacity: 0.6;
    z-index: -1;
    filter: blur(1px) drop-shadow(10px 4px 6px black) brightness(115%);
    pointer-events: none;
  }
  
  /* Force display of dots in ALL hover-wrapper containers */
  .hover-wrapper .mobile-dots,
  .hover-wrapper.is-landscape .mobile-dots,
  .contact.hover-wrapper .mobile-dots {
    display: flex !important;
    opacity: 1 !important;
    visibility: visible !important;
    /* Test position - more prominent */
    bottom: 20px;
    /* Enhanced liquid glass for hover wrappers */
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(3px) saturate(200%);
    border: 0.5px solid rgba(255, 255, 255, 0.6);
    padding: 4px 10px;
    box-shadow: 0 12px 40px rgba(31, 38, 135, 0.3), 
                inset 0 6px 25px rgba(255, 255, 255, 0.4);
    z-index: 999 !important;
  }
  
  .mobile-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    /* Simple single dot - no border at all */
    background: rgba(255, 255, 255, 0.8);
    cursor: pointer;
    transition: all 0.3s ease;
    padding: 0;
    margin: 0;
    pointer-events: auto !important; /* Ensure dots are clickable */
  }
  
  .mobile-dot.active {
    background: white;
    transform: scale(1.2);
    /* Simple active state - no border */
  }
  
  /* Swipe overlay for better touch detection */
  .swipe-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 4; /* Lower z-index to ensure dots are above */
    pointer-events: auto !important;
  }

  
  /* Make sure the hover wrapper has position relative for overlay positioning */
  .hover-wrapper {
    position: relative !important;
    overflow: hidden;
  }
}

/* Hide dots on desktop */
@media (min-width: 992px) {
  .mobile-dots {
    display: none;
  }
}


/* End of custom CSS for Webflow */
</style>