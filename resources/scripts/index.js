$('.menu-btn').on('click', function(e) {
    e.preventDefault();
    $('.slider').toggleClass('collapsed');
    $('.main').toggleClass('expanded');
})