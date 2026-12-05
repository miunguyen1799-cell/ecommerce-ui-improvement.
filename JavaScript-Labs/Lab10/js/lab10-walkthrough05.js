/* Exercise 10.5 — two examples: append() inside and after() below panel. */
(function () {
    function insertArtwork() {
        var panel = document.querySelector(".panel");
        if (!panel) return;
        var path = "images/art/thumbs/13030.jpg";
        if (window.jQuery) {
            var $panel = $(".panel");
            if (!$panel.find("img.lab10-artwork-inside").length) {
                $panel.append($('<img>', {
                    src: path, alt: "Artwork 13030 inside panel",
                    class: "lab10-artwork lab10-artwork-inside"
                }));
            }
            if (!$panel.next("img.lab10-artwork-below").length) {
                $panel.after($('<img>', {
                    src: path, alt: "Artwork 13030 below panel",
                    class: "lab10-artwork-below"
                }));
            }
            // Other insertion methods to experiment with:
            // panel.before(img); panel.prepend(img); img.appendTo(panel);
            // img.prependTo(panel); img.insertBefore(panel);
        } else {
            if (!panel.querySelector(".lab10-artwork-inside")) {
                var inside = document.createElement("img");
                inside.src = path;
                inside.alt = "Artwork 13030 inside panel";
                inside.className = "lab10-artwork lab10-artwork-inside";
                panel.appendChild(inside);
            }
            if (!panel.nextElementSibling || !panel.nextElementSibling.classList.contains("lab10-artwork-below")) {
                var below = document.createElement("img");
                below.src = path;
                below.alt = "Artwork 13030 below panel";
                below.className = "lab10-artwork-below";
                panel.insertAdjacentElement("afterend", below);
            }
        }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", insertArtwork);
    else insertArtwork();
})();
