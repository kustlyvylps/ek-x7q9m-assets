<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-P99G3FB"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->

<!-- Google tag (gtag.js) event - delayed navigation helper -->
<script>
  // Helper function to delay opening a URL until a gtag event is sent.
  // Call it in response to an action that should navigate to a URL.
  function gtagSendEvent(url) {
    var callback = function () {
      if (typeof url === 'string') {
        window.location = url;
      }
    };
    gtag('event', 'conversion_event_submit_lead_form', {
      'event_callback': callback,
      'event_timeout': 2000,
      // <event_parameters>
    });
    return false;
  }
</script>
<!-- Finsweet Attributes v2 (enables fs-list / fs-list-nest) -->
<script async type="module"
        src="https://cdn.jsdelivr.net/npm/@finsweet/attributes@2/attributes.js"
        fs-list></script>

<!-- Finsweet scroll-disable helper -->
<script defer
        src="https://cdn.jsdelivr.net/npm/@finsweet/attributes-scrolldisable@1/scrolldisable.js"></script>

<script async type="module"
        src="https://cdn.jsdelivr.net/npm/@finsweet/attributes-cmsslider@1/cmsslider.js"
        fs-list></script>
<script>
  
/* configuration -------------------------------------------------------- */
const DISTANCE_THRESHOLD = 25;    
const SWITCH_COOLDOWN = 120;      
/* ---------------------------------------------------------------------- */

// Load BetterScroll from CDN
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all carousels
  initCarousels();
  
  // Initialize vertical carousels
  initVerticalCarousels();
  
  // Initialize scroll tracks
  calculateScrollDistance();
  
  // Initialize BetterScroll
  const bsScript = document.createElement('script');
  bsScript.src = 'https://unpkg.com/better-scroll@2.5.1/dist/better-scroll.js';
  bsScript.onload = function() {
    // Initialize wheel after a delay to ensure DOM is ready
    setTimeout(initWheel, 1000);
  };
  document.head.appendChild(bsScript);
});

window.Webflow      ||= [];
window.fsAttributes ||= [];

window.Webflow.push(() => {
  setTimeout(() => initResponsiveGalleries(), 200);
});

window.fsAttributes.push(['list', () => {
  setTimeout(() => initResponsiveGalleries(), 300);
}]);

function initResponsiveGalleries() {
  // Aggressively reset all galleries to show first image
  // Include both standard hover-wrapper and those with contact subclass
  const allWrappers = document.querySelectorAll('.hover-wrapper, .contact.hover-wrapper');
  allWrappers.forEach((wrapper) => {
    const images = wrapper.querySelectorAll('.hover-img');
    if (images.length > 0) {
      images.forEach(img => {
        img.classList.remove('top');
      });
      images[0].classList.add('top');
    }
  });
  
  // Update all counter elements with image counts (works for both desktop and mobile)
  updateImageCounters();
  
  // Then add the appropriate interaction based on screen size
  // Make sure both standard and contact subclass wrappers are processed
  if (window.innerWidth > 991) {
    initHoverWrappers();
  } else {
    initMobileSwipeCarousels();
  }
}

/* Function to update counter elements with formatted image counts */
function updateImageCounters() {
  // Wait for images to load, then count them
  setTimeout(() => {
    // Get all counter.split elements
    const counterElements = document.querySelectorAll('.counter.split');
    
    // Process each counter individually to find its associated gallery
    counterElements.forEach((counter, index) => {
      // Find the item container that contains this counter
      let itemContainer = counter.closest('.item-collection, .w-dyn-item');
      
      if (!itemContainer) {
        return;
      }
      
      // Look for hover-wrapper within this item container
      const hoverWrapper = itemContainer.querySelector('.hover-wrapper, .contact.hover-wrapper');
      
      if (hoverWrapper) {
        // Count images in this specific hover wrapper
        const images = hoverWrapper.querySelectorAll('.hover-img, .carousel-image, img');
        const imageCount = images.length;
        
        // Format the count with leading zeros (001, 007, etc.)
        const formattedCount = `(${String(imageCount).padStart(3, '0')})`;
        
        // Update this counter with its specific image count
        counter.textContent = formattedCount;
      } else {
        // Try to find images in the entire item container
        const itemImages = itemContainer.querySelectorAll('.hover-img, .carousel-image, img');
        const imageCount = itemImages.length;
        
        // Format the count with leading zeros
        const formattedCount = `(${String(imageCount).padStart(3, '0')})`;
        
        // Update this counter
        counter.textContent = formattedCount;
      }
    });
  }, 1000); // Wait 1 second for images to load
}

/* Desktop hover functionality */
function initHoverWrappers() {
  // Include both standard hover-wrapper and those with contact subclass
  const wrappers = document.querySelectorAll('.hover-wrapper, .contact.hover-wrapper');
  
  // Update all counter elements with image counts
  updateImageCounters();
  
  wrappers.forEach(wrap => {
    const isContact = wrap.classList.contains('contact');
    
    if (wrap.dataset.hoverInitialized) {
      return;
    }
    wrap.dataset.hoverInitialized = 1;
    
    const observer = new MutationObserver(() => {
      const imgs = wrap.querySelectorAll('.hover-img');
      if (imgs.length >= 2){
        observer.disconnect();
        setTimeout(() => {
          addHoverEffect(wrap);
        }, 100);
      }
    });
    observer.observe(wrap, {childList:true, subtree:true});
    
    const imgCount = wrap.querySelectorAll('.hover-img').length;
    if (imgCount >= 2){
      observer.disconnect();
      setTimeout(() => {
        addHoverEffect(wrap);
      }, 100);
    } else if (imgCount === 1) {
      // Handle single image case
      observer.disconnect();
      const singleImg = wrap.querySelector('.hover-img');
      if (singleImg) {
        singleImg.classList.add('top');
      }
    }
  });
}

function addHoverEffect(item) {
    if (item.dataset.hoverBound) {
        return;
    }
    item.dataset.hoverBound = 1;
    
    const images = Array.from(item.querySelectorAll('.hover-img'));
    if (images.length < 2) {
        return;
    }
    
    let currentIndex = 0;
    let canSwitch = true;
    let lastMousePos = { x: 0, y: 0 };
    let accumulatedDistance = 0;
    
    // Track timeouts to prevent race conditions
    let switchTimeout = null;
    let cooldownTimeout = null;
    
    // Force all images to load eagerly
    images.forEach(img => {
        img.loading = 'eager';
        if (img.dataset.src && !img.src) {
            img.src = img.dataset.src;
        }
    });
    
    // Initialize - ensure first image is visible
    function initialize() {
        images.forEach((img) => {
            img.classList.remove('top');
        });
        images[0].classList.add('top');
    }
    
    // Wait for images to load
    let loadCount = 0;
    const checkLoad = () => {
        loadCount++;
        if (loadCount >= images.length) {
            initialize();
        }
    };
    
    images.forEach(img => {
        if (img.complete) {
            checkLoad();
        } else {
            img.addEventListener('load', checkLoad);
            img.addEventListener('error', checkLoad);
        }
    });
    
    // Fallback initialization
    setTimeout(() => {
        if (loadCount < images.length) {
            initialize();
        }
    }, 1000);
    
    // Switch to next image
    function switchImage() {
        if (!canSwitch || !images || images.length < 2) return;
        
        const nextIndex = (currentIndex + 1) % images.length;
        
        // Switch to next image
        
        // Add defensive checks before accessing classList
        if (images[nextIndex] && images[nextIndex].classList) {
            // Add top class to next image first
            images[nextIndex].classList.add('top');
        }
        
        // Remove top class from current image after a delay with defensive checks
        const prevIndex = currentIndex;
        clearTimeout(switchTimeout); // Clear any pending timeout
        switchTimeout = setTimeout(() => {
            if (images && images[prevIndex] && images[prevIndex].classList) {
                images[prevIndex].classList.remove('top');
            }
        }, 50);
        
        currentIndex = nextIndex;
        
        // Cooldown
        canSwitch = false;
        clearTimeout(cooldownTimeout); // Clear any pending timeout
        cooldownTimeout = setTimeout(() => {
            canSwitch = true;
        }, SWITCH_COOLDOWN);
    }
    
    // Reset to first image
    function reset() {
        
        // Add defensive checks to prevent errors
        if (!images || images.length === 0) return;
        
        // Check if first image exists before accessing it
        if (images[0] && images[0].classList) {
            images[0].classList.add('top');
        }
        
        // Remove top from others after delay with defensive checks
        setTimeout(() => {
            if (!images) return;
            
            images.forEach((img, i) => {
                if (i !== 0 && img && img.classList) {
                    img.classList.remove('top');
                }
            });
        }, 50);
        
        currentIndex = 0;
        accumulatedDistance = 0;
        canSwitch = true;
    }
    
    // Distance calculation
    function getDistance(x1, y1, x2, y2) {
        return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    }
    
    // Mouse events
    item.addEventListener('mouseenter', function() {
    });
    
    item.addEventListener('mousemove', function(e) {
        if (lastMousePos.x !== 0 || lastMousePos.y !== 0) {
            const distance = getDistance(lastMousePos.x, lastMousePos.y, e.clientX, e.clientY);
            accumulatedDistance += distance;
            
            if (accumulatedDistance >= DISTANCE_THRESHOLD && canSwitch) {
                switchImage();
                accumulatedDistance = 0;
            }
        }
        
        lastMousePos = { x: e.clientX, y: e.clientY };
    });
    
    item.addEventListener('mouseleave', function() {
        // Clear any pending timeouts to prevent race conditions
        clearTimeout(switchTimeout);
        clearTimeout(cooldownTimeout);
        reset();
        lastMousePos = { x: 0, y: 0 };
    });
} // Close addHoverEffect function

/* Main carousel initialization function */
function initCarousels() {
  // Initialize responsive galleries first
  initResponsiveGalleries();
  
  // Initialize flattened carousels (infinite scroll)
  flattenCarousel();
}

/* Mobile swipe functionality - FIXED VERSION */
function initMobileSwipeCarousels() {
  console.log('📱 initMobileSwipeCarousels called - window width:', window.innerWidth);
  
  // Only run on mobile devices (≤991px)
  if (window.innerWidth > 991) {
    console.log('📱 Screen too wide for mobile swipe, skipping');
    return;
  }
  
  // Include both standard hover-wrapper and those with contact subclass
  const wrappers = document.querySelectorAll('.hover-wrapper, .contact.hover-wrapper');
  console.log('📱 Found', wrappers.length, 'hover-wrapper elements');
  wrappers.forEach((wrapper, index) => {
    console.log(`📱 Processing wrapper ${index + 1}:`, wrapper);
    const isContact = wrapper.classList.contains('contact');
    
    // Skip if already bound or if it's inside a carousel (except hero carousels)
    const carouselParent = wrapper.closest('.carousel');
    if (wrapper.dataset.swipeBound || (carouselParent && !carouselParent.classList.contains('hero-carousel'))) {
      return;
    }
    
    // Wait longer for images to be created by Konpo animation
    setTimeout(() => {
      const images = wrapper.querySelectorAll('.hover-img');
      console.log('⏰ After longer timeout, found', images.length, 'images in wrapper');
      
      // Add mobile swipe to ALL containers regardless of image count
      // This ensures dots are added to every container for testing
      addMobileSwipe(wrapper);
    }, 2000); // Increased from 300ms to 2000ms to wait for Konpo
  });
}

function addMobileSwipe(wrapper) {
  console.log('🎯 addMobileSwipe called for:', wrapper);
  if (wrapper.dataset.swipeBound) {
    console.log('⚠️ Wrapper already bound, skipping');
    return;
  }
  wrapper.dataset.swipeBound = 1;
  
  const images = Array.from(wrapper.querySelectorAll('.hover-img'));
  console.log('🖼️ Found', images.length, 'images in wrapper');
  
  // TESTING: Always add dots even for single image containers
  if (images.length === 0) {
    console.log('❌ No images found, returning');
    return;
  }
  
  // For single image, still make it visible
  if (images.length === 1) {
    const singleImg = images[0];
    singleImg.classList.add('top');
    // Continue to add dots for testing - create a dummy array for dots
    // This will create at least one dot for single-image containers
    images = [images[0], images[0]]; // Duplicate the image for dot creation
  }
  
  // Reset all images first - remove any existing 'top' classes
  images.forEach(img => img.classList.remove('top'));
  
  // Always set the first image as active initially
  images[0].classList.add('top');
  let currentIndex = 0;
  
  // Create dots container
  console.log('🔘 Creating dots container with', images.length, 'dots');
  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'mobile-dots';
  dotsContainer.style.display = 'flex';
  dotsContainer.style.opacity = '1';
  dotsContainer.style.visibility = 'visible';
  dotsContainer.style.zIndex = '999';
  console.log('🔘 Dots container styles applied');
  
  // Create dot elements
  images.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'mobile-dot' + (i === currentIndex ? ' active' : '');
    dot.dataset.index = i;
    dot.addEventListener('click', function() {
      showImage(i);
    });
    dotsContainer.appendChild(dot);
  });
  
  // Add dots to wrapper
  wrapper.appendChild(dotsContainer);
  
  const dots = wrapper.querySelectorAll('.mobile-dot');
  
  // Track if we're in the middle of a transition
  let isTransitioning = false;
  
  // Preload all images to prevent template background from showing
  function preloadImages() {
    images.forEach(img => {
      // Force eager loading for all images
      img.loading = 'eager';
      
      // If image has data-src but no src, set the src
      if (img.dataset.src && !img.src) {
        img.src = img.dataset.src;
      }
      
      // Ensure image is loaded in background
      if (img.complete) {
        // Image already loaded
      } else {
        // Set up load event
        img.addEventListener('load', () => {
          // Image loaded successfully
        });
        img.addEventListener('error', () => {
          // Handle image load error silently
        });
      }
      
      // Hide all images initially except the current one
      if (images.indexOf(img) !== currentIndex) {
        img.style.opacity = '0';
        img.style.visibility = 'hidden';
      }
    });
  }
  
  // Call preload immediately
  preloadImages();
  
  function showImage(index) {
    if (isTransitioning || index === currentIndex) return;
    isTransitioning = true;
    
    // Get container type
    const isLandscape = wrapper.classList.contains('is-landscape');
    
    // Determine swipe direction
    const isNext = index > currentIndex || (currentIndex === images.length - 1 && index === 0);
    const isPrev = index < currentIndex || (currentIndex === 0 && index === images.length - 1);
    
    // Ensure the next image is ready before transition
    if (images[index]) {
      // Make sure the next image is loaded and ready
      images[index].style.opacity = '0';
      images[index].style.visibility = 'visible';
      images[index].style.zIndex = '2'; // Place above current image but below top
    }
    
    // Remove all transition classes from all images
    images.forEach(img => {
      img.classList.remove('top', 'slide-in-right', 'slide-in-left', 'slide-out-right', 'slide-out-left');
    });
    
    // Set initial positions for animation
    if (images[currentIndex]) {
      // Current image slides out
      if (isNext) {
        images[currentIndex].classList.add('slide-out-left');
      } else if (isPrev) {
        images[currentIndex].classList.add('slide-out-right');
      }
    }
    
    if (images[index]) {
      // Position the new image off-screen initially
      if (isNext) {
        images[index].classList.add('slide-in-right');
      } else if (isPrev) {
        images[index].classList.add('slide-in-left');
      }
      
      // Force a reflow to ensure styles are applied before transition
      void images[index].offsetWidth;
      
      // Now move the new image to center position and make visible
      setTimeout(() => {
        images[index].style.opacity = '1';
        images[index].classList.remove('slide-in-right', 'slide-in-left');
        images[index].classList.add('top');
      }, 20);
    }
    
    // Update dots
    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
    
    // Update current index
    currentIndex = index;
    
    // Allow next transition after animation completes
    setTimeout(function() {
      // Clean up all transition classes
      images.forEach(img => {
        img.classList.remove('slide-out-left', 'slide-out-right');
        if (!img.classList.contains('top')) {
          img.style.opacity = '0';
          img.style.visibility = 'hidden';
        }
      });
      isTransitioning = false;
    }, 350); // Slightly longer than CSS transition
  }
  
  // Create a transparent swipe overlay for better touch detection
  const swipeOverlay = document.createElement('div');
  swipeOverlay.className = 'swipe-overlay';
  swipeOverlay.style.position = 'absolute';
  swipeOverlay.style.top = '0';
  swipeOverlay.style.left = '0';
  swipeOverlay.style.width = '100%';
  swipeOverlay.style.height = '100%';
  swipeOverlay.style.zIndex = '2'; // Lower z-index to ensure it doesn't block dots
  wrapper.insertBefore(swipeOverlay, wrapper.firstChild); // Insert at the beginning to ensure it's below dots but above images
  
  // Enhanced swipe detection variables
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;
  let touchEndY = 0;
  let minSwipeDistance = 30;
  
  // Add touch event listeners to the overlay
  swipeOverlay.addEventListener('touchstart', function(e) {
    console.log('👆 Touch start detected');
    if (isTransitioning) {
      console.log('⚠️ Transition in progress, ignoring');
      return;
    }
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
    console.log('📍 Touch start position:', touchStartX, touchStartY);
  }, { passive: false });
  
  swipeOverlay.addEventListener('touchmove', function(e) {
    if (isTransitioning) return;
    
    // Get current touch position
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    
    // Calculate horizontal and vertical differences
    const diffX = Math.abs(touchStartX - touchEndX);
    const diffY = Math.abs(touchStartY - touchEndY);
    
    // If horizontal swipe is dominant and significant, prevent default scrolling
    if (diffX > diffY && diffX > 10) {
      e.preventDefault();
    }
  }, { passive: false });
  
  swipeOverlay.addEventListener('touchend', function(e) {
    if (isTransitioning) return;
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    
    handleSwipe();
  }, { passive: true });
  
  function handleSwipe() {
    // Calculate horizontal and vertical differences
    const diffX = touchStartX - touchEndX;
    const diffY = Math.abs(touchStartY - touchEndY);
    
    // Ensure it's a horizontal swipe (more horizontal than vertical)
    if (Math.abs(diffX) > diffY && Math.abs(diffX) > minSwipeDistance) {
      if (diffX > 0) {
        // Swipe left - go to next image or loop to first
        if (currentIndex < images.length - 1) {
          showImage(currentIndex + 1);
        } else {
          // Loop back to the first image
          showImage(0);
        }
      } else if (diffX < 0) {
        // Swipe right - go to previous image or loop to last
        if (currentIndex > 0) {
          showImage(currentIndex - 1);
        } else {
          // Loop back to the last image
          showImage(images.length - 1);
        }
      }
    }
  }
}

/* Carousel functionality */
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    flattenCarousel();
  }, 1000);
});

window.fsAttributes = window.fsAttributes || [];
window.fsAttributes.push(['cmslist', () => {
  setTimeout(flattenCarousel, 500);
}]);

function flattenCarousel() {
  // Process ALL carousels, including those with subclasses like "contact"
  const carousels = document.querySelectorAll('.carousel');

  
  carousels.forEach((carousel, index) => {
    if (carousel.dataset.flattened) return;

    
    carousel.dataset.flattened = 'true';
    
    const allImages = [];
    const images = carousel.querySelectorAll('.carousel-image, .hover-img');

    
    images.forEach(img => {
      if (img.src && img.src !== '') {
        allImages.push({
          src: img.src,
          alt: img.alt || '',
          loading: img.loading || 'lazy'
        });
      }
    });
    
    if (allImages.length === 0) return;
    
    const tripleImages = [...allImages, ...allImages, ...allImages];
    
    const newHTML = `
      <div class="infinite-scroll-track">
        ${tripleImages.map(img => `
          <div class="scroll-image-item">
            <img src="${img.src}" alt="${img.alt}" loading="${img.loading}" class="scroll-image">
          </div>
        `).join('')}
      </div>
    `;
    
    carousel.innerHTML = newHTML;
  });
  
  setTimeout(() => {
    calculateScrollDistance();
  }, 500);
}

function initVerticalCarousels() {

  
  // Find all potential vertical carousel elements
  const verticalElements = [
    ...document.querySelectorAll('.vertical-carousel-track'),
    ...document.querySelectorAll('.vertical-scroll'),
    ...document.querySelectorAll('.vertical-carousel'),
    ...document.querySelectorAll('.vertical-scroll-container')
  ];
  
  if (verticalElements.length > 0) {
    verticalElements.forEach((element, index) => {
      // Add vertical-scroll-track class to the element if it doesn't have it
      if (!element.classList.contains('vertical-scroll-track')) {
        element.classList.add('vertical-scroll-track');

      }
      
      // Ensure parent containers have proper styling
      const parent = element.parentElement;
      if (parent) {
        parent.style.overflow = 'hidden';
        parent.style.position = 'relative';
        parent.style.height = '100%';
        
        // Also check grandparent if it exists
        const grandparent = parent.parentElement;
        if (grandparent) {
          grandparent.style.overflow = 'hidden';
          grandparent.style.position = 'relative';
          grandparent.style.height = '100%';
        }
      }
      
      // Set initial styles for the vertical track
      element.style.position = 'relative';
      element.style.willChange = 'transform';
      element.style.height = 'auto';
      
      // Check if we need to duplicate items for smooth scrolling
      const items = element.children;
      if (items.length > 0) {
        const totalHeight = element.scrollHeight;
        const containerHeight = parent ? parent.offsetHeight : element.offsetHeight;
        
        // If content is not tall enough for smooth infinite scrolling
        if (totalHeight < containerHeight * 2) {

          
          // Clone items until we have enough height
          const originalItems = Array.from(items);
          let currentHeight = totalHeight;
          
          while (currentHeight < containerHeight * 3) {
            originalItems.forEach(item => {
              const clone = item.cloneNode(true);
              element.appendChild(clone);
            });
            currentHeight = element.scrollHeight;
          }
          

        }
      }
    });
  } else {

  }
}

function calculateScrollDistance() {

  
  // Find all scroll tracks - both horizontal and vertical
  const horizontalTracks = document.querySelectorAll('.scroll-track, .infinite-scroll-track');
  const verticalTrackSelectors = ['.vertical-carousel-track', '.vertical-scroll', '.vertical-carousel', '.vertical-scroll-container'];
  
  // Find vertical tracks using various selectors
  let verticalTracks = [];
  verticalTrackSelectors.forEach(selector => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
      // Add the vertical-scroll-track class to identify it for animation
      if (!el.classList.contains('vertical-scroll-track')) {
        el.classList.add('vertical-scroll-track');
      }
      verticalTracks.push(el);
    });
  });
  
  // Combine horizontal and vertical tracks
  const allTracks = [...horizontalTracks, ...verticalTracks];
  
  if (allTracks.length === 0) {

    return;
  }
  
  allTracks.forEach((track, index) => {
    const isContact = track.closest('.contact') !== null;
    const isVertical = track.classList.contains('vertical-scroll-track');

    
    const images = track.querySelectorAll('.scroll-image');
    let imagesLoaded = 0;
    
    function checkAllLoaded() {
      imagesLoaded++;
      if (imagesLoaded === images.length || imagesLoaded > 10) {
        setAnimation(track, index);
      }
    }
    
    images.forEach(img => {
      if (img.complete) {
        checkAllLoaded();
      } else {
        img.addEventListener('load', checkAllLoaded);
        img.addEventListener('error', checkAllLoaded);
      }
    });
    
    // Fallback in case images don't load properly
    setTimeout(() => setAnimation(track, index), 2000);
  });
  
  function setAnimation(track, index) {
    // Determine if this is a vertical carousel
    const isVertical = track.classList.contains('vertical-scroll-track');
    
    if (isVertical) {
      // Handle vertical scrolling
      const totalHeight = track.scrollHeight;
      const containerHeight = track.parentElement ? track.parentElement.offsetHeight : 500;
      const moveDistance = totalHeight;
      
      // Ensure the track has enough height for scrolling
      if (totalHeight <= containerHeight) {
        // If content isn't tall enough, duplicate items to make it scrollable
        const items = track.children;
        if (items.length > 0) {
          // Clone all items and append them to create more scrolling content
          for (let i = 0; i < 10; i++) {
            Array.from(items).forEach(item => {
              const clone = item.cloneNode(true);
              track.appendChild(clone);
            });
          }
        }
      }
      
      // Create unique animation name for vertical track
      const animationName = `dynamicScrollVertical${index}`;
      
      const keyframes = `
        @keyframes ${animationName} {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, -${moveDistance}px, 0); }
        }
      `;
      
      // Check if style already exists
      const existingStyle = document.getElementById(`scroll-style-vertical-${index}`);
      if (existingStyle) {
        existingStyle.textContent = keyframes;
      } else {
        const style = document.createElement('style');
        style.id = `scroll-style-vertical-${index}`;
        style.textContent = keyframes;
        document.head.appendChild(style);
      }
      
      // Set animation with slower speed for vertical scrolling
      track.style.animation = `${animationName} 40s linear infinite`;
      
      // Ensure the track stays visible
      track.style.display = 'block';
      track.style.visibility = 'visible';
      track.style.opacity = '1';
      track.style.willChange = 'transform';
      
      // Make sure parent container has proper styling
      const parentContainer = track.parentElement;
      if (parentContainer) {
        parentContainer.style.overflow = 'hidden';
        parentContainer.style.position = 'relative';
        parentContainer.style.height = '100%';
        
        // Ensure grandparent container also has proper styling
        const grandparentContainer = parentContainer.parentElement;
        if (grandparentContainer) {
          grandparentContainer.style.overflow = 'hidden';
          grandparentContainer.style.position = 'relative';
        }
      }
    } else {
      // Handle horizontal scrolling (original code)
      const totalWidth = track.scrollWidth;
      const containerWidth = track.parentElement.offsetWidth;
      const moveDistance = totalWidth / 3;
      
      // Create unique animation name for each track
      const animationName = `dynamicScroll${index}`;
      
      const keyframes = `
        @keyframes ${animationName} {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-${moveDistance}px, 0, 0); }
        }
      `;
      
      // Check if style already exists
      const existingStyle = document.getElementById(`scroll-style-${index}`);
      if (existingStyle) {
        existingStyle.textContent = keyframes;
      } else {
        const style = document.createElement('style');
        style.id = `scroll-style-${index}`;
        style.textContent = keyframes;
        document.head.appendChild(style);
      }
      
      track.style.animation = `${animationName} 30s linear infinite`;
    }

  }
}

// ============================================================================
// KONPO LOADING ANIMATION
// ============================================================================
// Recreates the Konpo-style loading animation targeting #pre-loader
const initKonpoAnimation = () => {
  // Check if this is the first visit and we're on the home page
  if (sessionStorage.getItem('konpo-animation-seen') || 
      (!window.location.pathname.includes('/') && window.location.pathname !== '/index.html')) {
    // If not running animation, mark as complete and restore visibility
    document.body.classList.add('animation-complete');
    document.body.style.visibility = 'visible';
    document.body.style.overflow = '';
    return;
  }
  
  // Hide body content for animation
  document.body.style.visibility = 'hidden';
  document.body.style.overflow = 'hidden';

  // Mark animation as seen
  sessionStorage.setItem('konpo-animation-seen', 'true');
  
  // Image URLs from the #pre-loader gallery - BaborXElina first for top position
  const imageUrls = [
    'https://cdn.prod.website-files.com/653c048c7bdcdc4c8f4346aa/680ff4878d572c6cb7e2b666_67ee276addfdf869c2f281c3_BaborXElina.webp',
    'https://cdn.prod.website-files.com/653c048c7bdcdc4c8f4346aa/680ff4878d572c6cb7e2b640_67ee276a91f3cbee54d366fb_3.motion.jpeg',
    'https://cdn.prod.website-files.com/653c048c7bdcdc4c8f4346aa/680ff4878d572c6cb7e2b688_67ee276a1d7871835df390cf_205.jpeg',
    'https://cdn.prod.website-files.com/653c048c7bdcdc4c8f4346aa/680ff4878d572c6cb7e2b669_67ee276a735362331dfd796e_chanelweb.webp',
    'https://cdn.prod.website-files.com/653c048c7bdcdc4c8f4346aa/680ff4878d572c6cb7e2b6a0_67ee276a5e8e2b6b4b2b5b6b_image5.webp',
    'https://cdn.prod.website-files.com/653c048c7bdcdc4c8f4346aa/680ff4878d572c6cb7e2b6a1_67ee276a5e8e2b6b4b2b5b6c_image6.webp'
  ];
  
  // Create loader HTML
  const createLoader = () => {
    const loader = document.createElement('div');
    loader.className = 'konpo-loader';
    loader.innerHTML = `
      <div class="konpo-loader-bg"></div>
      
      <div class="konpo-counter">
        <div class="konpo-counter-1 digit"></div>
        <div class="konpo-counter-2 digit"></div>
        <div class="konpo-counter-3 digit"></div>
      </div>
      
      <div class="konpo-images-container"></div>
    `;
    
    return loader;
  };
  
  // Create counter digits
  const createCounterDigits = (loader) => {
    const counter1 = loader.querySelector('.konpo-counter-1');
    const num0 = document.createElement('div');
    num0.className = 'konpo-num';
    num0.textContent = '0';
    counter1.appendChild(num0);
    
    const num1 = document.createElement('div');
    num1.className = 'konpo-num konpo-num1offset1';
    num1.textContent = '1';
    counter1.appendChild(num1);
    
    const counter2 = loader.querySelector('.konpo-counter-2');
    for (let i = 0; i <= 10; i++) {
      const numDiv = document.createElement('div');
      numDiv.className = i === 1 ? 'konpo-num konpo-num1offset2' : 'konpo-num';
      numDiv.textContent = i === 10 ? '0' : i;
      counter2.appendChild(numDiv);
    }
    
    const counter3 = loader.querySelector('.konpo-counter-3');
    for (let i = 0; i < 30; i++) {
      const numDiv = document.createElement('div');
      numDiv.className = 'konpo-num';
      numDiv.textContent = i % 10;
      counter3.appendChild(numDiv);
    }
    const finalNum = document.createElement('div');
    finalNum.className = 'konpo-num';
    finalNum.textContent = '0';
    counter3.appendChild(finalNum);
  };
  
  // Create image elements
  const createImages = (loader) => {
    imageUrls.forEach((url, index) => {
      const img = document.createElement('img');
      img.src = url;
      img.className = 'konpo-img';
      img.alt = `Animation image ${index + 1}`;
      img.loading = 'eager';
      // Position BaborXElina (index 0) at top, others staggered below
      if (index === 0) {
        img.style.left = '50px';
        img.style.top = '20px';
        img.style.zIndex = '10001'; // Ensure it's on top
      } else {
        img.style.left = `${20 + (index * 40)}px`;
        img.style.top = `${20 + (index * 30)}px`;
      }
      // Add error handling for broken images
      img.onerror = function() {
        this.style.display = 'none';
        console.warn('Failed to load image:', url);
      };
      loader.appendChild(img);
    });
  };
  
  // Animate counter
  const animateCounter = (counter, duration, delay = 0) => {
    const numHeight = counter.querySelector('.konpo-num').clientHeight;
    const totalDistance = (counter.querySelectorAll('.konpo-num').length - 1) * numHeight;
    
    gsap.to(counter, {
      y: -totalDistance,
      duration: duration,
      delay: delay,
      ease: 'power2.inOut'
    });
  };
  
  // Animate images to target gallery
  const animateImages = (loader) => {
    const images = loader.querySelectorAll('.konpo-img');
    const targetGallery = document.querySelector('#pre-loader');
    
    console.log('🎯 KONPO DEBUG: Starting image animation');
    console.log('📊 Images found:', images.length);
    console.log('🎯 Target gallery element:', targetGallery);
    
    if (!targetGallery) {
      console.warn('❌ Target gallery #pre-loader not found');
      return;
    }
    
    // Find individual hover-img elements within the gallery
    const hoverImages = targetGallery.querySelectorAll('.hover-img');
    console.log('🖼️ Hover images found:', hoverImages.length);
    
    // Use GSAP timeline for smooth animation
    const mainTimeline = gsap.timeline();
    
    // Animate images to individual hover-img positions
    images.forEach((img, index) => {
      img.classList.remove('animate-out');
      
      // Get target hover-img element (cycle through available ones)
      const targetHoverImg = hoverImages[index % hoverImages.length];
      
      if (!targetHoverImg) {
        console.warn(`❌ No target hover-img found for image ${index + 1}`);
        return;
      }
      
      const timeline = gsap.timeline();
      
      // Get initial image position
      const imgRect = img.getBoundingClientRect();
      const targetRect = targetHoverImg.getBoundingClientRect();
      
      // Calculate target center
      const targetX = targetRect.left + (targetRect.width / 2);
      const targetY = targetRect.top + (targetRect.height / 2);
      
      // Calculate movement delta
      const deltaX = targetX - (imgRect.left + imgRect.width / 2);
      const deltaY = targetY - (imgRect.top + imgRect.height / 2);
      
      // Calculate scale to match target size
      const scaleX = targetRect.width / imgRect.width;
      const scaleY = targetRect.height / imgRect.height;
      const targetScale = Math.min(scaleX, scaleY); // Use smaller scale to fit within target
      
      console.log(`🎯 Image ${index + 1} targeting hover-img ${(index % hoverImages.length) + 1}:`, {
        targetRect: {
          left: targetRect.left,
          top: targetRect.top,
          width: targetRect.width,
          height: targetRect.height
        },
        targetCenter: { targetX, targetY },
        delta: { deltaX, deltaY },
        targetScale: targetScale
      });
      
      // Scale and move to target
      timeline
        .to(img, {
          x: deltaX,
          y: deltaY,
          scale: targetScale,
          duration: 0.45,
          ease: 'power3.in',
          onStart: () => console.log(`▶️ Image ${index + 1} animation started`),
          onComplete: () => console.log(`✅ Image ${index + 1} reached hover-img target`)
        }, 0.025)
        .to(img, {
          scale: targetScale * 1.05,
          duration: 0.2,
          ease: 'power2.out'
        }, 0.5)
        .to(img, {
          scale: targetScale,
          duration: 0.25,
          ease: 'power2.out'
        }, 0.7)
        .to(img, {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.out',
          onComplete: () => console.log(`👻 Image ${index + 1} faded out`)
        }, 0.8);
      
      mainTimeline.add(timeline, index * 0.1);
    });
    
    return mainTimeline;
  };
  
  // Initialize animation
  const initKonpoAnimation = () => {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initKonpoAnimation);
      return;
    }
    
    // Check if GSAP is available
    if (typeof gsap === 'undefined') {
      console.warn('GSAP not loaded, loading from CDN...');
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
      script.onload = () => {
        setTimeout(startAnimation, 100);
      };
      document.head.appendChild(script);
      return;
    }
    
    startAnimation();
  };
  
  const startAnimation = () => {
    const loader = createLoader();
    document.body.appendChild(loader);
    
    createCounterDigits(loader);
    createImages(loader);
    
    // Start animation sequence
    const tl = gsap.timeline();
    
    // Set initial states
    gsap.set('.konpo-img', { scale: 0, opacity: 1 });
    
    // Show loader background immediately
    gsap.set('.konpo-loader-bg', { scaleY: 1 });
    
    // Background scale up (already visible)
    tl.to('.konpo-loader-bg', {
      scaleY: 1,
      duration: 0.1,
      ease: 'power2.inOut',
      delay: 0
    });
    
    // Images scale in
    tl.to('.konpo-img', {
      scale: 1,
      duration: 1,
      stagger: 0.125,
      ease: 'power3.out'
    }, '<');
    
    // Start counters
    tl.add(() => {
      animateCounter(loader.querySelector('.konpo-counter-3'), 2.5);
      animateCounter(loader.querySelector('.konpo-counter-2'), 3);
      animateCounter(loader.querySelector('.konpo-counter-1'), 2, 1.5);
    }, '<');
    
    // Hide counter and animate images to target
    tl.to('.konpo-counter', {
      opacity: 0,
      duration: 0.3,
      ease: 'power3.out',
      delay: 0.3,
      onStart: () => {
        animateImages(loader);
      }
    });
    
    // Remove loader and reveal site simultaneously
    tl.to(loader, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.out',
      delay: 1.0,
      onStart: () => {
        // Start revealing site content before loader fully fades
        document.body.classList.add('animation-complete');
        document.body.style.visibility = 'visible';
        document.body.style.overflow = '';
      },
      onComplete: () => {
        loader.remove();
      }
    });
  };
  
  // Start the animation
  startAnimation();
};

// Call the animation function
initKonpoAnimation();

// ============================================================================
// HIGH-RESOLUTION IMAGE UPGRADE (Mobile-Friendly)
// ============================================================================
// Upgrades img.hover-img thumbnails to highest resolution from srcset
// Optimized to prevent interference with mobile swipe gestures

(() => {
  const SEL = 'img.hover-img';                     // thumbnails
  let isInteracting = false;
  let debounceTimer = null;

  /* ---------- pick the largest srcset candidate ---------- */
  const largest = set => set.split(',').pop().trim().split(' ')[0];

  /* ---------- upgrade one <img> -------------------------- */
  const upgrade = img => {
    const hi = img.hasAttribute('srcset')         // choose full-res URL
              ? largest(img.getAttribute('srcset'))
              : img.src;
    img.src = hi;
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
  };

  /* ---------- scan & log --------------------------------- */
  const scan = tag => {
    if (isInteracting) return; // Skip during touch interactions
    const imgs = (tag || document).querySelectorAll(SEL);
    if (!imgs.length) return;

    imgs.forEach(upgrade);
  };

  /* ---------- debounced scan function ------------------- */
  const debouncedScan = (node) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => scan(node), 100);
  };

  /* ---------- track touch interactions ------------------- */
  document.addEventListener('touchstart', () => isInteracting = true);
  document.addEventListener('touchend', () => {
    setTimeout(() => isInteracting = false, 200);
  });

  /* 1 ) first try – DOM parsed */
  document.addEventListener('DOMContentLoaded', () => scan());

  /* 2 ) Webflow finishes hydration (fires on window load) */
  window.addEventListener('load', () => scan());

  /* 3 ) anything added later - mobile-friendly observer */
  new MutationObserver(mutations => {
    if (isInteracting) return; // Skip during touch interactions
    
    const hasRelevantChanges = mutations.some(m => 
      Array.from(m.addedNodes).some(n => 
        n.nodeType === 1 && (
          n.matches?.(SEL) || 
          n.querySelectorAll?.(SEL).length
        )
      )
    );
    
    if (hasRelevantChanges) {
      debouncedScan();
    }
  }).observe(document.body, {childList: true, subtree: true});
})();

// Simple filled dot cursor implementation
$(document).ready(function() {
  // Add cursor element to body
  $('body').append('<div class="cursor"></div>');
  
  const cursor = $('.cursor')[0];
  
  // Track mouse movement and update cursor position with transform for better performance
  $(window).mousemove(function(e) {     
    if (cursor) {
      // Adjust offset based on cursor size (20px default, 40px when active)
      const isActive = cursor.classList.contains('active');
      const offset = isActive ? 20 : 10; // Half of cursor size for centering
      cursor.style.transform = `translate(${e.clientX - offset}px, ${e.clientY - offset}px)`;
    }
  });
  
  // Add hover effects on links
  $("a").on("mouseenter", function() {   
    $('.cursor').addClass("active");   
  });
  
  $("a").on("mouseleave", function() {    
    $('.cursor').removeClass("active");    
  });
});

// Barba.js Page Transitions
function pageTransition() {
  var tl = gsap.timeline();
  
  tl.to(".page-transition", {
    duration: 1,
    scaleY: 1,
    transformOrigin: "bottom",
    ease: "power4.inOut",
  });

  tl.to(".page-transition", {
    duration: 1,
    scaleY: 0,
    transformOrigin: "top",
    ease: "power4.inOut",
    delay: 0.2,
  });
}

function contentAnimation() {
  var tl = gsap.timeline();
  
  // Animate headings - slide up from below
  tl.fromTo(".u-heading", {
    y: 60,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    stagger: 0.1,
    delay: 0.75
  });
  
  // Animate image containers - fade up
  tl.fromTo(".item.cms", {
    y: 40,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.15
  }, "-=0.5");
  
  // Animate paragraphs - staggered fade up with delay
  tl.fromTo(".u-p", {
    y: 30,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.1
  }, "-=0.3");
}

function delay(n) {
  n = n || 0;
  return new Promise((done) => {
    setTimeout(() => {
      done();
    }, n);
  });
}

// Initialize Barba.js when DOM is ready
$(document).ready(function() {
  // Add transition overlay to body
  $('body').prepend('<div class="page-transition"></div>');
  
  // Dynamically add data-barba="container" to all .u-section elements
  $('.u-section').attr('data-barba', 'container');
  
  // Initialize Barba.js
  if (typeof barba !== 'undefined') {
    barba.init({
      sync: true,
      transitions: [
        {
          async leave(data) {
            const done = this.async();
            pageTransition();
            await delay(1000);
            done();
          },

          async enter(data) {
            contentAnimation();
          },

          async once(data) {
            contentAnimation();
          },
        },
      ],
    });
  }
});

</script>