/* Exercise 10.9 — GET Requests.
   Original course service: http://www.randyconnolly.com/funwebdev/services/travel/cities.php
   HTTPS Github Pages cannot request that HTTP address (mixed content).
   Try the HTTPS version, then use a local illustrative JSON dataset if unavailable.
*/
$(function () {
    $("#consume").click(function () {
        var $results = $("#results");
        $results.empty().append("<ul></ul>");
        var $list = $results.find("ul");

        function showCities(data) {
            $.each(data, function (index, value) {
                if (value && value.name) {
                    $("<li>").text(value.name).appendTo($list);
                }
            });
        }

        var url = "https://www.randyconnolly.com/funwebdev/services/travel/cities.php";
        $.ajax({ url: url, method: "GET", dataType: "json", timeout: 4500 })
            .done(function (data, status) {
                if (status === "success") showCities(data);
            })
            .fail(function () {
                // Real GET to a local JSON file, with city names shown in the reference image.
                $.get("data/cities-sample.json", function (data, status) {
                    if (status === "success") showCities(data);
                }, "json").fail(function () {
                    $results.text("Unable to load the city list.");
                });
            });
    });
});
