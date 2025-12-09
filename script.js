$(document).ready(function(){
    
    // 1. Dark Mode Toggle
    $('#theme-toggle').click(function(){
        $('body').toggleClass('dark-mode');
        const isDark = $('body').hasClass('dark-mode');
        $(this).text(isDark ? '☀️ Light Mode' : '🌙 Dark Mode');
    });

    // 2. Menu Click Logic
    $('.nav-links a').click(function(e){
        e.preventDefault();
        let targetId = $(this).attr('href').substring(1);
        navigateTo(targetId);
    });

    // Initialize: Show Home
    navigateTo('home');
});

// Main function to switch pages
function navigateTo(pageId) {
    // Hide all sections
    $('.page-section').hide();
    
    // Show the target section
    $('#' + pageId).fadeIn();

    // Update Menu Highlight
    $('.nav-links a').removeClass('active');
    $('a[href="#' + pageId + '"]').addClass('active');

    // Trigger animations if it's the resume page
    if(pageId === 'resume') {
        $('.fill').css('width', '0'); // Reset
        setTimeout(() => {
            $('.fill').each(function(){
                $(this).css('width', $(this).parent().prev().text().includes('Web') ? '90%' : '75%'); 
                // Note: In a real app, set specific widths in HTML data attributes
            });
        }, 100);
    }
}