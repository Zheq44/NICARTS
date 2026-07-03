document.addEventListener("DOMContentLoaded", () => {
  // --- Video Modal Elements ---
  const videoModal = document.getElementById("video-modal");
  const modalVideo = document.getElementById("modal-video");
  const videoCloseButton = videoModal.querySelector(".close-button");
  const videoGallery = document.getElementById("video-gallery");

  // --- Image Modal Elements ---
  const imageModal = document.getElementById("image-modal");
  const modalImage = document.getElementById("modal-image");
  const imageCloseButton = imageModal.querySelector(".image-close-button");
  const imageGallery = document.querySelector(".gallery-grid");

  // --- Video Modal Functions ---

  // Function to open the video modal
  const openVideoModal = (videoSrc) => {
    modalVideo.src = videoSrc;
    videoModal.style.display = "block";
    modalVideo.play(); // Optional: auto-play the video
  };

  // Function to close the video modal
  const closeVideoModal = () => {
    videoModal.style.display = "none";
    modalVideo.pause();
    modalVideo.src = ""; // Reset the src to stop video loading in the background
  };

  // Event listener for the video gallery
  videoGallery.addEventListener("click", (event) => {
    // Find the clicked video card by traversing up the DOM
    const videoCard = event.target.closest(".video-card");
    if (videoCard) {
      const videoSrc = videoCard.dataset.videoSrc;
      if (videoSrc) {
        openVideoModal(videoSrc);
      }
    }
  });

  // Event listener for the close button
  videoCloseButton.addEventListener("click", closeVideoModal);

  // Event listener to close the modal when clicking outside the video
  videoModal.addEventListener("click", (event) => {
    if (event.target === videoModal) {
      closeVideoModal();
    }
  });

  // --- Image Modal Functions ---

  // Function to open the image modal
  const openImageModal = (imageSrc) => {
    modalImage.src = imageSrc;
    imageModal.style.display = "block";
  };

  // Function to close the image modal
  const closeImageModal = () => {
    imageModal.style.display = "none";
    modalImage.src = ""; // Clear src to prevent unnecessary loading
  };

  // Event listener for the image gallery
  imageGallery.addEventListener("click", (event) => {
    const artCard = event.target.closest(".art-card");
    if (artCard) {
      // Find the image within the card and get its source
      const image = artCard.querySelector("img");
      if (image && image.src) {
        openImageModal(image.src);
      }
    }
  });

  // Event listener for the image modal close button
  imageCloseButton.addEventListener("click", closeImageModal);

  // Event listener to close the image modal when clicking outside
  imageModal.addEventListener("click", (event) => {
    if (event.target === imageModal) {
      closeImageModal();
    }
  });

  // Event listener for the 'Escape' key
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (videoModal.style.display === "block") closeVideoModal();
      if (imageModal.style.display === "block") closeImageModal();
    }
  });
});