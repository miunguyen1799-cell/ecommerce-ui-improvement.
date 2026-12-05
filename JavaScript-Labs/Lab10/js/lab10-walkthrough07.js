/* Exercise 10.7 — hover image preview with caption and pointer tracking. */
(function () {
    function initPreview() {
        var previews = document.getElementById("preview");
        var figures = document.querySelectorAll("main figure img");
        var main = document.querySelector("main");
        if (!main || !figures.length) return;

        function makePreview(img) {
            if (!previews) {
                previews = document.createElement("div");
                previews.id = "preview";
                main.appendChild(previews);
            }
            var src = img.getAttribute("src").replace("/small/", "/medium/");
            var alt = img.getAttribute("alt") || "";
            previews.innerHTML = "";
            var large = document.createElement("img");
            large.src = src;
            large.alt = alt;
            var caption = document.createElement("p");
            caption.textContent = alt;
            previews.appendChild(large);
            previews.appendChild(caption);
            previews.style.display = "block";
            if (window.jQuery) $(previews).stop(true, true).hide().fadeIn(1000);
        }

        function movePreview(e) {
            if (!previews) return;
            // Place preview close to cursor but within the document view.
            var x = e.pageX + 30, y = e.pageY - 10;
            var maxX = window.innerWidth - previews.offsetWidth - 12;
            previews.style.left = Math.max(90, Math.min(x, Math.max(90, maxX))) + "px";
            previews.style.top = Math.max(15, y) + "px";
        }

        figures.forEach(function (img) {
            img.addEventListener("mouseenter", function (e) {
                makePreview(img);
                img.classList.add("gray");
                movePreview(e);
            });
            img.addEventListener("mousemove", movePreview);
            img.addEventListener("mouseleave", function () {
                img.classList.remove("gray");
                if (previews) {
                    previews.remove();
                    previews = null;
                }
            });
        });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initPreview);
    else initPreview();
})();
