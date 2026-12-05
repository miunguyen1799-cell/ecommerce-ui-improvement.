/* Exercise 10.8 — three queued animations. */
(function () {
    function init() {
        if (window.lab10Exercise08Bound) return;
        var button = document.querySelector("#commandLine button");
        var box = document.getElementById("box");
        if (!button || !box) return;
        window.lab10Exercise08Bound = true;

        button.addEventListener("click", function () {
            // Reset position so every click visibly replays the sequence.
            box.style.transition = "none";
            box.style.left = "38px";
            box.style.top = "95px";
            box.style.height = "150px";
            box.style.opacity = "0.4";

            if (window.jQuery) {
                $("#box").stop(true, true)
                    .animate({ left: "495px", opacity: "1", height: "50px" }, 700)
                    .animate({ top: "400px", opacity: "0.2" }, 700)
                    .animate({ height: "200px" }, 2000);
            } else {
                // Native Web Animations fallback if jQuery is unavailable.
                var stages = [
                    [{ left:"38px", opacity:0.4, height:"150px" }, { left:"495px", opacity:1, height:"50px" }, 700],
                    [{ top:"95px", opacity:1 }, { top:"400px", opacity:0.2 }, 700],
                    [{ height:"50px" }, { height:"200px" }, 2000]
                ];
                async function run() {
                    for (var i=0; i<stages.length; i++) {
                        var a=stages[i], frames=[a[0],a[1]];
                        if (box.animate) {
                            var motion=box.animate(frames,{duration:a[2],fill:"forwards",easing:"ease"});
                            try { await motion.finished; } catch (e) { return; }
                            Object.keys(a[1]).forEach(function (key) { box.style[key]=a[1][key]; });
                            motion.cancel();
                        } else {
                            await new Promise(function (resolve) {
                                box.style.transition="all "+a[2]+"ms ease";
                                requestAnimationFrame(function () {
                                    Object.keys(a[1]).forEach(function (key) { box.style[key]=a[1][key]; });
                                });
                                setTimeout(resolve,a[2]);
                            });
                        }
                    }
                }
                run();
            }
        });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
