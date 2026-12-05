$(function () {
    $(".animLoading").hide();

    $("#consume").click(function () {
        $(".animLoading").show();
        $("#results ul").empty();

        // Original course endpoint:
        // http://www.randyconnolly.com/funwebdev/services/travel/cities.php
        // Use the local JSON mirror so the HTTPS GitHub Pages page works.
        var url = "data/cities-sample.json";

        $.get(url)
            // done executes first on successful GET
            .done(function (data) {
                $.each(data, function (index, value) {
                    var li = $("<li/>").text(value.name);
                    li.appendTo("#results ul");
                });
            })
            // fail executes only on a failed GET
            .fail(function (xhr, status, error) {
                $("#results ul").empty();
                alert("failed loading data status=" + status + " error=" + error);
            })
            // always executes after success or failure
            .always(function () {
                $(".animLoading").fadeOut("slow");
            });
    });
});
