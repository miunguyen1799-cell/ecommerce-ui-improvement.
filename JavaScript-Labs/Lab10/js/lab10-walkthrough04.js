/* Exercise 10.4 — jQuery Listeners with a native DOM fallback. */
(function () {
    function start() {
        var panel = document.querySelector(".panel");
        var message = document.getElementById("message");
        if (!panel || !message || window.lab10Exercise04Initialized) return;
        window.lab10Exercise04Initialized = true;

        if (window.jQuery) {
            // Chaining handlers as shown in the instructor's example
            $(".panel")
                .on("mousemove", function (e) {
                    $("#message").html("x=" + e.pageX + " y=" + e.pageY);
                })
                .on("mouseleave", function () {
                    $("#message").html("goodbye!");
                })
                .on("click", function () {
                    $("#message").html("stopped move reporting");
                    $(".panel").off("mousemove");
                });
        } else {
            // Works even if the local jQuery library is blocked or unavailable
            var moving = true;
            panel.addEventListener("mousemove", function (e) {
                if (moving) message.textContent = "x=" + e.pageX + " y=" + e.pageY;
            });
            panel.addEventListener("mouseleave", function () {
                message.textContent = "goodbye!";
            });
            panel.addEventListener("click", function () {
                message.textContent = "stopped move reporting";
                moving = false;
            });
        }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
