// This file contains the JavaScript code that handles the functionality of the website, including initializing animations and any interactive elements.

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lottie animation
    var animationContainer = document.getElementById('lottie-animation');
    var animation = bodymovin.loadAnimation({
        container: animationContainer,
        path: 'animations/lottie/example-animation.json',
        renderer: 'svg',
        loop: true,
        autoplay: true,
    });

    // Add any additional interactive elements or event listeners here
});