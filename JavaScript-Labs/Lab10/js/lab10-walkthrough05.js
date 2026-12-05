/* Exercise 10.5 — create an image and append it inside .panel. */
(function () {
    function insertArtwork() {
        var panel = document.querySelector(".panel");
        if (!panel || panel.querySelector("img.lab10-artwork")) return;
        if (window.jQuery) {
            var img = $('<img src="images/art/thumbs/13030.jpg" alt="Artwork 13030" class="lab10-artwork">');
            $('.panel').append(img);
            // Try alternatives one at a time: panel.after(img), panel.before(img),
            // panel.prepend(img), img.appendTo(panel), img.prependTo(panel),
            // img.insertBefore(panel).
        } else {
            var img = document.createElement("img");
            img.src = "images/art/thumbs/13030.jpg";
            img.alt = "Artwork 13030";
            img.className = "lab10-artwork";
            panel.appendChild(img);
        }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", insertArtwork);
    else insertArtwork();
})();
